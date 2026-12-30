import { MessageCircle, Plus } from 'lucide-react'
import { Heading } from '@/components/Section'
import { Button } from '@/components/ui/button'
import { faq, whatsappLink } from '@/config/site'

export function Faq() {
  return (
    <section id="duvidas" className="py-20 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Heading eyebrow="Dúvidas" title="Perguntas frequentes" text="Não encontrou o que procurava? Fale com a gente." />
          <Button asChild variant="dark" className="mt-7">
            <a href={whatsappLink('Olá! Tenho uma dúvida sobre a locação de equipamentos.')} target="_blank" rel="noreferrer"><MessageCircle /> Tirar uma dúvida</a>
          </Button>
        </div>
        <div className="divide-y divide-navy-900/10 border-y border-navy-900/10">
          {faq.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold [&::-webkit-details-marker]:hidden">
                {question}
                <Plus className="size-5 shrink-0 text-brand-blue transition-transform group-open:rotate-45" aria-hidden />
              </summary>
              <p className="pb-5 pr-9 leading-relaxed text-navy-900/70">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
