import { prisma } from "@buildtrix/database";
import { Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(6).max(128)
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Dados invalidos para cadastro." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const existingUser = await prisma.user.findUnique({ where: { email } });

    if (existingUser) {
      return NextResponse.json(
        { ok: false, error: "Este e-mail ja esta em uso." },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(parsed.data.password, 12);

    const user = await prisma.user.create({
      data: {
        name: parsed.data.name.trim(),
        email,
        passwordHash,
        workspaces: {
          create: {
            name: "Workspace Principal",
            isAgency: false
          }
        }
      },
      select: {
        id: true,
        name: true,
        email: true
      }
    });

    return NextResponse.json({ ok: true, user }, { status: 201 });
  } catch (error) {
    console.error("[register] failed", error);

    if (error instanceof Prisma.PrismaClientInitializationError) {
      return NextResponse.json(
        {
          ok: false,
          error: "Cadastro indisponivel no momento. O banco local ainda nao esta conectado."
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { ok: false, error: "Nao foi possivel concluir o cadastro agora." },
      { status: 500 }
    );
  }
}
