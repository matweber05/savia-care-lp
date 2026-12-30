import { ClipboardCheck, PackageCheck, SearchCheck, SprayCan, Wrench } from 'lucide-react'
import { Heading } from '@/components/Section'

// Texto em tom de orientação: só afirme processos depois de comprovados na operação.
const steps = [
  { icon: SearchCheck, title: 'Seleção dos equipamentos', text: 'O modelo e a medida precisam combinar com a pessoa e com os ambientes da casa.' },
  { icon: SprayCan, title: 'Higienização', text: 'Pergunte como o equipamento é limpo e como conservá-lo no dia a dia.' },
  { icon: ClipboardCheck, title: 'Inspeção', text: 'Vale conferir freios, rodas, regulagens, ponteiras e estofados.' },
  { icon: Wrench, title: 'Manutenção preventiva', text: 'Saiba quais itens pedem atenção periódica e a quem recorrer.' },
  { icon: PackageCheck, title: 'Preparação antes da entrega', text: 'Combine ajustes, montagem e orientações de uso antes de receber.' },
]

export function Care() {
  return (
    <section id="cuidado" className="glow bg-navy-900 py-20 text-white sm:py-28">
      <div className="shell">
        <Heading light eyebrow="Cuidado e preparo" title="O que observar antes de um equipamento chegar em casa" text="Cinco pontos para conversar com a nossa equipe ao escolher." />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between">
                <Icon className="size-6 text-brand-green" aria-hidden />
                <span className="text-xs text-white/40">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-6 font-semibold leading-snug">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
