import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProductArt } from '@/components/ProductArt'
import { Heading } from '@/components/Section'
import { categories, categoryPath } from '@/config/catalog'

export function Catalog() {
  return (
    <section id="equipamentos" className="bg-mist py-20 sm:py-28">
      <div className="shell">
        <Heading eyebrow="Equipamentos" title="Soluções para cada momento do cuidado" text="Escolha uma categoria para ver os modelos, as características e falar com a nossa equipe." />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <li key={c.slug}>
              <Link to={categoryPath(c)} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-navy-900/5 transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="aspect-4/3 bg-linear-to-br from-white to-brand-cyan/15 p-5 text-navy-900 transition-transform duration-500 group-hover:scale-105">
                  <ProductArt kind={c.art} photo={c.products[0].photos?.[0]} label={c.name} />
                </div>
                <div className="relative flex flex-1 flex-col bg-white p-6">
                  <span className="text-xs font-bold text-brand-blue">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-1 text-xl font-semibold">{c.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-900/65">{c.description}</p>
                  <span className="mt-5 flex items-center gap-1 text-sm font-semibold text-brand-blue">Ver modelos <ArrowUpRight className="size-4" /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
