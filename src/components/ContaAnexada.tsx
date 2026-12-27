"use client";

import { useEffect, useState } from "react";
import { EVENTO_CONTA, guardarConta, lerConta, reais, semResposta, type Conta } from "@/lib/conta";

/** Mostra, no formulário, a conta do simulador que vai junto com o cadastro. */
export function ContaAnexada() {
  const [conta, setConta] = useState<Conta | null>(null);

  useEffect(() => {
    const atualizar = () => setConta(lerConta());
    atualizar();
    window.addEventListener(EVENTO_CONTA, atualizar);
    return () => window.removeEventListener(EVENTO_CONTA, atualizar);
  }, []);

  if (!conta) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-2xl bg-[#fdeee6] px-5 py-3 text-left text-sm leading-relaxed text-navy">
      <p>
        Sua conta vai junto: <strong>{reais(semResposta(conta) * conta.valor)}</strong> sem resposta por mês.
      </p>
      <button type="button" onClick={() => guardarConta(null)} className="min-h-11 cursor-pointer font-semibold underline underline-offset-4">
        Remover
      </button>
    </div>
  );
}
