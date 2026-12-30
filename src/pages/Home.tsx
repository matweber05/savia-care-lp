import { About } from '@/sections/About'
import { Catalog } from '@/sections/Catalog'
import { Commitment } from '@/sections/Commitment'
import { Faq } from '@/sections/Faq'
import { FinalCta } from '@/sections/FinalCta'
import { Hero } from '@/sections/Hero'
import { Service } from '@/sections/Service'

export default function Home() {
  return (
    <>
      <Hero />
      <Catalog />
      <About />
      <Commitment />
      <Service />
      <Faq />
      <FinalCta />
    </>
  )
}
