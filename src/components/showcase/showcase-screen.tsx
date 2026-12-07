import { Link } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { buttonVariants } from "@/components/kit/primitives";
import { benefits, compare, pains, pitch, proof, quote, steps, trust } from "@/mock/pitch";

function Section({ title, lead, children }: { title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-2xl border-t border-border py-5xl md:grid-cols-3">
      <div className="space-y-sm">
        <h2 className="text-heading font-semibold text-foreground text-balance">{title}</h2>
        {lead && <p className="text-body-lg text-muted-foreground">{lead}</p>}
      </div>
      <div className="min-w-0 md:col-span-2">{children}</div>
    </section>
  );
}

export function ShowcaseScreen() {
  return (
    <div className="min-h-screen bg-canvas text-foreground">
      <header className="mx-auto flex max-w-landing items-center justify-between gap-lg px-lg py-xl">
        <span className="text-title font-semibold">{pitch.brand}</span>
        <nav className="flex items-center gap-lg text-body text-muted-foreground">
          <Link to="/pitch" className="hover:text-foreground">Слайды</Link>
          <Link to="/auth/register" className={buttonVariants({ variant: "secondary", size: "sm" })}>{pitch.primaryCta}</Link>
        </nav>
      </header>

      <main className="mx-auto max-w-landing px-lg">
        <section className="py-5xl">
          <p className="text-body text-muted-foreground">{pitch.audience}</p>
          <h1 className="mt-lg max-w-page text-display font-semibold text-balance md:text-hero">{pitch.promise}</h1>
          <p className="mt-xl max-w-page text-body-lg text-muted-foreground">{pitch.lead}</p>
          <div className="mt-2xl flex flex-wrap gap-sm">
            <Link to="/auth/register" className={buttonVariants({ variant: "primary", size: "lg" })}>{pitch.primaryCta}</Link>
            <Link to="/today" className={buttonVariants({ variant: "secondary", size: "lg" })}>{pitch.secondaryCta}</Link>
          </div>
        </section>

        <Section title="Знакомо?" lead="Дел много, а инструментов ещё больше.">
          <ul className="divide-y divide-border border-y border-border">
            {pains.map((p) => (
              <li key={p.title} className="py-lg">
                <h3 className="text-title font-medium">{p.title}</h3>
                <p className="mt-xs text-body text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Что вы получаете" lead="Шесть причин открывать «Моё звено» каждое утро.">
          <ul className="grid gap-x-2xl sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b.title} className="border-t border-border py-xl">
                <Link to={b.to} className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-border-strong">
                  <h3 className="text-title font-medium group-hover:underline">{b.title}</h3>
                  <p className="mt-sm text-body text-muted-foreground">{b.text}</p>
                  <p className="mt-sm flex items-center gap-xs text-meta text-foreground"><Check className="size-4 shrink-0 text-ok" aria-hidden />{b.proof}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="До и после" lead="Тот же день, но без хаоса.">
          <table className="w-full text-left text-body">
            <thead className="text-meta text-muted-foreground"><tr><th className="pb-sm font-normal">Было</th><th className="pb-sm font-normal">Стало</th></tr></thead>
            <tbody className="divide-y divide-border border-y border-border">
              {compare.map((c) => (
                <tr key={c.before}>
                  <td className="py-md pr-lg align-top text-muted-foreground"><span className="flex gap-xs"><X className="mt-xs size-4 shrink-0" aria-hidden />{c.before}</span></td>
                  <td className="py-md align-top"><span className="flex gap-xs"><Check className="mt-xs size-4 shrink-0 text-ok" aria-hidden />{c.after}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        <Section title="Начать — три шага">
          <ol className="grid gap-xl sm:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-border-strong pt-lg">
                <span className="font-mono text-meta text-muted-foreground">0{i + 1}</span>
                <h3 className="mt-xs text-title font-medium">{s.title}</h3>
                <p className="mt-sm text-body text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Вашим делам можно доверять">
          <ul className="grid gap-xl sm:grid-cols-3">
            {trust.map((t) => (
              <li key={t.title}><h3 className="text-title font-medium">{t.title}</h3><p className="mt-sm text-body text-muted-foreground">{t.text}</p></li>
            ))}
          </ul>
          <dl className="mt-3xl grid grid-cols-1 gap-xl border-t border-border pt-xl sm:grid-cols-3">
            {proof.map((p) => (
              <div key={p.label}><dd className="text-display font-semibold">{p.value}</dd><dt className="mt-xs text-body text-muted-foreground">{p.label}</dt></div>
            ))}
          </dl>
          <blockquote className="mt-2xl border-l border-border-strong pl-lg text-body-lg">{quote.text}<footer className="mt-sm text-body text-muted-foreground">{quote.author}</footer></blockquote>
        </Section>

        <section className="border-t border-border py-5xl text-center">
          <h2 className="mx-auto max-w-page text-display font-semibold text-balance">{pitch.finalTitle}</h2>
          <p className="mx-auto mt-lg max-w-page text-body-lg text-muted-foreground">{pitch.finalText}</p>
          <div className="mt-2xl flex flex-wrap justify-center gap-sm">
            <Link to="/auth/register" className={buttonVariants({ variant: "primary", size: "lg" })}>{pitch.primaryCta}</Link>
          </div>
          <p className="mt-lg text-meta text-muted-foreground">{pitch.domain}</p>
        </section>
      </main>
    </div>
  );
}
