import { NextResponse } from "next/server";
import { dataEntrada, enviarPlanilha } from "@/lib/planilha";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    const raw: unknown = await request.json();

    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      throw new Error("Dados inválidos");
    }

    body = raw as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Dados inválidos." },
      { status: 400 }
    );
  }

  const solicitacaoId = body.solicitacao_id;

  if (
    typeof solicitacaoId !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      solicitacaoId
    )
  ) {
    return NextResponse.json(
      { error: "Identificador inválido." },
      { status: 400 }
    );
  }

  try {
    const result = await enviarPlanilha("confirmar", {
      solicitacao_id: solicitacaoId,
      confirmado_em: dataEntrada(new Date()),
    });
    return NextResponse.json({
      confirmed: true,
      already_confirmed: result.ja_confirmado === true,
    });
  } catch (error) {
    console.error("Falha ao confirmar interesse:", error);
    return NextResponse.json(
      { error: "Não foi possível concluir a confirmação agora." },
      { status: 502 }
    );
  }
}
