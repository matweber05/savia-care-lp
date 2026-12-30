import { ArrowRight, MessageCircle } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ProductArt } from '@/components/ProductArt'
import { Heading } from '@/components/Section'
import { Button } from '@/components/ui/button'
import { categories, categoryPath, findCategory, productPath } from '@/config/catalog'
import { whatsappLink } from '@/config/site'
import { cn } from '@/lib/utils'
import NotFound from './NotFound'

export default function CategoryPage() {
  const category = findCategory(useParams().category)
  if (!category) return <NotFound />

  return (
    <div className="min-h-[70vh] bg-mist py-12 sm:py-16">
      <div className="shell">
        <Link to="/#equipamentos" className="text-sm font-semibold text-brand-blue">← Todos os equipamentos</Link>
        <div className="mt-6"><Heading as="h1" eyebrow="Equipamentos" title={category.name} text={category.description} /></div>
        <nav aria-label="Categorias" className="mt-8 flex gap-2 overflow-x-auto p-1">
          {categories.map((c) => (
            <Link key={c.slug} to={categoryPath(c)} aria-current={c === category ? 'page' : undefined} className={cn('shrink-0 rounded-full px-4 py-2 text-sm font-medium', c === category ? 'bg-navy-900 text-white' : 'bg-white ring-1 ring-navy-900/10')}>{c.name}</Link>
          ))}
        </nav>
        <ul className="mt-8 space-y-5">
          {category.products.map((p) => (
            <li key={p.slug} className="grid overflow-hidden rounded-3xl bg-white shadow-sm md:grid-cols-2">
              <div className="aspect-4/3 bg-linear-to-br from-white to-brand-cyan/15 p-6"><ProductArt kind={category.art} photo={p.photos?.[0]} label={p.name} eager /></div>
              <div className="flex flex-col items-start justify-center p-7 sm:p-10">
                <h2 className="text-2xl font-semibold">{p.name}</h2>
                <p className="mt-3 text-navy-900/65">{p.summary}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild variant="dark"><Link to={productPath(category, p)}>Ver detalhes <ArrowRight /></Link></Button>
                  <Button asChild><a href={whatsappLink(`Olá! Gostaria de informações sobre a locação de: ${p.name}.`)} target="_blank" rel="noreferrer"><MessageCircle /> Solicitar informações</a></Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
