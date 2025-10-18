import Hero from '../components/Hero'
import Button from '../components/Button'

export default function Home() {
  return (
    <div>
      <Hero
        title='Welcome to Your Project'
        subtitle='A clean, modern, reusable Next.js + Tailwind scaffold'
        ctaText='Get Started'
        ctaLink='#'
      />
    </div>
  )
}
