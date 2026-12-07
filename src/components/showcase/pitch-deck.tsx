import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, ChevronLeft, ChevronRight, Maximize, Printer, X } from "lucide-react";
import { buttonVariants } from "@/components/kit/primitives";
import { benefits, compare, pains, pitch, proof, quote, steps, trust } from "@/mock/pitch";

function Frame({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex-1">{children}</div>
      <div className="pitch-chrome flex justify-between text-muted-foreground"><span>{pitch.brand} — {pitch.domain}</span><span>{n} / {slides.length}</span></div>
    </div>
  );
}

const slides: { title: string; body: React.ReactNode }[] = [
  { title: "Обещание", body: (
    <div className="flex h-full flex-col justify-center">
      <p className="pitch-body text-muted-foreground">{pitch.audience}</p>
      <h1 className="pitch-title mt-2xl max-w-6xl text-balance">{pitch.promise}</h1>
      <p className="pitch-body-lg mt-3xl max-w-5xl text-muted-foreground">{pitch.lead}</p>
    </div>) },
  { title: "Проблема", body: (<>
    <h2 className="pitch-subtitle">Знакомо?</h2>
    <ul className="mt-4xl grid grid-cols-3 gap-4xl">
      {pains.map((p) => <li key={p.title} className="border-t-2 border-border-strong pt-2xl"><h3 className="pitch-body-lg font-semibold">{p.title}</h3><p className="pitch-body mt-lg text-muted-foreground">{p.text}</p></li>)}
    </ul></>) },
  ...[0, 3].map((start) => ({ title: start ? "Выгоды, часть 2" : "Выгоды", body: (<>
    <h2 className="pitch-subtitle">Что вы получаете</h2>
    <ul className="mt-4xl grid grid-cols-3 gap-4xl">
      {benefits.slice(start, start + 3).map((b) => <li key={b.title} className="border-t-2 border-border-strong pt-2xl"><h3 className="pitch-body-lg font-semibold">{b.title}</h3><p className="pitch-body mt-lg text-muted-foreground">{b.text}</p><p className="pitch-body mt-xl flex items-center gap-md"><Check className="size-8 shrink-0 text-ok" aria-hidden />{b.proof}</p></li>)}
    </ul></>) })),
  { title: "До и после", body: (<>
    <h2 className="pitch-subtitle">До и после</h2>
    <div className="mt-3xl divide-y divide-border border-y border-border">
      {compare.map((c) => <div key={c.before} className="pitch-body grid grid-cols-2 gap-4xl py-xl"><span className="flex items-center gap-md text-muted-foreground"><X className="size-8 shrink-0" aria-hidden />{c.before}</span><span className="flex items-center gap-md"><Check className="size-8 shrink-0 text-ok" aria-hidden />{c.after}</span></div>)}
    </div></>) },
  { title: "Как начать", body: (<>
    <h2 className="pitch-subtitle">Начать — три шага</h2>
    <ol className="mt-4xl grid grid-cols-3 gap-4xl">
      {steps.map((s, i) => <li key={s.title}><span className="pitch-stat text-muted-foreground">0{i + 1}</span><h3 className="pitch-body-lg mt-xl font-semibold">{s.title}</h3><p className="pitch-body mt-lg text-muted-foreground">{s.text}</p></li>)}
    </ol></>) },
  { title: "Доверие и цифры", body: (<>
    <h2 className="pitch-subtitle">Вашим делам можно доверять</h2>
    <ul className="mt-3xl grid grid-cols-3 gap-4xl">{trust.map((t) => <li key={t.title}><h3 className="pitch-body-lg font-semibold">{t.title}</h3><p className="pitch-body mt-md text-muted-foreground">{t.text}</p></li>)}</ul>
    <dl className="mt-4xl grid grid-cols-3 gap-4xl border-t border-border pt-2xl">{proof.map((p) => <div key={p.label}><dd className="pitch-subtitle">{p.value}</dd><dt className="pitch-body mt-sm text-muted-foreground">{p.label}</dt></div>)}</dl>
    <p className="pitch-body mt-3xl">{quote.text} — {quote.author}</p></>) },
  { title: "Призыв", body: (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <h2 className="pitch-title max-w-6xl text-balance">{pitch.finalTitle}</h2>
      <p className="pitch-body-lg mt-2xl max-w-5xl text-muted-foreground">{pitch.finalText}</p>
      <p className="pitch-subtitle mt-4xl">{pitch.domain}</p>
    </div>) },
];

function Scaled({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(([e]) => { if (e) setScale(Math.min(e.contentRect.width / 1920, e.contentRect.height / 1080)); });
    ro.observe(el); return () => ro.disconnect();
  }, []);
  const s = slides[index]!;
  return (
    <div ref={ref} className="pitch-stage h-full w-full">
      <div className="pitch-slide bg-surface text-foreground" style={{ "--pitch-scale": scale } as React.CSSProperties}>
        <Frame n={index + 1}>{s.body}</Frame>
      </div>
    </div>
  );
}

export function PitchDeck({ slide, print, onChange }: { slide: number; print: boolean; onChange: (n: number) => void }) {
  const i = Math.min(Math.max(slide, 1), slides.length) - 1;
  const cur = slides[i]!;
  const go = useCallback((d: number) => onChange(Math.min(Math.max(i + d, 0), slides.length - 1) + 1), [i, onChange]);
  const touch = useRef<number | null>(null);

  useEffect(() => {
    if (print) return;
    const k = (e: KeyboardEvent) => {
      if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); go(1); }
      if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go(-1); }
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [go, print]);
  useEffect(() => { document.title = `${i + 1}/${slides.length} — ${cur.title}`; }, [i, cur]);
  useEffect(() => { if (!print) return undefined; const t = setTimeout(() => window.print(), 400); return () => clearTimeout(t); }, [print]);

  if (print) return (
    <div className="bg-surface text-foreground">
      {slides.map((s, n) => <div key={s.title} className="pitch-print-page"><div className="pitch-slide bg-surface"><Frame n={n + 1}>{s.body}</Frame></div></div>)}
    </div>
  );

  return (
    <div className="flex h-dvh flex-col bg-canvas text-foreground">
      <header className="flex items-center justify-between gap-md border-b border-border px-lg py-sm">
        <Link to="/showcase" className="truncate text-body font-medium">{pitch.brand} — презентация</Link>
        <div className="flex shrink-0 items-center gap-xs">
          <a href="/pitch?print=1" target="_blank" rel="noreferrer" className={buttonVariants({ variant: "ghost", size: "sm" })}><Printer className="size-4" aria-hidden /><span className="hidden sm:inline">Сохранить в PDF</span></a>
          <button type="button" onClick={() => document.documentElement.requestFullscreen?.()} className={buttonVariants({ variant: "secondary", size: "sm" })}><Maximize className="size-4" aria-hidden />Показать</button>
        </div>
      </header>
      <main className="min-h-0 flex-1 p-lg"
        onTouchStart={(e) => { touch.current = e.touches[0]?.clientX ?? null; }}
        onTouchEnd={(e) => { if (touch.current === null) return; const dx = (e.changedTouches[0]?.clientX ?? touch.current) - touch.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); touch.current = null; }}>
        <Scaled index={i} />
      </main>
      <nav className="flex items-center justify-center gap-md border-t border-border py-sm" aria-label="Слайды">
        <button type="button" onClick={() => go(-1)} disabled={i === 0} aria-label="Предыдущий слайд" className={buttonVariants({ variant: "ghost", size: "sm" })}><ChevronLeft className="size-4" aria-hidden /></button>
        <span className="text-meta tabular-nums text-muted-foreground">{i + 1} из {slides.length} · {cur.title}</span>
        <button type="button" onClick={() => go(1)} disabled={i === slides.length - 1} aria-label="Следующий слайд" className={buttonVariants({ variant: "ghost", size: "sm" })}><ChevronRight className="size-4" aria-hidden /></button>
      </nav>
    </div>
  );
}
