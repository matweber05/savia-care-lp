/**
 * Catálogo estático.
 * Para usar fotos reais: coloque os arquivos em public/produtos/ e preencha `photos` no produto.
 * A primeira foto substitui a ilustração nos cards, no hero e na galeria.
 * Revise as características com o fornecedor antes de publicar.
 */
export type ArtKind = 'wheelchair' | 'shower' | 'walker' | 'crutch' | 'commode' | 'cane'

export type Photo = { src: string; alt: string; width: number; height: number }

export type Product = {
  slug: string
  name: string
  summary: string
  features: string[]
  /** Perguntas que ajudam na escolha. */
  choose: string[]
  specs: { label: string; value: string }[]
  photos?: Photo[]
}

export type Category = {
  slug: string
  name: string
  art: ArtKind
  description: string
  products: Product[]
}

const ask = 'Sob consulta'
const commercial = (...labels: string[]) => labels.map((label) => ({ label, value: ask }))

export const categories: Category[] = [
  {
    slug: 'cadeiras-de-rodas',
    name: 'Cadeiras de rodas',
    art: 'wheelchair',
    description: 'Mobilidade para dentro e fora de casa, com atenção à medida do assento e ao espaço disponível.',
    products: [
      {
        slug: 'cadeira-de-rodas-dobravel',
        name: 'Cadeira de rodas dobrável',
        summary: 'Estrutura que fecha para facilitar o transporte e o armazenamento.',
        features: ['Estrutura dobrável', 'Apoios para braços e pés', 'Rodas traseiras com aro de propulsão', 'Freios de estacionamento'],
        choose: ['Quem vai usar e por quantas horas ao dia?', 'Qual a largura das portas e corredores?', 'A cadeira será levada no carro?'],
        specs: commercial('Largura do assento', 'Capacidade de peso', 'Peso do equipamento', 'Medidas fechada'),
      },
    ],
  },
  {
    slug: 'cadeiras-de-banho',
    name: 'Cadeiras de banho',
    art: 'shower',
    description: 'Apoio para o banho sentado, pensado para o box e para a rotina de quem cuida.',
    products: [
      {
        slug: 'cadeira-de-banho-com-rodizios',
        name: 'Cadeira de banho com rodízios',
        summary: 'Assento para banho com rodízios para auxiliar no deslocamento até o banheiro.',
        features: ['Assento com abertura para higiene', 'Apoios para braços', 'Rodízios com trava'],
        choose: ['Qual a largura da porta do banheiro?', 'Existe degrau na entrada do box?', 'A pessoa precisa de ajuda para se transferir?'],
        specs: commercial('Largura total', 'Altura do assento', 'Capacidade de peso', 'Material da estrutura'),
      },
    ],
  },
  {
    slug: 'andadores',
    name: 'Andadores',
    art: 'walker',
    description: 'Base de apoio ampla para caminhar com mais estabilidade no dia a dia.',
    products: [
      {
        slug: 'andador-dobravel',
        name: 'Andador dobrável',
        summary: 'Apoio em quatro pontos, com estrutura que fecha quando não está em uso.',
        features: ['Quatro pontos de apoio', 'Empunhaduras anatômicas', 'Regulagem de altura', 'Estrutura dobrável'],
        choose: ['Qual a altura de quem vai usar?', 'Há orientação de um profissional de saúde?', 'O piso da casa tem tapetes ou desníveis?'],
        specs: commercial('Faixa de altura', 'Largura', 'Capacidade de peso', 'Peso do equipamento'),
      },
    ],
  },
  {
    slug: 'muletas',
    name: 'Muletas',
    art: 'crutch',
    description: 'Apoio para períodos de recuperação, ajustado à altura de cada pessoa.',
    products: [
      {
        slug: 'muleta-canadense',
        name: 'Muleta canadense',
        summary: 'Muleta com apoio de antebraço e empunhadura.',
        features: ['Apoio de antebraço', 'Regulagem de altura', 'Ponteira antiderrapante'],
        choose: ['Será usada uma muleta ou um par?', 'Qual a altura de quem vai usar?', 'Há indicação profissional sobre o tipo de apoio?'],
        specs: commercial('Faixa de altura', 'Capacidade de peso', 'Locação em par ou unidade'),
      },
    ],
  },
  {
    slug: 'cadeiras-sanitarias',
    name: 'Cadeiras sanitárias',
    art: 'commode',
    description: 'Mais proximidade e conforto quando o caminho até o banheiro é um desafio.',
    products: [
      {
        slug: 'cadeira-sanitaria-com-coletor',
        name: 'Cadeira sanitária com coletor',
        summary: 'Cadeira com assento sanitário e recipiente removível.',
        features: ['Coletor removível', 'Apoios para braços', 'Assento com tampa'],
        choose: ['Vai ficar no quarto ou sobre o vaso?', 'Qual a altura confortável para sentar e levantar?', 'Precisa dobrar para guardar?'],
        specs: commercial('Altura do assento', 'Largura', 'Capacidade de peso'),
      },
    ],
  },
  {
    slug: 'bengalas',
    name: 'Bengalas',
    art: 'cane',
    description: 'Um ponto extra de equilíbrio, leve e fácil de levar a qualquer lugar.',
    products: [
      {
        slug: 'bengala-regulavel',
        name: 'Bengala regulável',
        summary: 'Bengala com ajuste de altura e ponteira de apoio.',
        features: ['Regulagem de altura', 'Empunhadura ergonômica', 'Ponteira antiderrapante'],
        choose: ['Qual a altura de quem vai usar?', 'O uso é contínuo ou ocasional?', 'Precisa de ponta única ou de base com mais apoios?'],
        specs: commercial('Faixa de altura', 'Capacidade de peso', 'Material'),
      },
    ],
  },
]

export const allProducts = categories.flatMap((category) => category.products.map((product) => ({ category, product })))
export const findCategory = (slug?: string) => categories.find((c) => c.slug === slug)
export const productPath = (category: Category, product: Product) => `/equipamentos/${category.slug}/${product.slug}`
export const categoryPath = (category: Category) => `/equipamentos/${category.slug}`
