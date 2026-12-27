"use client";

import { useEffect, useRef, useState } from "react";

type Modo = "sem" | "com";
type Item = {
  x: number; y: number; giro: number; vy: number; t: number;
  etapa: number; estado: "anda" | "posto" | "trava" | "cai" | "sai";
  empurrado: boolean; perdido: boolean; entregue: boolean;
};

const ETAPAS = ["Entrada", "Atendimento", "Proposta", "Retorno"];
const POSICOES = [0.13, 0.36, 0.59, 0.82];
const PERDA: Record<Modo, number[]> = { sem: [0.12, 0.25, 0.45, 0.5], com: [0, 0, 0.08, 0.16] };
const ESPERA = 4.2;

/** Simulação ilustrativa: cotações numa esteira. `foco` é a etapa que mais trava. */
export function LinhaProducao({ foco }: { foco?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const acoes = useRef<{ trocar: (m: Modo) => void; empurrar: () => void } | null>(null);
  const [modo, setModo] = useState<Modo>("sem");
  const [placar, setPlacar] = useState({ pedidos: 0, perdidos: 0, parados: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;

    const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fonte = getComputedStyle(document.body).fontFamily;
    let L = 0, A = 0, atual: Modo = "sem", itens: Item[] = [], proximo = 0;
    let pedidos = 0, perdidos = 0, anterior = 0, visivel = true, avanco = 0, brilho = 0, quadro = 0;
    let ultimo = "";

    const escala = () => (L < 600 ? 0.8 : 1);
    const esteira = () => A * 0.62;
    const perda = (etapa: number) => (atual === "sem" && etapa === foco ? 0.75 : PERDA[atual][etapa]);
    const novo = (x: number): Item => {
      const etapa = POSICOES.findIndex((p) => p * L > x + 1);
      return { x, y: 0, giro: 0, vy: 0, t: 0, etapa: etapa < 0 ? 4 : etapa, estado: "anda", empurrado: false, perdido: false, entregue: false };
    };
    const travados = () => itens.filter((i) => i.estado === "trava");
    const soltar = (i: Item) => { i.estado = "anda"; i.etapa++; i.empurrado = true; };

    const publicar = () => {
      const parados = travados().length;
      const chave = `${pedidos}/${perdidos}/${parados}`;
      if (chave === ultimo) return;
      ultimo = chave;
      setPlacar({ pedidos, perdidos, parados });
    };

    const passo = (d: number) => {
      const sem = atual === "sem";
      const v = (sem ? 0.085 : 0.12) * Math.max(L, 620);
      const distancia = 44 * escala();
      avanco += v * d;
      proximo -= d;
      if (proximo <= 0 && !itens.some((i) => i.x < distancia && i.estado !== "cai")) {
        itens.push(novo(-30));
        proximo = sem ? 1.5 : 1.25;
      }
      let frente = Infinity;
      const fila = itens.filter((i) => i.estado !== "cai" && i.estado !== "sai").sort((a, b) => b.x - a.x);
      for (const i of fila) {
        i.t += d;
        const alvo = i.etapa < 4 ? POSICOES[i.etapa] * L : Infinity;
        if (i.estado === "anda") {
          i.x = Math.max(i.x, Math.min(i.x + v * (i.empurrado ? 1.7 : 1) * d, frente - distancia));
          if (i.x >= alvo) {
            const perde = Math.random() < perda(i.etapa);
            i.x = alvo; i.t = 0; i.empurrado = false;
            i.estado = perde && sem ? "trava" : "posto";
            i.perdido = perde && !sem;
          }
        } else if (i.estado === "posto" && i.t > 0.35) {
          if (i.perdido) { i.estado = "sai"; perdidos++; } else { soltar(i); i.empurrado = false; }
        } else if (i.estado === "trava" && i.t > ESPERA) {
          i.estado = "cai"; i.vy = -60; perdidos++;
        }
        frente = i.x;
      }
      for (const i of itens) {
        if (i.estado === "cai") { i.vy += 520 * d; i.y += i.vy * d; i.giro += 2.4 * d; i.x += 24 * d; }
        if (i.estado === "sai") i.y += 120 * d;
        if (i.x > L + 20 && !i.entregue) { i.entregue = true; pedidos++; brilho = 1; }
      }
      brilho = Math.max(0, brilho - d * 2);
      itens = itens.filter((i) => !i.entregue && i.y < A * 0.5);
      publicar();
    };

    const caixa = (x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
    const desenhar = () => {
      const y = esteira(), k = escala();
      g.clearRect(0, 0, L, A);
      g.fillStyle = "#2a3547"; g.fillRect(0, y, L, 16);
      g.fillStyle = "#46546b"; g.fillRect(0, y, L, 3);
      g.fillStyle = "#141d2b";
      for (let x = avanco % 34; x < L + 34; x += 34) g.fillRect(x, y + 3, 3, 13);
      for (let x = 20; x < L + 30; x += 52) {
        const a = avanco / 9;
        g.beginPath(); g.arc(x, y + 25, 9, 0, 7); g.fillStyle = "#1c2738"; g.fill();
        g.beginPath(); g.moveTo(x, y + 25); g.lineTo(x + Math.cos(a) * 7, y + 25 + Math.sin(a) * 7);
        g.strokeStyle = "#5c6b84"; g.lineWidth = 2; g.stroke();
      }
      g.font = `500 ${L < 600 ? 13 : 16}px ${fonte}`;
      g.textAlign = "center";
      POSICOES.forEach((p, j) => {
        const x = p * L, w = 66 * k, topo = y - 104 * k;
        g.fillStyle = "#3a475c";
        g.fillRect(x - w / 2 - 5, topo, 6, y - topo + 36);
        g.fillRect(x + w / 2 - 1, topo, 6, y - topo + 36);
        g.fillStyle = travados().some((i) => i.etapa === j) ? "#E05718" : "#55647c";
        caixa(x - w / 2 - 10, topo - 12, w + 20, 20, 4);
        g.fillStyle = "#fff"; g.fillText(ETAPAS[j], x, topo - 24);
      });
      for (const i of itens) {
        const w = 30 * k, h = 40 * k, parado = i.estado === "trava", alerta = parado || i.estado === "cai", sai = i.estado === "sai";
        g.save();
        g.translate(i.x, y - h / 2 + i.y); g.rotate(i.giro);
        if (i.estado === "cai" || sai) g.globalAlpha = Math.max(0, 1 - i.y / (A * 0.42));
        if (parado && !semMovimento) g.translate(Math.sin(i.t * 26) * Math.min(1.6, i.t * 0.4), 0);
        g.fillStyle = sai ? "#8d98a8" : alerta ? "#ffb08a" : "#fff"; caixa(-w / 2, -h / 2, w, h, 3);
        g.fillStyle = alerta ? "#b03d08" : "#0f1a2b"; g.fillRect(-w / 2 + 5, -h / 2 + 6, w * 0.42, 4);
        g.globalAlpha *= 0.45;
        for (let l = 0; l < 3; l++) g.fillRect(-w / 2 + 5, -h / 2 + 15 + l * 6, w - 10 - (l === 2 ? 8 : 0), 2);
        g.restore();
        if (parado) {
          const cy = y - h - 17;
          g.beginPath(); g.arc(i.x, cy, 9, 0, 7); g.fillStyle = "#3b1a0b"; g.fill();
          g.beginPath(); g.moveTo(i.x, cy); g.arc(i.x, cy, 9, -1.57, -1.57 + 6.283 * Math.min(1, i.t / ESPERA)); g.fillStyle = "#ff7a3a"; g.fill();
        }
      }
      if (brilho) { g.fillStyle = `rgba(224,87,24,${brilho * 0.5})`; g.fillRect(L - 8, y - 90 * k, 8, 90 * k); }
    };

    const reiniciar = (m: Modo) => {
      atual = m; pedidos = perdidos = proximo = 0;
      itens = [0.7, 0.5, 0.28, 0.08].map((p) => novo(p * L));
      if (semMovimento) for (let i = 0; i < 500; i++) passo(0.04);
      publicar(); desenhar();
    };
    const medir = () => {
      const d = Math.min(devicePixelRatio || 1, 2), antes = L;
      L = canvas.clientWidth; A = canvas.clientHeight;
      canvas.width = L * d; canvas.height = A * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      if (antes && antes !== L) for (const i of itens) i.x *= L / antes;
      desenhar();
    };
    const animar = (t: number) => {
      const d = Math.min(0.05, (t - anterior) / 1000 || 0);
      anterior = t;
      if (visivel && !document.hidden) { passo(d); desenhar(); }
      quadro = requestAnimationFrame(animar);
    };
    const proximoDe = (x: number) => travados().find((i) => Math.abs(i.x - x) < 34);
    const aoTocar = (e: PointerEvent) => {
      const i = proximoDe(e.offsetX);
      if (i && Math.abs(e.offsetY - esteira() + 26) < 64) { soltar(i); publicar(); desenhar(); }
    };
    const aoMover = (e: PointerEvent) => { canvas.style.cursor = proximoDe(e.offsetX) ? "pointer" : ""; };

    acoes.current = {
      trocar: reiniciar,
      empurrar: () => {
        const i = travados().sort((a, b) => b.t - a.t)[0];
        if (!i) return;
        soltar(i); publicar(); desenhar();
      },
    };
    medir();
    reiniciar("sem");
    const tamanho = new ResizeObserver(medir);
    tamanho.observe(canvas);
    const visao = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; });
    visao.observe(canvas);
    canvas.addEventListener("pointerdown", aoTocar);
    canvas.addEventListener("pointermove", aoMover);
    if (!semMovimento) quadro = requestAnimationFrame(animar);

    return () => {
      cancelAnimationFrame(quadro);
      tamanho.disconnect(); visao.disconnect();
      canvas.removeEventListener("pointerdown", aoTocar);
      canvas.removeEventListener("pointermove", aoMover);
      acoes.current = null;
    };
  }, [foco]);

  const trocar = (m: Modo) => { setModo(m); acoes.current?.trocar(m); };
  const sem = modo === "sem";

  return (
    <div className="text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6">
        <div className="flex rounded-full bg-[#1b2536] p-1" role="group" aria-label="Cenário da simulação">
          {(["sem", "com"] as const).map((m) => (
            <button key={m} type="button" aria-pressed={modo === m} onClick={() => trocar(m)}
              className={`min-h-11 cursor-pointer rounded-full px-5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffad83] ${modo === m ? "bg-white text-navy" : "text-white/75 hover:text-white"}`}>
              {m === "sem" ? "Sem processo" : "Com processo"}
            </button>
          ))}
        </div>
        <button type="button" disabled={!placar.parados} onClick={() => acoes.current?.empurrar()}
          className="min-h-11 cursor-pointer rounded-full border-2 border-orange px-6 text-sm font-bold tabular-nums transition-colors hover:bg-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffad83] disabled:cursor-default disabled:border-white/20 disabled:bg-transparent disabled:text-white/50">
          Cobrar retorno{placar.parados ? ` (${placar.parados})` : ""}
        </button>
      </div>
      <canvas ref={canvasRef} role="img" className="block h-[280px] w-full touch-manipulation md:h-[310px]"
        aria-label="Cotações passando por entrada, atendimento, proposta e retorno até virar pedido. Sem processo, muitas travam e caem da linha." />
      <div className="mx-auto grid max-w-6xl grid-cols-2 items-start gap-x-10 gap-y-5 px-6 md:grid-cols-[auto_auto_1fr]">
        <p className="text-sm text-white/75"><strong className="block text-[44px] leading-none text-white tabular-nums">{placar.pedidos}</strong>viraram pedido</p>
        <p className="text-sm text-white/75"><strong className="block text-[44px] leading-none text-white tabular-nums">{placar.perdidos}</strong>{sem ? "caíram sem ninguém ver" : "perdidas, com motivo anotado"}</p>
        <div className="col-span-2 max-w-[42ch] md:col-span-1 md:justify-self-end">
          <p aria-live="polite">{sem ? "Clique numa cotação parada para empurrar. Agora imagine fazer isso com todas, todo dia." : "Nem toda cotação fecha. Mas cada uma tem dono, prazo e um motivo quando se perde."}</p>
          <p className="mt-1 text-sm text-white/60">Simulação ilustrativa.</p>
        </div>
      </div>
    </div>
  );
}
