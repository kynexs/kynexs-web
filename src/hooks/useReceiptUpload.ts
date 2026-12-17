"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { validateSlip } from "@/validations/registration";

export type ReceiptUploadState = {
  file: File | null;
  key: string;
  status: "idle" | "uploading" | "done" | "error";
  progress: number;
  error?: string;
};

const IDLE: ReceiptUploadState = {
  file: null,
  key: "",
  status: "idle",
  progress: 0,
};

const STALE_DEPLOY_RE =
  /was not found on the server|failed-to-find-server-action/i;
const STALE_DEPLOY_MSG =
  "Site was updated. Refresh the page, then upload again.";

async function uploadReceipt(formData: FormData): Promise<string> {
  const res = await fetch("/api/upload", { method: "POST", body: formData });
  const data: unknown = await res.json().catch(() => null);
  const error =
    data &&
    typeof data === "object" &&
    "error" in data &&
    typeof data.error === "string"
      ? data.error
      : null;
  const key =
    data &&
    typeof data === "object" &&
    "key" in data &&
    typeof data.key === "string"
      ? data.key
      : null;

  if (!res.ok) {
    throw new Error(error || "Upload failed. Please try again.");
  }
  if (!key) {
    throw new Error("Upload failed. Please try again.");
  }
  return key;
}

function uploadErrorMessage(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err ?? "");
  if (STALE_DEPLOY_RE.test(raw)) return STALE_DEPLOY_MSG;
  if (/body exceeded|body size limit|too large|payload too large/i.test(raw)) {
    return "This image is too large. Please reupload a file under 5 MB.";
  }
  return raw || "Upload failed. Please try again.";
}

export function useReceiptUpload() {
  const [state, setState] = useState<ReceiptUploadState>(IDLE);
  const abortRef = useRef<(() => void) | null>(null);
  const gen = useRef(0);

  const choose = useCallback((file: File | null) => {
    const id = ++gen.current;
    abortRef.current?.();
    abortRef.current = null;
    if (!file) return setState(IDLE);

    const invalid = validateSlip(file);
    if (invalid) {
      return setState({
        file,
        key: "",
        status: "error",
        progress: 0,
        error: invalid,
      });
    }

    const patch = (update: Partial<ReceiptUploadState>) =>
      setState((current) =>
        gen.current === id ? { ...current, ...update } : current,
      );

    setState({ file, key: "", status: "uploading", progress: 8 });
    let cancelled = false;
    abortRef.current = () => {
      cancelled = true;
    };
    const formData = new FormData();
    formData.set("file", file);
    uploadReceipt(formData).then(
      (key) => {
        if (cancelled) return;
        patch({ key, status: "done", progress: 100, error: undefined });
      },
      (err: unknown) => {
        if (cancelled) return;
        patch({
          status: "error",
          error: uploadErrorMessage(err),
        });
      },
    );
  }, []);

  const retry = useCallback(() => {
    if (state.error === STALE_DEPLOY_MSG) {
      window.location.reload();
      return;
    }
    choose(state.file);
  }, [choose, state.error, state.file]);

  useEffect(() => () => abortRef.current?.(), []);

  return { ...state, choose, retry };
}

export type ReceiptUpload = ReturnType<typeof useReceiptUpload>;
