import { ArrowRight, Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ProductArt } from '@/components/ProductArt'
import { Button } from '@/components/ui/button'
import { categories, categoryPath } from '@/config/catalog'
import { whatsappLink } from '@/config/site'
import { cn } from '@/lib/utils'

export function Hero() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const current = categories[index]

  useEffect(() => {
    if (!playing || hovered || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(() => setIndex((i) => (i + 1) % categories.length), 4500)
    return () => clearTimeout(id)
  }, [index, playing, hovered])

  return (
    <section className="glow overflow-hidden bg-navy-900 text-white">
      <div className="shell grid items-center gap-8 py-12 lg:min-h-[640px] lg:grid-cols-2 lg:py-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-green">Cuidado domiciliar</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">
            Cuidar em casa com mais <span className="text-gradient">segurança e conforto</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
            A SAVIA Care ajuda famílias e cuidadores a escolher equipamentos de mobilidade e apoio para a rotina em casa.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg"><Link to="/#equipamentos">Conhecer equipamentos <ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="outline"><a href={whatsappLink()} target="_blank" rel="noreferrer">Falar com especialista</a></Button>
          </div>
          <p className="mt-8 text-xs uppercase tracking-[0.22em] text-white/70">
            Uma empresa do grupo <strong className="font-bold text-white">WEBER</strong>
          </p>
        </div>

        <div role="group" aria-roledescription="carrossel" aria-label="Equipamentos em destaque" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-6 rounded-full border border-white/10 bg-radial from-brand-cyan/25 to-transparent to-70%" />
            {categories.map((c, i) => (
              <div key={c.slug} aria-hidden={i !== index} className={cn('absolute inset-0 p-4 text-white transition-all duration-700', i === index ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0')}>
                <ProductArt kind={c.art} photo={c.products[0].photos?.[0]} label={c.name} eager={i === 0} />
              </div>
            ))}
          </div>
          <Link to={categoryPath(current)} className="mx-auto mt-2 flex w-fit items-center gap-2 text-sm font-semibold hover:text-brand-cyan">
            {current.name} <ArrowRight className="size-4" />
          </Link>
          <div className="mt-3 flex items-center justify-center">
            {categories.map((c, i) => (
              <button key={c.slug} onClick={() => { setIndex(i); setPlaying(false) }} aria-label={`Mostrar ${c.name}`} aria-current={i === index} className="group grid h-9 w-8 cursor-pointer place-items-center">
                <span className={cn('h-1.5 rounded-full transition-all', i === index ? 'w-6 bg-brand-green' : 'w-1.5 bg-white/30 group-hover:bg-white/60')} />
              </button>
            ))}
            <button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pausar rotação' : 'Retomar rotação'} className="ml-2 grid size-9 cursor-pointer place-items-center text-white/60 hover:text-white">
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
