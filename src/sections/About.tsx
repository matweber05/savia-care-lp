import { Heading } from '@/components/Section'

const pillars = [
  ['Quem somos', 'Uma empresa do grupo WEBER dedicada a soluções para o cuidado domiciliar.'],
  ['Nossa proposta', 'Aproximar famílias e cuidadores do equipamento adequado à rotina, à casa e à pessoa.'],
  ['Compromisso com qualidade', 'Tratar cada equipamento como parte do bem-estar de quem vai usar, com informação clara sobre ele.'],
  ['Experiência do cliente', 'Ouvir antes de indicar, explicar sem complicar e facilitar o contato.'],
]

export function About() {
  return (
    <section id="quem-somos" className="py-20 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-2">
        <Heading eyebrow="A SAVIA Care" title="Mais do que equipamentos. Soluções para cuidar melhor." text="Cuidar de alguém em casa traz dúvidas práticas. Queremos que a escolha do equipamento seja uma a menos." />
        <dl className="grid gap-px overflow-hidden rounded-3xl bg-navy-900/10 sm:grid-cols-2">
          {pillars.map(([title, text]) => (
            <div key={title} className="bg-white p-6">
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-navy-900/65">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
