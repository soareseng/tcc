"use client";

import { useEffect, useState } from "react";
import { LoaderCircle, X } from "lucide-react";

import { deckService, ApiError } from "@/services";
import type { Deck } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface CreateDeckDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: (deck: Deck) => void;
}

function CreateDeckDialog({ open, onClose, onCreated }: CreateDeckDialogProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      setName("");
      setDescription("");
      setError(null);
      setLoading(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Dê um nome ao seu baralho.");
      return;
    }

    setLoading(true);
    try {
      const { deck } = await deckService.create({
        name: name.trim(),
        description: description.trim() || undefined,
      });
      onCreated(deck);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Não foi possível criar o baralho. Tente novamente.",
      );
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-deck-title"
    >
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md rounded-2xl border-2 border-border bg-card p-6 shadow-brutal-xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-md border-2 border-border bg-background text-foreground shadow-brutal-sm transition-transform hover:-translate-y-0.5"
        >
          <X className="size-4" />
        </button>

        <div className="mb-5 space-y-1">
          <h2
            id="create-deck-title"
            className="font-heading text-2xl font-bold tracking-tight"
          >
            Novo baralho
          </h2>
          <p className="text-sm text-muted-foreground">
            Agrupe palavras que você quer aprender em um baralho.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {error && (
            <div
              role="alert"
              className="rounded-md border-2 border-border bg-brand-pink px-3 py-2 text-sm font-bold text-foreground shadow-brutal-sm"
            >
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="deck-name">Nome</Label>
            <Input
              id="deck-name"
              name="name"
              placeholder="Ex.: Vocabulário de viagem"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
              autoFocus
              maxLength={120}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="deck-description">Descrição (opcional)</Label>
            <Textarea
              id="deck-description"
              name="description"
              placeholder="Sobre o que é este baralho?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={loading}
              maxLength={280}
            />
          </div>

          <div className="flex gap-3 pt-1">
            <Button
              type="button"
              variant="brutalOutline"
              size="xl"
              className="flex-1"
              onClick={onClose}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="brutal"
              size="xl"
              className="flex-1"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle className="animate-spin" />
                  Criando...
                </>
              ) : (
                "Criar baralho"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export { CreateDeckDialog };
