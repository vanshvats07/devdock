"use client";

import * as React from "react";
import { useToast } from "@/hooks/use-toast";

interface UseClipboardResult {
  copied: boolean;
  copy: (text: string, label?: string) => Promise<boolean>;
}

/**
 * Copies text to the system clipboard with fallback support and toast feedback.
 */
export function useClipboard(resetAfterMs = 1800): UseClipboardResult {
  const [copied, setCopied] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const { toast } = useToast();

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const copy = React.useCallback(
    async (text: string, label = "Copied to clipboard"): Promise<boolean> => {
      if (!text) {
        toast({
          title: "Nothing to copy",
          description: "Generate or enter output before copying.",
          variant: "error",
        });
        return false;
      }

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const textarea = document.createElement("textarea");
          textarea.value = text;
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand("copy");
          document.body.removeChild(textarea);
        }

        setCopied(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setCopied(false), resetAfterMs);

        toast({
          title: label,
          variant: "success",
        });
        return true;
      } catch {
        toast({
          title: "Copy failed",
          description: "Clipboard permission was denied by the browser.",
          variant: "error",
        });
        return false;
      }
    },
    [resetAfterMs, toast],
  );

  return { copied, copy };
}
