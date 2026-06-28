"use client";

import { useEffect } from "react";
import { LoaderCircle, X } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description?: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  destructive = false,
  loading = false,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !loading) onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, loading, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        onClick={loading ? undefined : onClose}
      />

      <div className="relative w-full max-w-md rounded-2xl border-2 border-border bg-card p-6 shadow-brutal-xl">
        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          aria-label="Fechar"
          className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-md border-2 border-border bg-background text-foreground shadow-brutal-sm transition-transform hover:-translate-y-0.5 disabled:opacity-50"
        >
          <X className="size-4" />
        </button>

        <div className="mb-6 space-y-1">
          <h2
            id="confirm-dialog-title"
            className="font-heading text-2xl font-bold tracking-tight"
          >
            {title}
          </h2>
          {description && (
            <div className="text-sm text-muted-foreground">{description}</div>
          )}
        </div>

        <div className="flex gap-3">
          <Button
            type="button"
            variant="brutalOutline"
            size="xl"
            className="flex-1"
            onClick={onClose}
            disabled={loading}
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant="brutal"
            size="xl"
            className={
              destructive
                ? "flex-1 border-border bg-destructive text-white hover:bg-destructive"
                : "flex-1"
            }
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? (
              <>
                <LoaderCircle className="animate-spin" />
                Removendo...
              </>
            ) : (
              confirmLabel
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

export { ConfirmDialog };
