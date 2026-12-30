import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="shell py-32 text-center">
      <h1 className="text-3xl font-semibold">Página não encontrada</h1>
      <Button asChild variant="dark" className="mt-8"><Link to="/">Voltar ao início</Link></Button>
    </div>
  )
}
