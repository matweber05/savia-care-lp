import { Heading } from '@/components/Section'
import { Button } from '@/components/ui/button'
import { testimonials, whatsappLink } from '@/config/site'

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 sm:py-24">
      <div className="shell">
        <Heading eyebrow="Depoimentos" title="A experiência de quem cuida" />
        {testimonials.length ? (
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <li key={t.name + t.text}>
                <figure className="h-full rounded-3xl bg-mist p-6">
                  <blockquote className="leading-relaxed">“{t.text}”</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold">{t.name}{t.context && <span className="font-normal text-navy-900/60"> · {t.context}</span>}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 flex flex-col items-start gap-5 rounded-3xl border border-dashed border-navy-900/20 p-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-navy-900/70">Estamos começando. Este espaço vai reunir avaliações reais de clientes, publicadas com autorização.</p>
            <Button asChild variant="ghost"><a href={whatsappLink('Olá! Quero contar como foi minha experiência com a SAVIA Care.')} target="_blank" rel="noreferrer">Contar minha experiência</a></Button>
          </div>
        )}
      </div>
    </section>
  )
}
