import { ClipboardCheck, PackageCheck, SearchCheck, SprayCan, Wrench } from 'lucide-react'
import { Heading } from '@/components/Section'
import { useReveal } from '@/lib/useReveal'
import { cn } from '@/lib/utils'

// Texto em tom de orientação: só afirme processos depois de comprovados na operação.
const steps = [
  { icon: SearchCheck, title: 'Seleção dos equipamentos', text: 'O modelo e a medida precisam combinar com a pessoa e com os ambientes da casa.' },
  { icon: SprayCan, title: 'Higienização', text: 'Pergunte como o equipamento é limpo e como conservá-lo no dia a dia.' },
  { icon: ClipboardCheck, title: 'Inspeção', text: 'Vale conferir freios, rodas, regulagens, ponteiras e estofados.' },
  { icon: Wrench, title: 'Manutenção preventiva', text: 'Saiba quais itens pedem atenção periódica e a quem recorrer.' },
  { icon: PackageCheck, title: 'Preparação antes da entrega', text: 'Combine ajustes, montagem e orientações de uso antes de receber.' },
]

export function Care() {
  const { ref, hidden } = useReveal<HTMLOListElement>()

  return (
    <section id="cuidado" className="glow bg-navy-900 py-20 text-white sm:py-28">
      <div className="shell">
        <Heading light eyebrow="Cuidado e preparo" title="O que observar antes de um equipamento chegar em casa" text="Cinco pontos para conversar com a nossa equipe ao escolher." />
        <ol ref={ref} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(({ icon: Icon, title, text }, i) => {
            const delay = { transitionDelay: hidden ? '0ms' : `${i * 160}ms` }
            const iconDelay = { transitionDelay: hidden ? '0ms' : `${i * 160 + 300}ms` }
            return (
              // O li cuida da entrada; o card interno, do hover (sem herdar o atraso).
              <li key={title} style={delay} className={cn('transition-[opacity,translate] duration-700 ease-out', hidden && 'translate-y-10 opacity-0')}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:-translate-y-1.5 hover:border-brand-green/50 hover:bg-white/10">
                  <span aria-hidden style={iconDelay} className={cn('absolute inset-x-0 top-0 h-0.5 origin-left bg-linear-to-r from-brand-cyan to-brand-green transition-[scale] duration-700', hidden && 'scale-x-0')} />
                  <div className="flex items-center justify-between">
                    <span style={iconDelay} className={cn('transition-[scale,rotate] duration-500 ease-[cubic-bezier(.34,1.56,.64,1)]', hidden && 'scale-0 -rotate-45')}>
                      <Icon className="size-6 text-brand-green transition-transform duration-300 group-hover:scale-125" aria-hidden />
                    </span>
                    <span className="text-xs text-white/40">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-6 font-semibold leading-snug">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{text}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
