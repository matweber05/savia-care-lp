import type { ArtKind, Photo } from '@/config/catalog'
import { cn } from '@/lib/utils'

// Ilustrações em traço, usadas enquanto não há fotografias reais.
// `m` = estrutura metálica, `d` = estofado/pegada, `a` = detalhe na cor da marca.
const art: Record<ArtKind, { m: string; d: string; a: string }> = {
  wheelchair: {
    m: 'M130 92V262H262L278 345 M130 200H250V262 M130 100Q130 80 106 80 M262 254L322 350',
    d: 'M130 112V240 M140 254H246 M150 200H228 M320 353H348',
    a: 'M170 208a82 82 0 1 0 .1 0 M170 226a64 64 0 1 0 .1 0 M170 278a12 12 0 1 0 .1 0 M170 226V354 M106 290H234 M278 322a23 23 0 1 0 .1 0',
  },
  shower: {
    m: 'M130 80V344 M270 222V344 M130 222H270 M130 176H262V222 M130 300H270 M112 82H150',
    d: 'M130 100V186 M140 218H260 M208 176H258',
    a: 'M130 344a14 14 0 1 0 .1 0 M270 344a14 14 0 1 0 .1 0 M174 218a26 10 0 0 0 52 0',
  },
  walker: {
    m: 'M112 372L138 112Q140 94 160 94H214 M290 372L262 112Q260 94 240 94H214 M128 210H272 M172 340L184 126Q186 112 200 112 M230 340L216 126Q214 112 200 112',
    d: 'M136 142L141 98 M264 142L259 98 M112 356V374 M290 356V374 M172 326V342 M230 326V342',
    a: 'M122 280H278',
  },
  crutch: {
    m: 'M182 98L204 170V368 M204 186H258',
    d: 'M170 66Q196 54 214 80 M228 186H262 M204 354V374',
    a: 'M170 66L182 98L214 80 M196 262H212 M196 282H212 M196 302H212',
  },
  commode: {
    m: 'M128 92V368 M272 180V368 M128 228H272 M108 180H272 M128 326H272',
    d: 'M128 108V190 M138 218H262 M140 180H244',
    a: 'M164 234H236L224 286H176Z M118 370H138 M262 370H282',
  },
  cane: {
    m: 'M160 110Q166 74 206 76Q240 80 240 118V360',
    d: 'M160 110Q166 74 206 76Q232 79 238 100 M240 344V372',
    a: 'M232 208H248 M232 232H248 M232 256H248',
  },
}

type Props = { kind: ArtKind; photo?: Photo; label: string; className?: string; viewBox?: string; eager?: boolean }

export function ProductArt({ kind, photo, label, className, viewBox = '40 40 320 360', eager }: Props) {
  if (photo)
    return <img {...photo} loading={eager ? 'eager' : 'lazy'} decoding="async" className={cn('h-full w-full object-contain', className)} />

  const { m, d, a } = art[kind]
  return (
    <svg viewBox={viewBox} role="img" aria-label={`Ilustração: ${label}`} className={cn('h-full w-full', className)} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="savia-art" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0.2" stopColor="#0a7fe0" />
          <stop offset="0.55" stopColor="#1fc3e6" />
          <stop offset="0.85" stopColor="#22d3ae" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="382" rx="130" ry="9" fill="currentColor" opacity=".08" />
      <path d={m} stroke="currentColor" strokeWidth="10" opacity=".55" />
      <path d={a} stroke="url(#savia-art)" strokeWidth="7" />
      <path d={d} stroke="url(#savia-art)" strokeWidth="18" />
    </svg>
  )
}
