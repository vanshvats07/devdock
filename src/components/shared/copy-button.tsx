"use client";

import { Check, Copy } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useClipboard } from "@/hooks/use-clipboard";
import { cn } from "@/lib/utils";

interface CopyButtonProps extends Omit<ButtonProps, "onClick"> {
  value: string;
  label?: string;
  toastLabel?: string;
}

export function CopyButton({
  value,
  label = "Copy",
  toastLabel = "Copied to clipboard",
  variant = "outline",
  size = "sm",
  className,
  disabled,
  ...props
}: CopyButtonProps) {
  const { copied, copy } = useClipboard();

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      disabled={disabled || !value}
      onClick={() => void copy(value, toastLabel)}
      aria-label={copied ? "Copied" : label}
      className={cn(className)}
      {...props}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span>{copied ? "Copied" : label}</span>
    </Button>
  );
}
