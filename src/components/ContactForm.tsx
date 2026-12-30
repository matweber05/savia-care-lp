import { ArrowLeft, MessageCircle } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { categories } from '@/config/catalog'
import { whatsappLink } from '@/config/site'

const field = 'mt-1.5 w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-base text-navy-900'

/** Nada é enviado nem armazenado: o texto é revisado e segue pelo WhatsApp do visitante. */
export function ContactForm() {
  const [message, setMessage] = useState('')
  const [review, setReview] = useState(false)

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const value = (key: string) => String(data.get(key) ?? '').trim()
    const details = value('details')
    setMessage(`Olá! Meu nome é ${value('name')}.\nGostaria de informações sobre locação: ${value('equipment')}.${details ? `\n${details}` : ''}`)
    setReview(true)
  }

  return (
    <div className="rounded-3xl bg-white p-6 text-navy-900 shadow-xl sm:p-8">
      <form onSubmit={submit} hidden={review} className="space-y-4">
        <label className="block text-sm font-semibold">Seu nome
          <input name="name" required autoComplete="name" maxLength={80} className={field} />
        </label>
        <label className="block text-sm font-semibold">Equipamento
          <select name="equipment" className={field} defaultValue="Ainda não sei, preciso de orientação">
            <option>Ainda não sei, preciso de orientação</option>
            {categories.map((c) => <option key={c.slug}>{c.name}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold">Como podemos ajudar? <span className="font-normal text-navy-900/50">(opcional)</span>
          <textarea name="details" rows={3} maxLength={600} className={field} />
        </label>
        <Button type="submit" variant="dark" size="lg" className="w-full">Revisar mensagem</Button>
      </form>
      {review && (
        <div>
          <label className="block text-sm font-semibold">Revise e edite sua mensagem
            <textarea rows={7} value={message} onChange={(e) => setMessage(e.target.value)} className={field} autoFocus />
          </label>
          <Button asChild size="lg" className="mt-4 w-full">
            <a href={whatsappLink(message)} target="_blank" rel="noreferrer"><MessageCircle /> Abrir no WhatsApp</a>
          </Button>
          <button onClick={() => setReview(false)} className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 py-2 text-sm font-semibold">
            <ArrowLeft className="size-4" /> Voltar e alterar
          </button>
        </div>
      )}
      <p className="mt-4 text-xs text-navy-900/55">Você envia a mensagem pelo próprio WhatsApp. Este site não armazena os dados. Evite incluir informações de saúde sensíveis.</p>
    </div>
  )
}
