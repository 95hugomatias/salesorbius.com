import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { CAMPO_ISCA } from "@/components/CampoIsca";
import { situacaoComConta } from "@/lib/conta";
import { dataEntrada, enviarPlanilha } from "@/lib/planilha";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      nome, telefone, email, empresa, site,
      faturamento, funcionarios, setor, desafio, comoConheceu, lgpd,
    } = body;

    if (body[CAMPO_ISCA]) {
      return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
    }

    // Required field validation
    if (!nome || !telefone || !email || !empresa || !faturamento || !funcionarios || !setor || !desafio || !comoConheceu) {
      return NextResponse.json(
        { error: "Todos os campos obrigatórios devem ser preenchidos." },
        { status: 400 }
      );
    }

    // Email format validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "E-mail inválido." },
        { status: 400 }
      );
    }

    // Phone validation (10-11 digits)
    const phoneDigits = telefone.replace(/\D/g, "");
    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      return NextResponse.json(
        { error: "Telefone inválido." },
        { status: 400 }
      );
    }

    // LGPD consent
    if (!lgpd) {
      return NextResponse.json(
        { error: "Consentimento LGPD é obrigatório." },
        { status: 400 }
      );
    }

    const now = new Date();
    const solicitacaoId = randomUUID();
    try {
      await enviarPlanilha("lead", {
        solicitacao_id: solicitacaoId,
        data_entrada: dataEntrada(now),
        consentimento_em: now.toISOString(),
        interesse_confirmado: "pendente",
        formulario: "home",
        nome, telefone: phoneDigits, email, empresa,
        site: site || "",
        setor, faturamento, funcionarios,
        desafio: situacaoComConta(desafio, body.conta),
        como_conheceu: comoConheceu,
      });
    } catch (error) {
      console.error("Falha ao gravar o contato da home:", error);
      return NextResponse.json(
        { error: "Erro ao enviar formulário." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, solicitacao_id: solicitacaoId });
  } catch {
    return NextResponse.json(
      { error: "Erro interno do servidor." },
      { status: 500 }
    );
  }
}
