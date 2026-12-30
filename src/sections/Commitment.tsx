import { HeartHandshake, MessagesSquare, ShieldCheck, SprayCan } from 'lucide-react'
import { ProductArt } from '@/components/ProductArt'
import { Heading } from '@/components/Section'
import { useReveal } from '@/lib/useReveal'
import { cn } from '@/lib/utils'

const pillars = [
  { icon: ShieldCheck, title: 'Qualidade e atenção', text: 'Equipamentos selecionados com atenção às características, qualidade e condições de uso.' },
  { icon: SprayCan, title: 'Higienização e cuidado', text: 'Atenção aos processos de higienização, inspeção e preparação dos equipamentos antes de cada locação.' },
  { icon: MessagesSquare, title: 'Atendimento humanizado', text: 'Uma equipe disponível para esclarecer dúvidas e ajudar o cliente durante sua jornada de contratação.' },
  { icon: HeartHandshake, title: 'Compromisso com o cliente', text: 'Buscamos oferecer uma experiência simples, transparente e confiável, desde a escolha até o encerramento da locação.' },
]

const checks = ['Estrutura', 'Freios e rodas', 'Estofado', 'Regulagens']

export function Commitment() {
  const { ref, hidden } = useReveal<HTMLDivElement>()

  return (
    <section id="compromisso" className="bg-mist py-20 sm:py-28">
      <div className="shell">
        <Heading
          eyebrow="Nosso compromisso"
          title="Cada detalhe importa quando o assunto é cuidado."
          text="Na SAVIA Care, acreditamos que facilitar o cuidado em casa começa com equipamentos adequados, informações claras e um atendimento próximo de cada família."
        />
        <div ref={ref} className="mt-12 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <figure className="glow flex flex-col justify-between rounded-3xl bg-navy-900 p-7 text-white">
            <div className="mx-auto aspect-square w-full max-w-xs">
              <ProductArt kind="wheelchair" label="cadeira de rodas" />
            </div>
            <figcaption>
              <p className="text-sm font-semibold">Pontos de atenção em um equipamento</p>
              <ul className="mt-3 flex flex-wrap gap-2 text-xs">
                {checks.map((c) => <li key={c} className="rounded-full border border-brand-green/40 px-3 py-1.5 text-white/80">{c}</li>)}
              </ul>
            </figcaption>
          </figure>

          <ul className="grid gap-5 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <li key={title} style={{ transitionDelay: hidden ? '0ms' : `${i * 120}ms` }} className={cn('transition-[opacity,translate] duration-700 ease-out', hidden && 'translate-y-8 opacity-0')}>
                <div className="relative h-full overflow-hidden rounded-3xl bg-white p-7 shadow-sm ring-1 ring-navy-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brand-cyan to-brand-green" />
                  <span className="grid size-12 place-items-center rounded-2xl bg-navy-900 text-brand-green"><Icon className="size-6" aria-hidden /></span>
                  <h3 className="mt-6 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-900/65">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
