export const site = {
  name: 'SAVIA Care',
  signature: 'Uma empresa do grupo WEBER',
  description: 'Equipamentos para cuidado domiciliar com atendimento consultivo: cadeiras de rodas, de banho e sanitárias, andadores, muletas e bengalas.',
  whatsapp: '5511979594378',
  whatsappDisplay: '(11) 97959-4378',
}

export const whatsappLink = (message = 'Olá! Gostaria de falar com um especialista da SAVIA Care.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

export const nav = [
  { label: 'Equipamentos', to: '/#equipamentos' },
  { label: 'Quem somos', to: '/#quem-somos' },
  { label: 'Cuidado e preparo', to: '/#cuidado' },
  { label: 'Atendimento', to: '/#atendimento' },
]

/** Adicione somente avaliações reais e com autorização de publicação. */
export const testimonials: { name: string; text: string; context?: string }[] = []
