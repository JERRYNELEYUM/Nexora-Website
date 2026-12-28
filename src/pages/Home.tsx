import {Link} from 'react-router-dom'
import {Seo,Section,Heading,ServiceCard,ProductCard,IndustryCard,CTA} from '../components/ui'
import {services,products,industries,why} from '../data/content'
import {ArrowRight,Check,MapPin,Sparkles} from 'lucide-react'

const highlights=[
  'Software Development',
  'IT Solutions',
  'Data Management',
  'Business Automation',
  'Digital Transformation',
  'Business Consultancy'
]

export default function Home(){return(<>
<Seo
  path="/"
  title="Nexora Smart Services | Software, IT & Business Solutions in Cameroon"
  desc="Nexora Smart Services Ltd provides software solutions, IT consultancy, data management, business automation and professional consultancy in Buea, Yaoundé and across Cameroon."
/>

{/* Hero */}
<div className="overflow-hidden bg-gradient-to-br from-sky/20 via-mist to-white">
  <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:gap-10 sm:px-5 sm:py-14 md:grid-cols-2 md:gap-12 md:py-24">
    <div>
      <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky/20 bg-white px-4 py-2 text-sm font-semibold text-sky-dark">
        <Sparkles className="h-4 w-4"/>
        Empowering Smart Solutions for Every Business
      </p>
      <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-navy min-[375px]:text-4xl sm:text-5xl lg:text-6xl">
        Smarter Technology. Better Business.
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-slate sm:mt-5 sm:text-lg">
        We help businesses and organisations simplify operations through practical software, reliable IT solutions, data management and professional business consultancy.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
        <Link to="/software-solutions" className="btn-p inline-flex min-h-12 w-full items-center justify-center gap-2 sm:w-auto">
          Explore Our Software <ArrowRight className="h-4 w-4"/>
        </Link>
        <Link to="/contact?service=Consultation" className="btn-s min-h-12 w-full sm:w-auto">
          Talk to Our Team
        </Link>
      </div>
      <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate">
        <span className="flex items-center gap-2"><Check className="h-4 w-4 text-sky"/>Business-focused solutions</span>
        <span className="flex items-center gap-2"><Check className="h-4 w-4 text-sky"/>Serving organisations across Cameroon</span>
      </div>
    </div>

    <div className="relative mx-auto mt-3 w-full max-w-xl sm:mt-0">
      <div className="absolute -inset-5 -z-10 rotate-2 rounded-3xl bg-sky/10"/>
      <img
        src="/images/products/nexora-stay-dashboard.png"
        alt="Nexora Stay hotel management dashboard"
        fetchPriority="high"
        decoding="async"
        className="w-full rounded-xl border border-sky/10 bg-white p-1.5 shadow-lg sm:rounded-2xl sm:p-2 sm:shadow-xl"
      />
      <div className="absolute -bottom-6 -left-3 hidden rounded-xl border border-sky/10 bg-white p-2 shadow-lg sm:block">
        <img
          src="/images/products/nexora-pos-dashboard.png"
          alt="Nexora POS business management dashboard"
          loading="lazy"
          decoding="async"
          className="w-40 rounded-lg"
        />
      </div>
    </div>
  </div>
</div>

{/* Introduction */}
<Section>
  <Heading
    k="Welcome to Nexora"
    t="Your Technology Partner for Business Growth"
    d="Nexora Smart Services Ltd combines technology expertise, software development and business consultancy to help organisations work smarter, manage information effectively and improve everyday operations."
  />
  <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {highlights.map(h=><li key={h} className="flex items-center gap-2 rounded-xl bg-mist p-4 font-semibold text-navy">
      <Check className="h-5 w-5 shrink-0 text-sky"/>{h}
    </li>)}
  </ul>
</Section>

{/* Services */}
<Section alt>
  <Heading
    k="Our Services"
    t="Practical Solutions for Real Business Needs"
    d="From managing business data to implementing software and improving digital processes, we provide services shaped around your organisation's needs."
  />
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {services.map(s=><ServiceCard key={s.slug} s={s}/>)}
  </div>
  <div className="mt-10 text-center">
    <Link to="/services" className="btn-p inline-flex items-center gap-2">
      Explore All Services <ArrowRight className="h-4 w-4"/>
    </Link>
  </div>
</Section>

{/* Software Products */}
<Section>
  <Heading
    k="Our Software"
    t="Software Designed to Simplify Business Operations"
    d="Discover Nexora's proprietary applications for hospitality and business management. Each solution is designed to address practical operational needs."
  />
  <div className="grid gap-6 lg:grid-cols-2">
    {products.map(p=><ProductCard key={p.slug} p={p}/>)}
  </div>
  <div className="mt-8 text-center">
    <Link to="/software-solutions" className="inline-flex items-center gap-2 font-semibold text-sky-dark hover:underline">
      Learn more about our software <ArrowRight className="h-4 w-4"/>
    </Link>
  </div>
</Section>

{/* Industries */}
<Section alt>
  <Heading
    k="Industries We Serve"
    t="Technology for Different Sectors"
    d="We support businesses, institutions and organisations with solutions that respond to their operational and information-management needs."
  />
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {industries.map(i=><IndustryCard key={i.title} i={i}/>)}
  </div>
  <div className="mt-8 text-center">
    <Link to="/industries" className="inline-flex items-center gap-2 font-semibold text-sky-dark hover:underline">
      Explore industries we serve <ArrowRight className="h-4 w-4"/>
    </Link>
  </div>
</Section>

{/* Why Nexora */}
<Section>
  <Heading
    k="Why Choose Nexora?"
    t="Technology That Works for Your Business"
    d="Our focus is on practical, business-oriented solutions, professional support and technology that addresses real operational challenges."
  />
  <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
    {why.map(w=><li key={w} className="card flex gap-2 text-sm font-semibold">
      <Check className="h-5 w-5 shrink-0 text-sky"/>{w}
    </li>)}
  </ul>
  <div className="mt-8">
    <Link to="/about" className="inline-flex items-center gap-2 font-semibold text-sky-dark hover:underline">
      Learn about Nexora <ArrowRight className="h-4 w-4"/>
    </Link>
  </div>
</Section>

{/* Locations */}
<Section alt>
  <Heading
    k="Our Presence"
    t="Based in Cameroon. Serving Across Cameroon."
    d="Connect with Nexora Smart Services for technology and business solutions."
  />
  <div className="grid gap-5 md:grid-cols-3">
    {[
      ['Headquarters','Buea, South-West Region, Cameroon.'],
      ['Active Branch','Yaoundé, Cameroon.'],
      ['Service Areas','Limbe, Douala and other locations across Cameroon.']
    ].map(([a,b])=><div key={a} className="card">
      <MapPin className="text-sky"/>
      <h3 className="mt-3 font-bold">{a}</h3>
      <p className="text-sm text-slate">{b}</p>
    </div>)}
  </div>
</Section>

<CTA/>
</>)}
