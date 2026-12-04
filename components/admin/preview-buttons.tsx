/**
 * @file preview-buttons.tsx
 * @description Opens a draft preview in a window sized like a desktop, tablet
 * or phone. The preview pass travels in a form body, never in a URL.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
"use client";

import { IconDeviceDesktop, IconDeviceMobile, IconDeviceTablet } from "@tabler/icons-react";
import { useState } from "react";
import { adminFetch, errorMessage } from "@/lib/admin/api";
import { PREVIEW_DEVICES, type PreviewDevice } from "@/lib/admin/sections";
import { toast } from "@/lib/toast";
import { Button } from "./ui";

const ICONS = { desktop: IconDeviceDesktop, tablet: IconDeviceTablet, phone: IconDeviceMobile };

function post(target: string, fields: Record<string, string>) {
  const form = document.createElement("form");
  form.method = "post";
  form.action = "/api/preview";
  form.target = target;
  for (const [name, value] of Object.entries(fields)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.append(input);
  }
  document.body.append(form);
  form.submit();
  form.remove();
}

/**
 * @param path - Public route to show.
 * @param prepare - Runs first (typically saving the draft); false aborts.
 */
export function PreviewButtons({ path, prepare }: { path: string; prepare?: () => Promise<boolean> }) {
  const [busy, setBusy] = useState<string | null>(null);

  const open = async (device: PreviewDevice) => {
    const name = `pf-preview-${device.id}`;
    // Opened during the click, or the browser would block it as a popup.
    const view = window.open("", name, `popup,width=${device.width},height=${device.height}`);
    if (!view) return void toast.error("The preview window was blocked", { description: "Allow pop-ups for this site and try again." });
    setBusy(device.id);
    try {
      if (prepare && !(await prepare())) return view.close();
      const pass = await adminFetch<{ token: string }>("/api/admin/preview-token", { method: "POST" });
      post(name, { token: pass.token, path });
    } catch (err) {
      view.close();
      toast.error("Preview unavailable", { description: errorMessage(err) });
    } finally {
      setBusy(null);
    }
  };

  return (
    <div role="group" aria-label="Preview the draft" className="flex items-center gap-1">
      <span className="mr-1 text-[12.5px] text-black-a60">Preview</span>
      {PREVIEW_DEVICES.map((device) => {
        const Icon = ICONS[device.id];
        return (
          <Button
            key={device.id}
            size="sm"
            aria-label={`${device.label} preview`}
            title={`${device.label} · ${device.width} px`}
            loading={busy === device.id}
            disabled={busy !== null}
            icon={<Icon className="size-4" />}
            onClick={() => void open(device)}
          />
        );
      })}
    </div>
  );
}
