import Faq from '../components/Faq'
import PricingCarousel from '../components/PricingCarousel'
import Seo from '../components/Seo'

export default function Pricing() {
  return (
    <>
      <Seo title="Pricing" description="Monthly social media packages from ₹7,999 + GST: Social Starter, Social Growth and Social Premium." />
      <div className="pricing-page"><PricingCarousel titleAs="h1" /></div>
      <Faq />
    </>
  )
}
