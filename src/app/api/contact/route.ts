import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { CAMPO_ISCA } from "@/components/CampoIsca";
import { dataEntrada, enviarPlanilha } from "@/lib/planilha";

export const runtime = "nodejs";
export const maxDuration = 30;

const FREE_EMAIL_DOMAINS = [
  "gmail.com", "yahoo.com", "yahoo.com.br", "hotmail.com", "hotmail.com.br",
  "outlook.com", "outlook.com.br", "live.com", "aol.com", "icloud.com",
  "protonmail.com", "mail.com", "zoho.com", "yandex.com", "gmx.com",
  "uol.com.br", "bol.com.br", "terra.com.br", "ig.com.br", "globo.com",
  "r7.com", "zipmail.com.br",
];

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

    // Email domain validation
    const emailDomain = email.split("@")[1]?.toLowerCase();
    if (FREE_EMAIL_DOMAINS.includes(emailDomain)) {
      return NextResponse.json(
        { error: "Use seu e-mail corporativo." },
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
    try {
      await enviarPlanilha("lead", {
        solicitacao_id: randomUUID(),
        data_entrada: dataEntrada(now),
        consentimento_em: now.toISOString(),
        interesse_confirmado: "pendente",
        formulario: "home",
        nome, telefone: phoneDigits, email, empresa,
        site: site || "",
        setor, faturamento, funcionarios, desafio,
        como_conheceu: comoConheceu,
      });
    } catch (error) {
      console.error("Falha ao gravar o contato da home:", error);
      return NextResponse.json(
        { error: "Erro ao enviar formulário." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Erro interno do servidor." },
      { status: 500 }
    );
  }
}
