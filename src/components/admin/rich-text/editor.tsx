/**
 * @file editor.tsx
 * @description The article body editor (Tiptap): headings, marks, lists,
 * quotes, tables, links, highlighted code, library images and videos, YouTube
 * embeds, undo and redo. It emits the cleaned JSON document, never HTML.
 * Client only; loaded on demand by the schema form.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
"use client";

import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import Image from "@tiptap/extension-image";
import { TableKit } from "@tiptap/extension-table";
import Youtube from "@tiptap/extension-youtube";
import { NodeSelection, TextSelection, type Transaction } from "@tiptap/pm/state";
import { EditorContent, Extension, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { common, createLowlight } from "lowlight";
import {
  Bold,
  Code,
  Heading,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo2,
  SquareCode,
  SquarePlay,
  Strikethrough,
  Table,
  Underline,
  Undo2,
  Video as VideoIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { RichNode } from "@/content/contracts";
import type { MediaOut } from "@/lib/admin/api";
import { stable } from "@/lib/admin/sections";
import { cleanDocument, safeHref, youtubeId } from "@/lib/richtext";
import { cn } from "@/lib/utils";
import { MediaPicker } from "../media";
import { Button, Dialog, Field, Input, Select } from "../ui";
import { Video } from "./video-node";

const lowlight = createLowlight(common);
const LANGUAGES = ["bash", "c", "cpp", "csharp", "css", "diff", "go", "java", "javascript", "json", "kotlin", "markdown", "php", "python", "ruby", "rust", "shell", "sql", "typescript", "xml", "yaml"];

const SHORTCUTS: Array<[string, string]> = [
  ["Bold / italic / underline", "Ctrl+B / Ctrl+I / Ctrl+U"],
  ["Strikethrough / inline code", "Ctrl+Shift+S / Ctrl+E"],
  ["Heading 2, 3, 4 / paragraph", "Ctrl+Alt+2, 3, 4 / Ctrl+Alt+0"],
  ["Bulleted / numbered list", "Ctrl+Shift+8 / Ctrl+Shift+7"],
  ["Quote / code block", "Ctrl+Shift+B / Ctrl+Alt+C"],
  ["Link", "Ctrl+K"],
  ["Undo / redo", "Ctrl+Z / Ctrl+Shift+Z"],
  ["Line break", "Shift+Enter"],
  ["Markdown as you type", "## heading, - list, 1. list, > quote, ``` code, **bold**"],
];

/**
 * Puts the cursor in a paragraph after a block that was just inserted. Left
 * selected, the block would be replaced by whatever came next.
 */
function moveBelow(tr: Transaction): boolean {
  if (!(tr.selection instanceof NodeSelection)) return true;
  const after = tr.selection.to;
  if (!tr.doc.resolve(after).nodeAfter?.isTextblock) tr.insert(after, tr.doc.type.schema.nodes.paragraph!.create());
  tr.setSelection(TextSelection.create(tr.doc, after + 1));
  return true;
}

type Dialogs = "link" | "youtube" | "image" | "video" | null;

type Props = {
  value: RichNode | null;
  onChange: (value: RichNode | null) => void;
  label: string;
  uploadFolder?: string;
};

export default function RichTextEditor({ value, onChange, label, uploadFolder }: Props) {
  const [dialog, setDialog] = useState<Dialogs>(null);
  /** The last document this editor produced or was given, to spot outside changes. */
  const known = useRef(stable(value));
  const change = useRef(onChange);
  useEffect(() => {
    change.current = onChange;
  });

  const extensions = useMemo(
    () => [
      StarterKit.configure({
        codeBlock: false,
        heading: { levels: [2, 3, 4] },
        link: { openOnClick: false, defaultProtocol: "https", isAllowedUri: (url) => safeHref(url) !== null },
      }),
      CodeBlockLowlight.configure({ lowlight }),
      TableKit.configure({ table: { resizable: false } }),
      Image.configure({ allowBase64: false }),
      Youtube.configure({ nocookie: true, width: 640, height: 360, HTMLAttributes: { title: "YouTube video" } }),
      Video,
      Extension.create({
        name: "linkShortcut",
        addKeyboardShortcuts: () => ({
          "Mod-k": () => {
            setDialog("link");
            return true;
          },
        }),
      }),
    ],
    [],
  );

  const editor = useEditor({
    extensions,
    content: cleanDocument(value) ?? "",
    immediatelyRender: false,
    editorProps: {
      attributes: {
        role: "textbox",
        "aria-multiline": "true",
        "aria-label": label,
        class: "prose-rich min-h-80 px-4 py-4 text-[15px] leading-[1.6] outline-none",
      },
    },
    onUpdate: ({ editor: current }) => {
      const next = cleanDocument(current.getJSON());
      known.current = stable(next);
      change.current(next);
    },
  });

  // Discarding or restoring a version replaces the value from outside.
  useEffect(() => {
    if (!editor) return;
    const incoming = stable(value);
    if (incoming === known.current) return;
    known.current = incoming;
    editor.commands.setContent(cleanDocument(value) ?? "", { emitUpdate: false });
  }, [editor, value]);

  if (!editor) return <div className="min-h-96" />;

  const insert = (kind: "image" | "video", items: MediaOut[]) => {
    const nodes = items.map((item) => ({
      type: kind,
      attrs: { src: item.url, alt: item.alt, width: item.width, height: item.height, ...(kind === "video" ? { poster: item.poster } : {}) },
    }));
    editor.chain().focus().insertContent(nodes).command(({ tr }) => moveBelow(tr)).run();
    setDialog(null);
  };

  return (
    <div className="rounded-[8px] ring-1 ring-black-a10 ring-inset focus-within:ring-2 focus-within:ring-black-token">
      <Toolbar editor={editor} open={setDialog} />
      <EditorContent editor={editor} />
      <details className="border-t border-black-a10 px-4 py-2 text-[12px] text-black-a60">
        <summary className="cursor-pointer">Keyboard shortcuts</summary>
        <dl className="mt-2 grid gap-x-4 gap-y-1 m:grid-cols-[auto_1fr]">
          {SHORTCUTS.map(([action, keys]) => (
            <div key={action} className="contents">
              <dt>{action}</dt>
              <dd className="font-mono">{keys}</dd>
            </div>
          ))}
        </dl>
      </details>

      <AddressDialog
        open={dialog === "link"}
        title="Link"
        label="Address"
        hint="https://, mailto:, tel:, /page or #heading"
        initial={String(editor.getAttributes("link").href ?? "")}
        valid={(address) => safeHref(address) !== null}
        removeLabel={editor.isActive("link") ? "Remove link" : undefined}
        onRemove={() => {
          editor.chain().focus().extendMarkRange("link").unsetLink().run();
          setDialog(null);
        }}
        onClose={() => setDialog(null)}
        onSubmit={(address) => {
          const href = safeHref(address)!;
          if (editor.state.selection.empty && !editor.isActive("link")) {
            editor.chain().focus().insertContent({ type: "text", text: href, marks: [{ type: "link", attrs: { href } }] }).run();
          } else editor.chain().focus().extendMarkRange("link").setLink({ href }).run();
          setDialog(null);
        }}
      />
      <AddressDialog
        open={dialog === "youtube"}
        title="YouTube video"
        label="Video address"
        hint="A youtube.com or youtu.be link. It plays from youtube-nocookie.com."
        initial=""
        valid={(address) => youtubeId(address) !== null}
        onClose={() => setDialog(null)}
        onSubmit={(address) => {
          editor.chain().focus().setYoutubeVideo({ src: `https://www.youtube.com/watch?v=${youtubeId(address)}` }).command(({ tr }) => moveBelow(tr)).run();
          setDialog(null);
        }}
      />
      {(dialog === "image" || dialog === "video") && (
        <MediaPicker
          open
          kind={dialog}
          multiple
          title={dialog === "image" ? "Insert images" : "Insert a video"}
          folder={uploadFolder}
          spec={dialog === "image" ? "article.body" : "video.landscape"}
          onClose={() => setDialog(null)}
          onSelect={(items) => insert(dialog, items)}
        />
      )}
    </div>
  );
}

function Tool({ label, active, disabled, onClick, children }: { label: string; active?: boolean; disabled?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      // Keeps the selection in the editor while pressing a button.
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={cn(
        "inline-flex size-8 cursor-pointer items-center justify-center rounded-[6px] transition-colors disabled:cursor-not-allowed disabled:opacity-40",
        active ? "bg-black-token text-white-token" : "text-black-a60 hover:bg-black-a10 hover:text-black-token",
      )}
    >
      {children}
    </button>
  );
}

const Divider = () => <span aria-hidden className="mx-1 h-5 w-px bg-black-a16" />;

function Toolbar({ editor, open }: { editor: Editor; open: (dialog: Dialogs) => void }) {
  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      block: e.isActive("heading", { level: 2 }) ? "2" : e.isActive("heading", { level: 3 }) ? "3" : e.isActive("heading", { level: 4 }) ? "4" : "0",
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      underline: e.isActive("underline"),
      strike: e.isActive("strike"),
      code: e.isActive("code"),
      link: e.isActive("link"),
      bullet: e.isActive("bulletList"),
      ordered: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      codeBlock: e.isActive("codeBlock"),
      language: String(e.getAttributes("codeBlock").language ?? ""),
      table: e.isActive("table"),
      image: e.isActive("image"),
      alt: String(e.getAttributes("image").alt ?? ""),
      caption: String(e.getAttributes("image").title ?? ""),
      undo: e.can().undo(),
      redo: e.can().redo(),
    }),
  });
  const run = () => editor.chain().focus();
  const icon = "size-4";

  return (
    <div className="sticky top-14 z-10 rounded-t-[8px] border-b border-black-a10 bg-white-token">
      <div role="toolbar" aria-label="Formatting" className="flex flex-wrap items-center gap-0.5 p-1.5">
        <Tool label="Undo" disabled={!state.undo} onClick={() => run().undo().run()}>
          <Undo2 className={icon} />
        </Tool>
        <Tool label="Redo" disabled={!state.redo} onClick={() => run().redo().run()}>
          <Redo2 className={icon} />
        </Tool>
        <Divider />
        <span className="flex items-center gap-1">
          <Heading aria-hidden className="size-4 text-black-a60" />
          <select
            aria-label="Text style"
            value={state.block}
            onChange={(event) => {
              const level = Number(event.target.value) as 0 | 2 | 3 | 4;
              if (level === 0) run().setParagraph().run();
              else run().setHeading({ level }).run();
            }}
            className="h-8 rounded-[6px] bg-white-token px-2 text-[12.5px] ring-1 ring-black-a10 ring-inset"
          >
            <option value="0">Paragraph</option>
            <option value="2">Heading 2</option>
            <option value="3">Heading 3</option>
            <option value="4">Heading 4</option>
          </select>
        </span>
        <Divider />
        <Tool label="Bold" active={state.bold} onClick={() => run().toggleBold().run()}>
          <Bold className={icon} />
        </Tool>
        <Tool label="Italic" active={state.italic} onClick={() => run().toggleItalic().run()}>
          <Italic className={icon} />
        </Tool>
        <Tool label="Underline" active={state.underline} onClick={() => run().toggleUnderline().run()}>
          <Underline className={icon} />
        </Tool>
        <Tool label="Strikethrough" active={state.strike} onClick={() => run().toggleStrike().run()}>
          <Strikethrough className={icon} />
        </Tool>
        <Tool label="Inline code" active={state.code} onClick={() => run().toggleCode().run()}>
          <Code className={icon} />
        </Tool>
        <Tool label="Link" active={state.link} onClick={() => open("link")}>
          <Link2 className={icon} />
        </Tool>
        <Divider />
        <Tool label="Bulleted list" active={state.bullet} onClick={() => run().toggleBulletList().run()}>
          <List className={icon} />
        </Tool>
        <Tool label="Numbered list" active={state.ordered} onClick={() => run().toggleOrderedList().run()}>
          <ListOrdered className={icon} />
        </Tool>
        <Tool label="Quote" active={state.quote} onClick={() => run().toggleBlockquote().run()}>
          <Quote className={icon} />
        </Tool>
        <Tool label="Code block" active={state.codeBlock} onClick={() => run().toggleCodeBlock().run()}>
          <SquareCode className={icon} />
        </Tool>
        <Tool label="Divider" onClick={() => run().setHorizontalRule().run()}>
          <Minus className={icon} />
        </Tool>
        <Divider />
        <Tool label="Insert table" disabled={state.table} onClick={() => run().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}>
          <Table className={icon} />
        </Tool>
        <Tool label="Insert image" onClick={() => open("image")}>
          <ImagePlus className={icon} />
        </Tool>
        <Tool label="Insert video" onClick={() => open("video")}>
          <VideoIcon className={icon} />
        </Tool>
        <Tool label="Embed YouTube video" onClick={() => open("youtube")}>
          <SquarePlay className={icon} />
        </Tool>
      </div>

      {state.table && (
        <div role="group" aria-label="Table" className="flex flex-wrap gap-1 border-t border-black-a10 p-1.5">
          <Button size="sm" onClick={() => run().addRowAfter().run()}>
            Add row
          </Button>
          <Button size="sm" onClick={() => run().addColumnAfter().run()}>
            Add column
          </Button>
          <Button size="sm" onClick={() => run().deleteRow().run()}>
            Delete row
          </Button>
          <Button size="sm" onClick={() => run().deleteColumn().run()}>
            Delete column
          </Button>
          <Button size="sm" onClick={() => run().toggleHeaderRow().run()}>
            Header row
          </Button>
          <Button size="sm" variant="danger" onClick={() => run().deleteTable().run()}>
            Delete table
          </Button>
        </div>
      )}
      {state.codeBlock && (
        <div className="flex items-center gap-2 border-t border-black-a10 p-1.5">
          <label className="text-[12.5px] text-black-a60" htmlFor="code-language">
            Language
          </label>
          <Select
            id="code-language"
            className="w-44"
            value={state.language}
            onChange={(language) => editor.commands.updateAttributes("codeBlock", { language: language || null })}
            options={[{ value: "", label: "Plain text" }, ...LANGUAGES.map((language) => ({ value: language, label: language }))]}
          />
        </div>
      )}
      {state.image && (
        <div className="grid gap-2 border-t border-black-a10 p-2 m:grid-cols-2">
          <Field label="Alt text">
            <Input value={state.alt} maxLength={300} onChange={(event) => editor.commands.updateAttributes("image", { alt: event.target.value })} />
          </Field>
          <Field label="Caption">
            <Input value={state.caption} maxLength={300} onChange={(event) => editor.commands.updateAttributes("image", { title: event.target.value || null })} />
          </Field>
        </div>
      )}
    </div>
  );
}

function AddressDialog({
  open,
  title,
  label,
  hint,
  initial,
  valid,
  removeLabel,
  onRemove,
  onClose,
  onSubmit,
}: {
  open: boolean;
  title: string;
  label: string;
  hint: string;
  initial: string;
  valid: (address: string) => boolean;
  removeLabel?: string;
  onRemove?: () => void;
  onClose: () => void;
  onSubmit: (address: string) => void;
}) {
  return (
    <Dialog open={open} onClose={onClose} title={title} size="sm">
      {open && <AddressForm {...{ label, hint, initial, valid, removeLabel, onRemove, onSubmit }} />}
    </Dialog>
  );
}

/** Not a `form`: the editor already sits inside the article's form. */
function AddressForm({
  label,
  hint,
  initial,
  valid,
  removeLabel,
  onRemove,
  onSubmit,
}: {
  label: string;
  hint: string;
  initial: string;
  valid: (address: string) => boolean;
  removeLabel?: string;
  onRemove?: () => void;
  onSubmit: (address: string) => void;
}) {
  const [address, setAddress] = useState(initial);
  const [tried, setTried] = useState(false);
  const submit = () => {
    if (valid(address)) onSubmit(address.trim());
    else setTried(true);
  };
  return (
    <div className="flex flex-col gap-4">
      <Field label={label} description={hint} error={tried && !valid(address) ? "Enter a supported address." : undefined}>
        <Input
          autoFocus
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter") return;
            event.preventDefault();
            submit();
          }}
        />
      </Field>
      <div className="flex justify-end gap-2">
        {removeLabel && <Button onClick={onRemove}>{removeLabel}</Button>}
        <Button variant="primary" onClick={submit}>
          Apply
        </Button>
      </div>
    </div>
  );
}
