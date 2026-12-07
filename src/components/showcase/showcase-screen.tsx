import { Link } from "@tanstack/react-router";
import { buttonVariants } from "@/components/kit/primitives";
import { buildSteps, capabilities, principles, showcaseStats } from "@/mock/showcase";

function Section({ title, lead, children }: { title: string; lead: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-2xl border-t border-border py-5xl md:grid-cols-3">
      <div className="space-y-sm">
        <h2 className="text-heading font-semibold text-foreground">{title}</h2>
        <p className="text-body-lg text-muted-foreground">{lead}</p>
      </div>
      <div className="md:col-span-2">{children}</div>
    </section>
  );
}

export function ShowcaseScreen() {
  return (
    <div className="min-h-screen bg-canvas text-foreground">
      <header className="mx-auto flex max-w-landing items-center justify-between gap-lg px-lg py-xl">
        <span className="text-title font-semibold">LifeHub</span>
        <nav className="flex items-center gap-lg text-body text-muted-foreground">
          <Link to="/kit" className="hidden hover:text-foreground sm:inline">Дизайн-система</Link>
          <Link to="/" className="hover:text-foreground">Все экраны</Link>
        </nav>
      </header>

      <main className="mx-auto max-w-landing px-lg">
        <section className="py-5xl">
          <p className="text-body text-muted-foreground">Личные и рабочие проекты в одном месте</p>
          <h1 className="mt-lg max-w-page text-display font-semibold text-balance md:text-hero">
            Рабочее место, в котором дела не теряются
          </h1>
          <p className="mt-xl max-w-page text-body-lg text-muted-foreground">
            LifeHub ведёт задачи, проекты, заметки, файлы и время. ИИ помогает спланировать день и разобраться в проекте, но ничего не меняет без вашего подтверждения.
          </p>
          <div className="mt-2xl flex flex-wrap gap-sm">
            <Link to="/today" className={buttonVariants({ variant: "primary", size: "lg" })}>Открыть «Сегодня»</Link>
            <Link to="/projects" className={buttonVariants({ variant: "secondary", size: "lg" })}>Посмотреть проекты</Link>
          </div>
          <dl className="mt-4xl grid grid-cols-2 gap-xl border-t border-border pt-xl md:grid-cols-4">
            {showcaseStats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-display font-semibold tabular-nums">{s.value}</dd>
                <dd className="mt-xs text-body text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Section title="Возможности" lead="Шесть сценариев, ради которых LifeHub открывают каждый день.">
          <ul className="grid gap-x-2xl sm:grid-cols-2">
            {capabilities.map((c) => (
              <li key={c.title} className="border-t border-border py-xl">
                <Link to={c.to} className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-border-strong">
                  <div className="flex items-baseline justify-between gap-md">
                    <h3 className="text-title font-medium group-hover:underline">{c.title}</h3>
                    <span className="font-mono text-meta text-muted-foreground">{c.route}</span>
                  </div>
                  <p className="mt-sm text-body text-muted-foreground">{c.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Как это выглядит" lead="Зрелый инструмент: иерархию держат сетка, шрифт и ритм, а не украшения.">
          <ol className="divide-y divide-border">
            {principles.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[auto_1fr] gap-lg py-lg">
                <span className="font-mono text-body text-muted-foreground tabular-nums">0{i + 1}</span>
                <div>
                  <h3 className="text-title font-medium">{p.title}</h3>
                  <p className="mt-xs text-body text-muted-foreground">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Как это сделано" lead="Дизайн можно забрать в рабочий проект без перерисовки.">
          <ol className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
            {buildSteps.map((s, i) => (
              <li key={s.title} className="bg-surface p-xl">
                <span className="text-meta text-muted-foreground">Шаг {i + 1}</span>
                <h3 className="mt-xs text-title font-medium">{s.title}</h3>
                <p className="mt-sm text-body text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <section className="border-t border-border py-5xl text-center">
          <h2 className="mx-auto max-w-page text-display font-semibold text-balance">Начните с одной задачи — остальное LifeHub разложит сам</h2>
          <div className="mt-2xl flex flex-wrap justify-center gap-sm">
            <Link to="/auth/register" className={buttonVariants({ variant: "primary", size: "lg" })}>Создать аккаунт</Link>
            <Link to="/kit" className={buttonVariants({ variant: "ghost", size: "lg" })}>Открыть дизайн-систему</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
