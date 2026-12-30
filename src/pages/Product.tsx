import { Check, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProductArt } from '@/components/ProductArt'
import { Button } from '@/components/ui/button'
import { categoryPath, findCategory, type ArtKind, type Category, type Product } from '@/config/catalog'
import { whatsappLink } from '@/config/site'
import { cn } from '@/lib/utils'
import NotFound from './NotFound'

/** Recortes da ilustração usados como vistas de detalhe enquanto não há fotos. */
const details: Record<ArtKind, [string, string][]> = {
  wheelchair: [['Roda traseira', '70 195 200 200'], ['Encosto e apoios', '80 60 200 200']],
  shower: [['Assento', '110 130 180 180'], ['Rodízios', '100 260 200 120']],
  walker: [['Empunhaduras', '110 70 180 180'], ['Ponteiras', '90 260 220 140']],
  crutch: [['Apoio de antebraço', '130 40 160 160'], ['Regulagem', '130 230 160 160']],
  commode: [['Coletor', '130 200 140 110'], ['Encosto e apoios', '90 80 200 160']],
  cane: [['Empunhadura', '140 55 130 130'], ['Ponteira', '180 270 120 120']],
}

function Gallery({ category, product }: { category: Category; product: Product }) {
  const [index, setIndex] = useState(0)
  const views = product.photos?.length
    ? product.photos.map((photo) => ({ label: photo.alt, photo, viewBox: undefined }))
    : [['Visão geral', '40 40 320 360'], ...details[category.art]].map(([label, viewBox]) => ({ label, viewBox, photo: undefined }))
  const view = views[index]

  return (
    <div>
      <div className="aspect-square overflow-hidden rounded-3xl bg-linear-to-br from-mist to-brand-cyan/20 p-6">
        <ProductArt kind={category.art} photo={view.photo} viewBox={view.viewBox} label={`${product.name}: ${view.label}`} eager />
      </div>
      <div className="mt-3 grid grid-cols-4 gap-3">
        {views.map((v, i) => (
          <button key={v.label} onClick={() => setIndex(i)} aria-label={v.label} aria-pressed={i === index} className={cn('aspect-square cursor-pointer overflow-hidden rounded-xl bg-mist p-1.5 ring-2', i === index ? 'ring-brand-blue' : 'ring-transparent')}>
            <ProductArt kind={category.art} photo={v.photo} viewBox={v.viewBox} label={v.label} />
          </button>
        ))}
      </div>
      {!product.photos?.length && <p className="mt-3 text-xs text-navy-900/55">{view.label}. Imagem ilustrativa; o modelo disponível pode ser diferente. Peça fotos pelo WhatsApp.</p>}
    </div>
  )
}

export default function ProductPage() {
  const params = useParams()
  const category = findCategory(params.category)
  const product = category?.products.find((p) => p.slug === params.product)
  if (!category || !product) return <NotFound />
  const contact = whatsappLink(`Olá! Gostaria de informações sobre a locação de: ${product.name}.`)

  return (
    <article className="py-10 sm:py-16">
      <div className="shell">
        <nav aria-label="Trilha" className="text-sm text-navy-900/60">
          <Link to="/" className="hover:underline">Início</Link> / <Link to={categoryPath(category)} className="hover:underline">{category.name}</Link> / <span aria-current="page">{product.name}</span>
        </nav>
        <div className="mt-6 grid gap-10 lg:grid-cols-2">
          <Gallery key={product.slug} category={category} product={product} />
          <div>
            <h1 className="text-3xl font-semibold sm:text-4xl">{product.name}</h1>
            <p className="mt-4 text-lg text-navy-900/70">{product.summary}</p>
            <Button asChild size="lg" variant="dark" className="mt-7 w-full sm:w-auto"><a href={contact} target="_blank" rel="noreferrer"><MessageCircle /> Solicitar informações</a></Button>

            <h2 className="mt-10 font-semibold">Características</h2>
            <ul className="mt-3 space-y-2">
              {product.features.map((f) => <li key={f} className="flex gap-3"><Check className="mt-1 size-4 shrink-0 text-brand-blue" />{f}</li>)}
            </ul>

            <h2 className="mt-10 font-semibold">Dimensões e informações comerciais</h2>
            <dl className="mt-3 divide-y divide-navy-900/10 border-y border-navy-900/10 text-sm">
              {[...product.specs, { label: 'Valor da locação, disponibilidade e entrega', value: 'Sob consulta' }].map((s) => (
                <div key={s.label} className="flex justify-between gap-4 py-3"><dt className="text-navy-900/60">{s.label}</dt><dd className="text-right font-medium">{s.value}</dd></div>
              ))}
            </dl>

            <h2 className="mt-10 font-semibold">Para escolher bem</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-navy-900/70">
              {product.choose.map((q) => <li key={q}>{q}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </article>
  )
}
