import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Problem } from './components/Problem'
import { Product } from './components/Product'
import { Market } from './components/Market'
import { Consignment } from './components/Consignment'
import { WhyItWorks } from './components/WhyItWorks'
import { Economics } from './components/Economics'
import { Platform } from './components/Platform'
import { Ask } from './components/Ask'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <Hero />
      <main id="main">
        <Problem />
        <Product />
        <Market />
        <Consignment />
        <WhyItWorks />
        <Economics />
        <Platform />
        <Ask />
      </main>
      <Footer />
    </>
  )
}

export default App
