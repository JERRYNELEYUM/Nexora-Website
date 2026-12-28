import {useState} from 'react'
import {Link,useParams} from 'react-router-dom'
import {Seo,Section,Heading,PageHero,Mock,ServiceCard,ProductCard,IndustryCard,CTA} from '../components/ui'
import {services,products,industries,values,projects,projectCategories,posts,blogCategories} from '../data/content'
import {industryDetails} from '../data/industryDetails'
import {ExternalLink,Check} from 'lucide-react'


export const About = () => (
  <>
    <Seo
      path="/about"
      title="About Nexora Smart Services Ltd"
      desc="Learn about Nexora Smart Services Ltd, an independent technology and business consultancy headquartered in Buea, Cameroon, with a branch in Yaoundé."
    />

    <PageHero
      t="About Nexora Smart Services Ltd"
      d="Empowering Smart Solutions for Every Business."
    />

    <Section>
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-3">
          <Heading
            k="Who We Are"
            t="Technology and Business Expertise Working Together"
            d="Nexora Smart Services Ltd is an independent technology and business consultancy company helping businesses, organisations and entrepreneurs use practical solutions to work smarter, improve operations and make informed decisions."
          />

          <div className="space-y-4 leading-7 text-slate">
            <p>
              Headquartered in Buea, Cameroon, with an active branch in
              Yaoundé, we combine technology, software solutions and
              professional consultancy to address real organisational needs.
            </p>

            <p>
              Our areas of work include software development, hotel
              management solutions, point-of-sale systems, inventory
              management, data management, IT solutions, digital
              transformation, automation, training and business consultancy.
            </p>

            <p>
              We work with individuals, small and medium-sized businesses,
              government organisations and NGOs across different sectors.
              Our approach is to understand each client's requirements
              before discussing suitable solutions and an agreed scope of work.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="card h-full space-y-5">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-sky-dark">
                Our Company
              </p>
              <h2 className="mt-2 text-2xl font-bold text-navy">
                Independent. Practical. Solutions-focused.
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-navy">Headquarters</p>
                <p className="text-slate">Buea, Cameroon</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-navy">Branch</p>
                <p className="text-slate">Yaoundé, Cameroon</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-navy">Business Focus</p>
                <p className="text-slate">
                  Technology, software and business consultancy
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-navy">Who We Serve</p>
                <p className="text-slate">
                  Individuals, SMEs, government organisations and NGOs
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <div className="card">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-dark">
            Our Mission
          </p>
          <h2 className="mt-2 text-xl font-bold text-navy">
            Making Better Solutions Accessible
          </h2>
          <p className="mt-3 leading-7 text-slate">
            To provide accessible, innovative and reliable technology and
            consultancy solutions that empower businesses and institutions
            to improve productivity, efficiency and sustainable growth.
          </p>
        </div>

        <div className="card">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-dark">
            Our Vision
          </p>
          <h2 className="mt-2 text-xl font-bold text-navy">
            Building a Trusted Solutions Company
          </h2>
          <p className="mt-3 leading-7 text-slate">
            To become a trusted technology and business solutions provider
            in Cameroon and across Africa.
          </p>
        </div>
      </div>

      <div className="mt-14">
        <Heading
          k="Our Approach"
          t="Understanding First. Solutions Second."
          d="We believe effective technology should address real challenges. Our work begins with understanding the organisation, its processes and its priorities."
        />

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              n: "01",
              t: "Understand",
              d: "We discuss your needs, existing processes and operational challenges."
            },
            {
              n: "02",
              t: "Recommend",
              d: "We identify suitable technology or consultancy options based on your requirements."
            },
            {
              n: "03",
              t: "Implement",
              d: "We work towards the agreed solution, scope and delivery arrangements."
            },
            {
              n: "04",
              t: "Support",
              d: "We discuss the appropriate training and ongoing support for the solution."
            }
          ].map(step => (
            <div key={step.n} className="card">
              <span className="text-sm font-bold text-sky-dark">
                {step.n}
              </span>
              <h3 className="mt-3 font-bold text-navy">{step.t}</h3>
              <p className="mt-2 text-sm leading-6 text-slate">
                {step.d}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <Heading
          k="Our Principles"
          t="The Values Behind Our Work"
          d="Our values guide how we approach our responsibilities, engage with clients and develop practical solutions."
        />

        <ul className="mt-5 flex flex-wrap gap-3">
          {values.map(v => (
            <li
              key={v}
              className="rounded-full bg-mist px-4 py-2 text-sm font-semibold text-navy"
            >
              {v}
            </li>
          ))}
        </ul>
      </div>

      <div className="card mt-14">
        <div className="grid gap-5 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sky-dark">
              Our Presence
            </p>
            <h2 className="mt-2 text-2xl font-bold text-navy">
              Rooted in Cameroon. Serving Diverse Organisations.
            </h2>
          </div>

          <p className="leading-7 text-slate">
            With our headquarters in Buea and an active branch in Yaoundé,
            Nexora Smart Services Ltd serves organisations across Cameroon.
            We aim to build practical working relationships and provide
            solutions aligned with each client's needs.
          </p>
        </div>
      </div>
    </Section>

    <CTA />
  </>
)



export const Services=()=><><Seo path="/services" title="Our Services" desc="Explore Nexora Smart Services Ltd's software development, IT solutions, data management, business automation, training and consultancy services in Cameroon."/>
<PageHero t="Our Services" d="Practical technology, software and professional consultancy solutions designed to help businesses and organisations work smarter, operate efficiently and grow."/>
<Section>
<Heading k="How We Help" t="Solutions Designed Around Your Business" d="Every organisation faces different challenges. Nexora combines technology expertise and business consultancy to deliver practical solutions that address operational needs, improve efficiency and support informed decision-making."/>
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">{services.map(s=><ServiceCard key={s.slug} s={s}/>)}</div>
</Section>
<CTA/></>



export function ServiceDetail() {
  const { slug } = useParams()
  const s = services.find(x => x.slug === slug)

  if (!s) {
    return (
      <Section>
        <h1 className="text-2xl font-bold sm:text-3xl">Service not found</h1>
        <Link to="/services" className="btn-p mt-6 w-full sm:w-auto">
          View all services
        </Link>
      </Section>
    )
  }

  return (
    <>
      <Seo
        path={`/services/${s.slug}`}
        title={`${s.title} | Nexora Smart Services`}
        desc={s.desc}
      />

      <PageHero t={s.title} d={s.desc} />

      <Section>
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
          {[
            ['Problem addressed', s.problem],
            ['Customer benefit', s.benefit],
            ['Relevant industries', s.industries]
          ].map(([heading, description]) => (
            <div key={heading} className="card">
              <h2 className="font-bold text-navy">{heading}</h2>
              <p className="mt-2 text-sm leading-7 text-slate">
                {description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:mt-14 sm:gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-dark sm:text-sm">
              Understanding the service
            </p>
            <h2 className="mt-2 text-2xl font-bold leading-tight text-navy sm:text-3xl">
              How Nexora Can Help
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate sm:text-base sm:leading-8">
              {s.overview}
            </p>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-navy sm:text-2xl">
              Discuss Your Requirements
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate sm:text-base">
              Every organisation has different needs. Tell us about your
              requirements so we can discuss an appropriate solution.
            </p>
            <Link
              to={`/contact?service=${encodeURIComponent(s.title)}`}
              className="btn-p mt-6 w-full sm:w-auto"
            >
              Enquire about this service
            </Link>
          </div>
        </div>

        <div className="mt-10 sm:mt-14">
          <h2 className="text-2xl font-bold leading-tight text-navy sm:text-3xl">
            What This Service Covers
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate sm:text-base">
            Explore the areas of support we can discuss and scope around your
            organisation's needs.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {s.offerings.map((item, index) => (
              <div key={index} className="card flex items-start gap-3">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mist text-sm font-bold text-sky-dark">
                  ✓
                </span>
                <p className="text-sm leading-7 text-slate">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 sm:mt-14">
          <h2 className="text-2xl font-bold leading-tight text-navy sm:text-3xl">
            Expected Deliverables
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate sm:text-base">
            The exact outputs depend on the agreed scope of work.
          </p>

          <div className="card mt-5 sm:mt-6">
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {s.deliverables.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="font-bold text-sky-dark">✓</span>
                  <span className="text-sm leading-7 text-slate">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 sm:mt-14">
          <h2 className="text-2xl font-bold leading-tight text-navy sm:text-3xl">
            Our Approach
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate sm:text-base">
            We follow a practical process that begins with understanding your
            needs and ends with an agreed solution and clear next steps.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {s.approach.map((step, index) => (
              <div key={index} className="card">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-bold text-white">
                  {index + 1}
                </span>
                <p className="mt-4 text-sm leading-7 text-slate">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 sm:mt-14">
          <h2 className="text-2xl font-bold leading-tight text-navy sm:text-3xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
            {s.faqs.map((faq, index) => (
              <details key={index} className="card group">
                <summary className="min-h-11 cursor-pointer list-none font-bold text-navy">
                  <span className="flex items-center justify-between gap-4">
                    <span className="text-sm leading-6 sm:text-base">
                      {faq.question}
                    </span>
                    <span className="shrink-0 text-xl text-sky-dark transition-transform group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate sm:text-base">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>

        <div className="card mt-10 text-center sm:mt-14">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-dark sm:text-sm">
            Take the next step
          </p>
          <h2 className="mt-2 text-2xl font-bold leading-tight text-navy sm:text-3xl">
            Let's Discuss Your Business Needs
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate sm:text-base">
            Contact Nexora Smart Services Ltd to discuss this service and
            explore a practical solution for your organisation.
          </p>
          <Link
            to={`/contact?service=${encodeURIComponent(s.title)}`}
            className="btn-p mt-6 w-full sm:w-auto"
          >
            Get in Touch
          </Link>
          <div className="mt-4">
            <Link
              to="/services"
              className="text-sm font-semibold text-sky-dark hover:underline"
            >
              Explore all services
            </Link>
          </div>
        </div>
      </Section>

      <CTA />
    </>
  )
}

export function ProductDetail(){
  const {slug}=useParams()
  const product=products.find(p=>p.slug===slug)

  if(!product){
    return <Section>
      <Heading k="Software" t="Product not found" d="The requested software product could not be found."/>
      <Link to="/software-solutions" className="btn-p">View Our Software</Link>
    </Section>
  }

  return <>
    <Seo
      path={`/software-solutions/${product.slug}`}
      title={`${product.name} | Nexora Smart Services`}
      desc={product.desc}
    />
    <PageHero
      t={product.name}
      d={product.desc}
    />
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-dark">{product.cat}</p>
          <h2 className="mt-3 text-3xl font-bold text-navy">A Practical Solution for Your Business</h2>
          <p className="mt-4 leading-relaxed text-slate">{product.desc}</p>
          <p className="mt-5 text-sm text-slate"><strong>Designed for:</strong> {product.target}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to={`/contact?service=${encodeURIComponent('Demo: '+product.name)}`} className="btn-p">
              Request a Demo
            </Link>
            <Link to="/software-solutions" className="btn-s">
              All Software Solutions
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border border-sky/10 bg-mist p-3 shadow-lg">
          <img
  src={product.image}
  alt={`${product.name} application dashboard`}
  decoding="async"
  className="w-full rounded-xl bg-white object-contain"
/>
        </div>
      </div>
    </Section>

    <Section alt>
      <Heading
        k="Product Capabilities"
        t={`What ${product.name} Offers`}
        d="Explore the capabilities available in this software solution."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {product.features.map(feature=><div key={feature} className="card flex items-start gap-3">
          <span className="rounded-full bg-sky/10 p-2">
            <Check className="h-5 w-5 text-sky"/>
          </span>
          <span className="font-semibold text-navy">{feature}</span>
        </div>)}
      </div>
    </Section>

    <Section>
      <div className="mx-auto max-w-3xl text-center">
        <Heading
          k="Take the Next Step"
          t={`See How ${product.name} Can Support Your Operations`}
          d="Contact Nexora Smart Services to discuss your requirements and request a demonstration of the application."
        />
        <Link to={`/contact?service=${encodeURIComponent('Demo: '+product.name)}`} className="btn-p">
          Request a Demo
        </Link>
      </div>
    </Section>
  </>
}
export const Software=()=><><Seo path="/software-solutions" title="Software Solutions" desc="Discover Nexora Stay hotel management software and Nexora POS business management software with sales and inventory management features for businesses in Cameroon."/>
<PageHero t="Our Software Solutions" d="Explore Nexora Stay and Nexora POS, practical software applications designed to support hotel operations, sales, stock control and day-to-day business management."/>
<Section>
<Heading k="Nexora Software" t="Two Applications. Practical Business Solutions." d="Nexora develops software applications to help organisations manage day-to-day operations more efficiently. Explore each solution and request a demonstration to see its features."/>
<div className="grid gap-6 lg:grid-cols-2">{products.map(p=><ProductCard key={p.slug} p={p}/>)}</div>
</Section>
<CTA/></>
export const Industries=()=><><Seo path="/industries" title="Industries We Serve" desc="Nexora Smart Services Ltd provides software, IT, data management and business consultancy solutions for hotels, retailers, wholesalers, clinics, schools, NGOs, SMEs and organisations in Cameroon."/>
<PageHero t="Industries We Serve" d="Practical technology and business solutions for organisations across different sectors in Cameroon."/>
<Section>
<Heading k="Who We Support" t="Technology That Works for Your Industry" d="Every sector has unique operational challenges. Nexora combines software solutions, data management, IT expertise and professional consultancy to help organisations improve their processes, manage information and operate more efficiently."/>
<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
{industries.map(i=><IndustryCard key={i.title} i={i}/>)}
</div>
</Section>
<CTA/></>
export function IndustryDetail(){
  const {slug}=useParams()
  const industry=industryDetails.find(item=>item.slug===slug)

  if(!industry){
    return <Section>
      <Heading k="Industries" t="Industry page not found" d="The requested industry page could not be found."/>
      <Link to="/industries" className="btn-p">View All Industries</Link>
    </Section>
  }

  return <>
    <Seo
      path={`/industries/${industry.slug}`}
      title={`${industry.title} | Nexora Smart Services`}
      desc={industry.intro}
    />
    <PageHero t={industry.title} d={industry.intro}/>

    <Section>
      <Heading
        k="Industry Challenges"
        t="Understanding Your Operational Needs"
        d={`Common challenges organisations in ${industry.title.toLowerCase()} may encounter.`}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {industry.challenges.map(item=><article key={item} className="card">
          <p className="font-semibold text-navy">{item}</p>
        </article>)}
      </div>
    </Section>

    <Section alt>
      <Heading
        k="How Nexora Can Help"
        t="Practical Solutions for Your Organisation"
        d="We assess your requirements and recommend appropriate technology, data management and consultancy solutions."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {industry.solutions.map(item=><article key={item} className="card">
          <p className="font-semibold text-navy">{item}</p>
        </article>)}
      </div>
    </Section>

    <Section>
      <Heading
        k="Relevant Services"
        t="Services That Support Your Operations"
        d="Explore the areas where Nexora can provide professional support."
      />
      <div className="flex flex-wrap gap-3">
        {industry.services.map(service=><Link
          key={service}
          to="/services"
          className="rounded-full border border-sky/20 bg-mist px-4 py-2 text-sm font-semibold text-navy hover:border-sky"
        >
          {service}
        </Link>)}
      </div>
    </Section>

    {industry.products.length>0&&<Section alt>
      <Heading
        k="Nexora Software"
        t="Relevant Software Solutions"
        d="Explore the Nexora applications relevant to this industry."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {industry.products.map(product=><article key={product.path} className="card">
          <h3 className="text-xl font-bold text-navy">{product.name}</h3>
          <Link to={product.path} className="mt-4 inline-flex text-sm font-semibold text-sky-dark hover:underline">
            Explore {product.name}
          </Link>
        </article>)}
      </div>
    </Section>}

    <Section>
      <div className="mx-auto max-w-3xl text-center">
        <Heading
          k="Work With Nexora"
          t={`Let's Discuss Your ${industry.title} Requirements`}
          d="Tell us about your organisation and the challenges you want to address. Our team can discuss suitable solutions with you."
        />
        <Link
          to={`/contact?service=${encodeURIComponent('Consultation: '+industry.title)}`}
          className="btn-p"
        >
          Request a Consultation
        </Link>
        <div className="mt-4">
          <Link to="/industries" className="text-sm font-semibold text-sky-dark hover:underline">
            View All Industries
          </Link>
        </div>
      </div>
    </Section>
  </>
}
export function Portfolio(){
const [c,setC]=useState('All');
const list=projects.filter(p=>c==='All'||p.category===c);

return<>
<Seo path="/portfolio" title="Our Projects & Portfolio" desc="Explore selected projects delivered by Nexora Smart Services Ltd, including website development and digital solutions for businesses in Cameroon."/>
<PageHero t="Our Projects & Portfolio" d="Discover selected projects that demonstrate how Nexora applies technology and digital solutions to real business needs."/>

<Section>
<Heading k="Our Work" t="Practical Solutions. Real Projects." d="Explore selected projects delivered by Nexora Smart Services Ltd. Each project highlights its purpose, the services provided and the value of the solution."/>

<div className="mb-8 flex flex-wrap gap-2">
{['All',...projectCategories].map(k=>(
  <button
    key={k}
    type="button"
    onClick={()=>setC(k)}
    aria-pressed={c===k}
    className={`rounded-full px-4 py-2 text-sm font-semibold ${c===k?'bg-navy text-white':'bg-mist text-navy'}`}
  >
    {k}
  </button>
))}
</div>

{list.length?<div className="grid gap-5 md:grid-cols-2">
{list.map(p=><article key={p.title} className="card flex flex-col">
<div className="flex flex-wrap items-center justify-between gap-2">
<p className="text-xs font-semibold uppercase text-sky-dark">{p.category}</p>
<span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-navy">{p.status}</span>
</div>
<h2 className="mt-3 text-xl font-bold text-navy">{p.title}</h2>
<p className="mt-2 text-sm leading-6 text-slate">{p.desc}</p>

<div className="mt-5">
<h3 className="text-sm font-bold text-navy">Project Objective</h3>
<p className="mt-1 text-sm leading-6 text-slate">{p.objective}</p>
</div>

<div className="mt-5">
<h3 className="text-sm font-bold text-navy">Services Delivered</h3>
<ul className="mt-2 space-y-2">
{p.services.map(service=><li key={service} className="flex items-start gap-2 text-sm text-slate">
<span className="mt-1 text-sky-dark">✓</span>
<span>{service}</span>
</li>)}
</ul>
</div>

{p.url&&<div className="mt-auto pt-6">
<a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-sky-dark hover:underline">Visit live website <ExternalLink className="h-4 w-4"/></a>
</div>}
</article>)}
</div>:<p className="text-slate">No projects in this category yet.</p>}
</Section>
<CTA/>
</>}

export const Blog=()=>{
  const [activeCategory,setActiveCategory]=useState('All')
  const [expandedPosts,setExpandedPosts]=useState<string[]>([])

  const filteredPosts=activeCategory==='All'
    ?posts
    :posts.filter(p=>p.category===activeCategory)

  const togglePost=(title:string)=>{
    setExpandedPosts(current=>
      current.includes(title)
        ?current.filter(item=>item!==title)
        :[...current,title]
    )
  }

  return <>
    <Seo
      path="/blog"
      title="Insights"
      desc="Practical insights on technology, software solutions, data management, inventory management and digital transformation from Nexora Smart Services Ltd."
    />

    <PageHero
      t="Insights & Business Resources"
      d="Explore practical articles, technology insights and business guidance to help organisations improve operations, make better decisions and grow."
    />

    <Section>
      <Heading
        k="Knowledge & Insights"
        t="Ideas That Help Businesses Move Forward"
        d="Discover useful information on software solutions, inventory management, digital transformation and data management."
      />

      <div className="mb-8 flex flex-wrap gap-2">
        {blogCategories.map(category=>(
          <button
            key={category}
            type="button"
            onClick={()=>setActiveCategory(category)}
            aria-pressed={activeCategory===category}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              activeCategory===category
                ?'bg-navy text-white'
                :'bg-mist text-navy hover:bg-sky-100'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {filteredPosts.map(p=>{
          const isExpanded=expandedPosts.includes(p.title)

          return (
            <article key={p.title} className="card">
              <p className="text-xs font-semibold uppercase text-sky-dark">
                {p.category}
              </p>

              <h2 className="mt-2 text-2xl font-bold text-navy">
                {p.title}
              </h2>

              <p className="mt-3 text-sm font-medium leading-7 text-slate">
                {p.excerpt}
              </p>

              {isExpanded&&(
                <div className="mt-5 max-w-4xl space-y-4 leading-7 text-slate">
                  {p.content.map((paragraph,index)=>(
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={()=>togglePost(p.title)}
                aria-expanded={isExpanded}
                className="mt-5 inline-flex items-center font-semibold text-sky-dark hover:text-navy"
              >
                {isExpanded?'Show less':'Read full article'}
              </button>
            </article>
          )
        })}

        {filteredPosts.length===0&&(
          <p className="text-slate">No articles are available in this category yet.</p>
        )}
      </div>
    </Section>
  </>
}
const Legal=({path,t,body}:{path:string;t:string;body:string[]})=><>
  <Seo path={path} title={t} desc={`${t} for Nexora Smart Services Ltd.`}/>
  <PageHero
  t={t}
  d={path === "/privacy-policy"
    ? "Learn how Nexora Smart Services Ltd collects, uses and protects information shared through our website and communication channels."
    : "Please read these terms carefully to understand the conditions governing your use of the Nexora Smart Services Ltd website."}
/>
  <Section>
    <div className="max-w-3xl space-y-4 text-slate">
      {body.map(b=><p key={b}>{b}</p>)}
    </div>
  </Section>
</>

export const Privacy = () => (
  <Legal
    path="/privacy-policy"
    t="Privacy Policy"
    body={[
      "Nexora Smart Services Ltd respects the privacy of visitors to our website. This policy explains what personal information we collect, how we use it and how you can contact us about your information.",

      "Information We Collect: When you submit an enquiry through our website contact form, we may collect your full name, business or organisation name, email address, telephone number, selected service and message. If you contact us through WhatsApp or telephone, we may also receive the information you choose to share during that communication.",

      "How We Use Your Information: We use the information you provide to respond to enquiries, discuss requested services, arrange consultations or demonstrations, communicate with prospective and existing clients, and provide relevant business support.",

      "Email Delivery: Website contact form submissions are processed through EmailJS, a third-party email delivery service, to deliver enquiries to our official company email address. Information submitted through the form may therefore be processed by EmailJS in accordance with its own privacy and data-handling practices.",

      "Sharing of Information: We do not sell personal information. We do not share submitted enquiry information with unrelated third parties for their own marketing purposes. Information may be processed by service providers where necessary to operate our communication channels or respond to your enquiry.",

      "Data Retention: We retain enquiry information only for as long as reasonably necessary to respond to enquiries, maintain relevant business communications, fulfil legitimate business purposes or meet applicable legal obligations.",

      "Your Privacy Requests: You may contact us to ask about the personal information you have submitted, request corrections or request deletion where applicable. Some information may need to be retained where required by law or for legitimate business purposes.",

      "Contact Us: For privacy-related questions or requests, contact Nexora Smart Services Ltd at nexorasmartservices@gmail.com or use the contact details provided on our Contact page.",

      "Policy Updates: We may update this Privacy Policy when our website, services or information-handling practices change. Any revised version will be published on this page."
    ]}
  />
)
export const Terms = () => (
  <Legal
    path="/terms"
    t="Terms & Conditions"
    body={[
      "Welcome to the website of Nexora Smart Services Ltd. By accessing or using this website, you agree to these Terms & Conditions. If you do not agree, please discontinue use of the website.",

      "Website Use: You agree to use this website lawfully and responsibly. You must not attempt to disrupt its operation, gain unauthorised access to its systems or misuse its content, forms or communication channels.",

      "Website Information: The information on this website is provided for general information about Nexora Smart Services Ltd, its services and software solutions. We make reasonable efforts to keep the information accurate and current but do not guarantee that all information is complete or free from errors.",

      "Services and Agreements: Information about our services, products and solutions does not constitute a binding offer. Specific service scope, features, pricing, timelines, payment terms and delivery obligations will be agreed separately in writing between Nexora Smart Services Ltd and the relevant client.",

      "Software Products: Nexora Stay and Nexora POS are software solutions developed by Nexora Smart Services Ltd. Product descriptions and screenshots are provided to explain their general capabilities and interfaces. Actual features, configurations and availability may vary depending on the agreed implementation and client requirements.",

      "Intellectual Property: Unless otherwise stated, website content, branding, logos, graphics, written materials and original software information are owned by or used with permission by Nexora Smart Services Ltd. They may not be copied, reproduced, modified or commercially distributed without prior written permission.",

      "Third-Party Services and Links: This website may provide links to third-party websites or use external communication services such as WhatsApp and email delivery providers. Nexora Smart Services Ltd is not responsible for the content, availability or privacy practices of external services.",

      "Limitation of Liability: To the extent permitted by applicable law, Nexora Smart Services Ltd shall not be liable for losses arising solely from reliance on general website information, temporary website interruptions or the use of third-party websites and services.",

      "Changes to These Terms: We may update these Terms & Conditions when necessary. Updated versions will be published on this page, and continued use of the website after publication constitutes acceptance of the revised terms.",

      "Contact: For questions about these Terms & Conditions, contact Nexora Smart Services Ltd through the Contact page or email nexorasmartservices@gmail.com."
    ]}
  />
)
export {Mock}
