import { NextResponse } from "next/server";
import { getVariante, normalizar, validar } from "@/lib/diagnostico";
import { CAMPO_ISCA } from "@/components/CampoIsca";
import { situacaoComConta } from "@/lib/conta";
import { dataEntrada, enviarPlanilha } from "@/lib/planilha";
import { randomUUID } from "node:crypto";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const raw: unknown = await request.json();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("Invalid body");
    body = raw as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
  }
  if (body[CAMPO_ISCA]) return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
  const data = normalizar(body);
  const errors = validar(data);
  if (Object.keys(errors).length) return NextResponse.json({ error: "Confira os campos indicados.", errors }, { status: 400 });

  const attribution: Record<string, string> = {};
  if (body.atribuicao && typeof body.atribuicao === "object" && !Array.isArray(body.atribuicao)) {
    const source = body.atribuicao as Record<string, unknown>;
    for (const key of ["page_path", "referrer", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "gbraid", "wbraid"]) {
      if (typeof source[key] === "string") attribution[key] = source[key].slice(0, 500);
    }
  }
  const now = new Date();
  const solicitacaoId = randomUUID();
  const cluster = getVariante(body.cluster).slug;
  try {
    await enviarPlanilha("lead", {
      ...attribution,
      solicitacao_id: solicitacaoId,
      data_entrada: dataEntrada(now),
      consentimento_em: now.toISOString(),
      interesse_confirmado: "pendente",
      formulario: "diagnostico_lp",
      nome: data.nome, telefone: data.telefone.replace(/\D/g, ""), email: data.email,
      empresa: data.empresa, setor: data.setor, desafio: situacaoComConta(data.desafio, body.conta),
      papel_comercial: data.papelComercial, pessoas_vendas: data.equipeComercial,
      cluster,
    });
  } catch (error) {
    console.error("Falha ao gravar o diagnóstico:", error);
    return NextResponse.json({ error: "Não foi possível confirmar o envio." }, { status: 502 });
  }
  return NextResponse.json({ success: true, solicitacao_id: solicitacaoId, cluster });
}
