import { Check, MessageCircle } from 'lucide-react'
import { ContactForm } from '@/components/ContactForm'
import { Heading } from '@/components/Section'
import { Button } from '@/components/ui/button'
import { site, whatsappLink } from '@/config/site'

const points = ['Atendimento consultivo, a partir da sua necessidade', 'Orientação na escolha de modelo e medidas', 'Contato direto pelo WhatsApp']

export function Service() {
  return (
    <section id="atendimento" className="glow bg-navy-900 py-20 sm:py-28">
      <div className="shell grid items-start gap-12 lg:grid-cols-2">
        <div>
          <div className="text-white">
          <Heading light eyebrow="Atendimento" title="Estamos aqui para ajudar você." text="Conte quem vai usar, onde e por quanto tempo. A partir disso conversamos sobre as opções." />
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-green text-navy-950"><Check className="size-3.5" /></span>{p}</li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-9">
            <a href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp {site.whatsappDisplay}</a>
          </Button>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
