import { Hero } from '@/components/sections/Hero'
import { Qualifications } from '@/components/sections/Qualifications'
import { FeaturedEvents } from '@/components/sections/FeaturedEvents'
import { Contact } from '@/components/sections/Contact'
import { WaterDivider } from '@/components/shared/WaterDivider'
import { About } from '@/components/sections/About'

export default function HomePage() {
  return (
    <>
      <Hero />
      <WaterDivider />
      <About />
      <WaterDivider />
      <Qualifications />
      <WaterDivider />
      <FeaturedEvents />
      <WaterDivider />
      <Contact />
    </>
  )
}