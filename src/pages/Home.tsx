import Hero from '@/components/sections/Hero'
import ImpactStrip from '@/components/sections/ImpactStrip'
import FeaturesGallery from '@/components/sections/FeaturesGallery'
import Experience from '@/components/sections/Experience'
import Education from '@/components/sections/Education'
import Projects from '@/components/sections/Projects'

export default function Home() {
  return (
    <>
      <Hero />
      <ImpactStrip />
      <FeaturesGallery />
      <Experience />
      <Education />
      <Projects />
    </>
  )
}
