import { Menu, MessageCircle, X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { categories, categoryPath } from '@/config/catalog'
import { nav, site, whatsappLink } from '@/config/site'
import { metaFor } from '@/lib/seo'

function useRouteEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    document.title = metaFor(pathname).title
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
}

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()
  useEffect(() => setOpen(false), [pathname, hash])

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-900/95 text-white backdrop-blur" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="shell flex h-18 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3" aria-label="SAVIA Care, página inicial">
          <img src="/logo-symbol.webp" alt="" width="240" height="192" className="h-10 w-auto" />
          <span className="leading-none">
            <span className="block text-xl font-semibold tracking-wide">SAVIA</span>
            <span className="block text-[10px] tracking-[0.42em] text-white/70">CARE</span>
          </span>
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-7 text-sm lg:flex">
          {nav.map((item) => <Link key={item.to} to={item.to} className="text-white/75 hover:text-white">{item.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={whatsappLink()} target="_blank" rel="noreferrer">Falar com especialista</a>
          </Button>
          <button className="grid size-11 cursor-pointer place-items-center lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" aria-label="Menu" className="shell flex flex-col pb-4 lg:hidden">
          {nav.map((item) => <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="border-t border-white/10 py-3.5">{item.label}</Link>)}
        </nav>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 pb-24 pt-14 text-sm text-white/70">
      <div className="shell grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <img src="/logo-full.webp" alt={`${site.name}. ${site.signature}`} width="560" height="438" loading="lazy" className="h-auto w-52" />
        <nav aria-label="Equipamentos">
          <h2 className="mb-3 font-semibold text-white">Equipamentos</h2>
          <ul className="space-y-2">
            {categories.map((c) => <li key={c.slug}><Link to={categoryPath(c)} className="hover:text-white">{c.name}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 font-semibold text-white">Contato</h2>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="hover:text-white">WhatsApp {site.whatsappDisplay}</a>
        </div>
      </div>
      <p className="shell mt-12 text-xs text-white/50">© {site.name}. {site.signature}. Imagens ilustrativas; confirme características e disponibilidade com a nossa equipe.</p>
    </footer>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  useRouteEffects()
  return (
    <>
      <a href="#conteudo" className="sr-only z-50 rounded bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">{children}</main>
      <Footer />
      <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Falar pelo WhatsApp" className="fixed bottom-4 right-4 z-50 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl transition-transform hover:scale-105">
        <MessageCircle className="size-7" />
      </a>
    </>
  )
}
