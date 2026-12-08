/**
 * @file consent.test.ts
 * @description Unit tests for the cookie choice (stored shape, versioning,
 *              blocked storage) and for the on-demand site toaster, which
 *              must not lose a toast shown before it has mounted.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

import { afterEach, describe, expect, it, vi } from "vitest";
import { CONSENT_KEY, CONSENT_VERSION, parseConsent, readConsent, saveConsent } from "@/lib/consent";

function memoryStorage(): Storage {
  const data = new Map<string, string>();
  return {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) => [...data.keys()][index] ?? null,
    removeItem: (key) => void data.delete(key),
    setItem: (key, value) => void data.set(key, String(value)),
  };
}

afterEach(() => vi.unstubAllGlobals());

describe("parseConsent", () => {
  it("reads a current choice", () => {
    const at = "2026-12-08T00:00:00.000Z";
    expect(parseConsent(JSON.stringify({ choice: "accepted", version: CONSENT_VERSION, at }))).toBe("accepted");
    expect(parseConsent(JSON.stringify({ choice: "declined", version: CONSENT_VERSION, at }))).toBe("declined");
  });

  it("treats missing, broken, unknown or outdated values as no choice", () => {
    expect(parseConsent(null)).toBeNull();
    expect(parseConsent("not json")).toBeNull();
    expect(parseConsent(JSON.stringify({ choice: "maybe", version: CONSENT_VERSION }))).toBeNull();
    expect(parseConsent(JSON.stringify({ choice: "accepted", version: CONSENT_VERSION - 1 }))).toBeNull();
  });
});

describe("saveConsent / readConsent", () => {
  it("stores the choice with its version and time", () => {
    const localStorage = memoryStorage();
    vi.stubGlobal("window", { localStorage });
    saveConsent("declined", new Date("2026-12-08T10:00:00Z"));
    expect(JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "")).toEqual({
      choice: "declined",
      version: CONSENT_VERSION,
      at: "2026-12-08T10:00:00.000Z",
    });
    expect(readConsent()).toBe("declined");
  });

  it("never throws when storage is blocked", () => {
    const blocked = {
      getItem: () => {
        throw new Error("SecurityError");
      },
      setItem: () => {
        throw new Error("SecurityError");
      },
    };
    vi.stubGlobal("window", { localStorage: blocked });
    expect(() => saveConsent("accepted")).not.toThrow();
    expect(readConsent()).toBeNull();
  });
});

describe("siteToast", () => {
  it("asks for the toaster and waits until it has mounted", async () => {
    vi.resetModules();
    vi.doMock("@/lib/toast", () => ({ toast: { success: vi.fn() } }));
    const store = await import("@/lib/site-toast");
    const onWanted = vi.fn();
    store.subscribeToaster(onWanted);
    expect(store.toasterWanted()).toBe(false);

    let resolved = false;
    const pending = store.siteToast().then((toast) => {
      resolved = true;
      return toast;
    });
    expect(store.toasterWanted()).toBe(true);
    expect(onWanted).toHaveBeenCalledOnce();
    await new Promise((resolve) => setTimeout(resolve, 10));
    expect(resolved).toBe(false);

    store.toasterMounted();
    const toast = await pending;
    expect(resolved).toBe(true);
    expect(toast.success).toBeTypeOf("function");
    vi.doUnmock("@/lib/toast");
  });
});
