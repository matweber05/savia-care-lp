export const site = {
  name: 'SAVIA Care',
  signature: 'Uma empresa do grupo WEBER',
  description: 'Locação de equipamentos para cuidado domiciliar com atendimento consultivo: cadeiras de rodas, de banho e sanitárias, andadores, muletas e bengalas.',
  whatsapp: '5511979594378',
  whatsappDisplay: '(11) 97959-4378',
}

export const whatsappLink = (message = 'Olá! Gostaria de falar com um especialista da SAVIA Care.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

export const nav = [
  { label: 'Equipamentos', to: '/#equipamentos' },
  { label: 'Quem somos', to: '/#quem-somos' },
  { label: 'Nosso compromisso', to: '/#compromisso' },
  { label: 'Atendimento', to: '/#atendimento' },
  { label: 'Dúvidas', to: '/#duvidas' },
]

/** Não prometa prazos, áreas de entrega ou condições antes de confirmados na operação. */
export const faq = [
  { question: 'Quais equipamentos estão disponíveis?', answer: 'Trabalhamos com cadeiras de rodas, cadeiras de banho, andadores, muletas, cadeiras sanitárias e bengalas. A disponibilidade de cada modelo é confirmada no atendimento.' },
  { question: 'Como solicito uma locação?', answer: 'Fale com a gente pelo WhatsApp ou preencha o formulário desta página. Conte qual equipamento procura, quem vai usar e por quanto tempo.' },
  { question: 'Não sei qual equipamento escolher. Vocês ajudam?', answer: 'Sim. Orientamos sobre modelos e medidas a partir da sua rotina e do espaço da casa. Essa orientação não substitui a avaliação de um profissional de saúde.' },
  { question: 'Qual é o valor e o período mínimo de locação?', answer: 'Dependem do equipamento e do tempo de uso. Consulte as condições atuais pelo WhatsApp antes de contratar.' },
  { question: 'Vocês entregam na minha região?', answer: 'Envie seu bairro e cidade pelo WhatsApp para confirmarmos as opções de entrega e retirada.' },
  { question: 'Como os equipamentos são preparados?', answer: 'Damos atenção à higienização, à inspeção e à preparação antes de cada locação. Se quiser detalhes sobre um equipamento específico, pergunte à nossa equipe.' },
]
