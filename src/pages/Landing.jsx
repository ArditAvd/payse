import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Problem from '../components/Problem'
import Solution from '../components/Solution'
import DemoFlow from '../components/DemoFlow'
import ProductPreview from '../components/ProductPreview'
import Features from '../components/Features'
import WhyItMatters from '../components/WhyItMatters'
import FinalCTA from '../components/FinalCTA'
import Footer from '../components/Footer'

export default function Landing() {
  const navigate = useNavigate()
  const goDemo = () => navigate('/demo')

  return (
    <div className="min-h-screen bg-sand-50">
      <Navbar onDemo={goDemo} />
      <main>
        <Hero onDemo={goDemo} />
        <Problem />
        <Solution />
        <DemoFlow onDemo={goDemo} />
        <ProductPreview onDemo={goDemo} />
        <Features />
        <WhyItMatters />
        <FinalCTA onDemo={goDemo} />
      </main>
      <Footer />
    </div>
  )
}
