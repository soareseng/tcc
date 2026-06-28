"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, LoaderCircle } from "lucide-react";

import { cardService, ApiError } from "@/services";
import type { Card } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitCommas(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

interface CardFormProps {
  deckId: number;
  onCreated: (card: Card) => void;
}

function CardForm({ deckId, onCreated }: CardFormProps) {
  const router = useRouter();

  const [term, setTerm] = useState("");
  const [translation, setTranslation] = useState("");
  const [definition, setDefinition] = useState("");
  const [examples, setExamples] = useState("");
  const [synonyms, setSynonyms] = useState("");
  const [antonyms, setAntonyms] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function resetFields() {
    setTerm("");
    setTranslation("");
    setDefinition("");
    setExamples("");
    setSynonyms("");
    setAntonyms("");
  }

  async function save(): Promise<Card | null> {
    setError(null);
    setSuccess(null);

    if (!term.trim()) {
      setError("Informe a palavra ou expressão do card.");
      return null;
    }

    setLoading(true);
    try {
      const { card } = await cardService.create({
        deck_id: deckId,
        term: term.trim(),
        translation: translation.trim() || undefined,
        definition: definition.trim() || undefined,
        examples: splitLines(examples),
        synonyms: splitCommas(synonyms),
        antonyms: splitCommas(antonyms),
      });
      onCreated(card);
      return card;
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Não foi possível salvar o card. Tente novamente.",
      );
      return null;
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveAndFinish(event: React.FormEvent) {
    event.preventDefault();
    const card = await save();
    if (card) {
      router.push(`/baralhos/${deckId}`);
    }
  }

  async function handleSaveAndAddAnother() {
    const card = await save();
    if (card) {
      setSuccess(`"${card.term}" adicionado ao baralho.`);
      resetFields();
    }
  }

  return (
    <form onSubmit={handleSaveAndFinish} className="space-y-5" noValidate>
      {error && (
        <div
          role="alert"
          className="rounded-md border-2 border-border bg-brand-pink px-3 py-2 text-sm font-bold text-foreground shadow-brutal-sm"
        >
          {error}
        </div>
      )}
      {success && (
        <div className="flex items-center gap-2 rounded-md border-2 border-border bg-brand-lime px-3 py-2 text-sm font-bold text-foreground shadow-brutal-sm">
          <Check className="size-4" />
          {success}
        </div>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="term">Palavra ou expressão *</Label>
        <Input
          id="term"
          name="term"
          placeholder="Ex.: serendipity"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          disabled={loading}
          autoFocus
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="translation">Tradução</Label>
        <Input
          id="translation"
          name="translation"
          placeholder="Ex.: acaso feliz"
          value={translation}
          onChange={(e) => setTranslation(e.target.value)}
          disabled={loading}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="definition">Definição</Label>
        <Textarea
          id="definition"
          name="definition"
          placeholder="O significado da palavra com suas próprias palavras."
          value={definition}
          onChange={(e) => setDefinition(e.target.value)}
          disabled={loading}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="examples">Exemplos</Label>
        <Textarea
          id="examples"
          name="examples"
          placeholder={"Um exemplo por linha.\nFinding this place was pure serendipity."}
          value={examples}
          onChange={(e) => setExamples(e.target.value)}
          disabled={loading}
        />
        <p className="text-xs font-medium text-muted-foreground">
          Um exemplo por linha.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="synonyms">Sinônimos</Label>
          <Input
            id="synonyms"
            name="synonyms"
            placeholder="luck, chance, fluke"
            value={synonyms}
            onChange={(e) => setSynonyms(e.target.value)}
            disabled={loading}
          />
          <p className="text-xs font-medium text-muted-foreground">
            Separados por vírgula.
          </p>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="antonyms">Antônimos</Label>
          <Input
            id="antonyms"
            name="antonyms"
            placeholder="misfortune"
            value={antonyms}
            onChange={(e) => setAntonyms(e.target.value)}
            disabled={loading}
          />
          <p className="text-xs font-medium text-muted-foreground">
            Separados por vírgula.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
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
              Salvando...
            </>
          ) : (
            "Salvar e concluir"
          )}
        </Button>
        <Button
          type="button"
          variant="brutalOutline"
          size="xl"
          className="flex-1"
          onClick={handleSaveAndAddAnother}
          disabled={loading}
        >
          Salvar e adicionar outro
        </Button>
      </div>
    </form>
  );
}

export { CardForm };
