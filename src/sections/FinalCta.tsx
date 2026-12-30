import { MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { site, whatsappLink } from '@/config/site'

export function FinalCta() {
  return (
    <section className="bg-linear-to-br from-navy-800 via-navy-900 to-[#0d4a5c] py-24 text-center text-white sm:py-32">
      <div className="shell flex flex-col items-center">
        <img src="/logo-symbol.webp" alt="" width="240" height="192" loading="lazy" className="h-16 w-auto" />
        <h2 className="mt-8 max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl">Cuidar de quem importa merece uma <span className="text-gradient">experiência melhor.</span></h2>
        <Button asChild size="lg" className="mt-10"><a href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle /> Falar com a SAVIA Care</a></Button>
        <p className="mt-6 text-xs uppercase tracking-[0.22em] text-white/50">{site.signature}</p>
      </div>
    </section>
  )
}
