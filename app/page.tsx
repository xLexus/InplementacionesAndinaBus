import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import BusOperatorsPage from "@/components/operators-section"
import { ColorCustomizer } from "@/components/color-customizer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <BusOperatorsPage />
      </main>
      <ColorCustomizer />
    </div>
  )
}
