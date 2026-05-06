import type { Request, Response, NextFunction } from "express";

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  const message = err instanceof Error ? err.message : "Erro interno inesperado.";
  res.status(500).json({ ok: false, error: message });
}

