import { About } from '@/sections/About'
import { Care } from '@/sections/Care'
import { Catalog } from '@/sections/Catalog'
import { FinalCta } from '@/sections/FinalCta'
import { Hero } from '@/sections/Hero'
import { Service } from '@/sections/Service'
import { Testimonials } from '@/sections/Testimonials'

export default function Home() {
  return (
    <>
      <Hero />
      <Catalog />
      <About />
      <Care />
      <Service />
      <Testimonials />
      <FinalCta />
    </>
  )
}
