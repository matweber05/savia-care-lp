import { allProducts, categories, categoryPath, productPath } from '@/config/catalog'
import { site } from '@/config/site'

const home = { title: 'SAVIA Care | Equipamentos para cuidado domiciliar', description: site.description }

const pages: Record<string, { title: string; description: string }> = {
  '/': home,
  ...Object.fromEntries(categories.map((c) => [categoryPath(c), { title: `${c.name} | ${site.name}`, description: c.description }])),
  ...Object.fromEntries(allProducts.map(({ category, product }) => [productPath(category, product), { title: `${product.name} | ${site.name}`, description: product.summary }])),
}

export const routes = Object.keys(pages)
export const metaFor = (path: string) => pages[path.replace(/(.)\/$/, '$1')] ?? { title: `Página não encontrada | ${site.name}`, description: home.description }
