"use client";

import { useState } from "react";

type Credits = {
  debited: number;
  remaining: number;
};

type GenerationResponse<T> = {
  ok: boolean;
  error?: string;
  credits?: Credits;
  result?: T;
};

export function useToolGeneration<T>(tool: string, userId: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [credits, setCredits] = useState<Credits | null>(null);
  const [result, setResult] = useState<T | null>(null);

  async function generate(input: unknown, onResult?: (next: T) => string | null | undefined) {
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3333/api";
      const response = await fetch(`${apiBase}/generations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, tool, input })
      });

      const payload = (await response.json()) as GenerationResponse<T>;
      if (!response.ok || !payload.ok || !payload.result) {
        throw new Error(payload.error ?? "Nao foi possivel concluir a geracao.");
      }

      setResult(payload.result);
      setCredits(payload.credits ?? null);
      setMessage(onResult ? onResult(payload.result) ?? null : null);
      return payload.result;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro inesperado.");
      return null;
    } finally {
      setLoading(false);
    }
  }

  return {
    loading,
    error,
    message,
    credits,
    result,
    setMessage,
    generate
  };
}
