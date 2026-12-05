
import {useState,type FormEvent} from 'react'
import emailjs from '@emailjs/browser'
import {useSearchParams} from 'react-router-dom'
import {Phone,MessageCircle,Mail,MapPin} from 'lucide-react'
import {Seo,PageHero,Section} from '../components/ui'
import {PHONES,services,waLink} from '../data/content'

const F = ['name','org','email','phone','service','message'] as const

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

type V = Record<typeof F[number],string>

function ContactField({
  k,
  l,
  t = 'text',
  value,
  error,
  onChange,
  className,
  placeholder,
  autoComplete,
  required = false,
}: {
  k: keyof V
  l: string
  t?: string
  value: string
  error?: string
  onChange: (e: {target: {value: string}}) => void
  className: string
  placeholder?: string
  autoComplete?: string
  required?: boolean
}) {
  return (
    <div>
      <label htmlFor={k} className="text-sm font-semibold text-navy">
        {l}{required && <span className="text-red-600"> *</span>}
      </label>
      <input
        id={k}
        name={k}
        type={t}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${k}-error` : undefined}
        className={className}
      />
      {error && (
        <p id={`${k}-error`} role="alert" className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [sp] = useSearchParams()

  const [v,setV] = useState<V>({
    name:'',
    org:'',
    email:'',
    phone:'',
    service:sp.get('service') || '',
    message:'',
  })

  const [err,setErr] = useState<Partial<V>>({})
  const [status,setStatus] = useState<'idle'|'ok'|'fail'>('idle')
  const [isSending,setIsSending] = useState(false)

  const set = (k:keyof V) => (e:{target:{value:string}}) => {
    const value = e.target.value

    setV(current => ({...current,[k]:value}))
    setErr(current => ({...current,[k]:undefined}))
    setStatus('idle')
  }

  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (isSending) return

    const x:Partial<V> = {}
    const email = v.email.trim()
    const phoneDigits = v.phone.replace(/\D/g,'')

    if (v.name.trim().length < 2) {
      x.name = 'Please enter your full name.'
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      x.email = 'Please enter a valid email address.'
    }

    if (
      !/^\+?[0-9\s().-]+$/.test(v.phone.trim()) ||
      phoneDigits.length < 8 ||
      phoneDigits.length > 15
    ) {
      x.phone = 'Please enter a valid telephone number.'
    }

    if (!v.service) {
      x.service = 'Please choose a service.'
    }

    if (v.message.trim().length < 10) {
      x.message = 'Please write at least 10 characters.'
    }

    setErr(x)

    if (Object.keys(x).length > 0) {
      setStatus('idle')

      const firstInvalidField = Object.keys(x)[0]
      document.getElementById(firstInvalidField)?.focus()

      return
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.error('EmailJS environment variables are not fully configured.')
      setStatus('fail')
      return
    }

    setIsSending(true)
    setStatus('idle')

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name:v.name.trim(),
          org:v.org.trim() || 'Not provided',
          email,
          phone:v.phone.trim(),
          service:v.service,
          message:v.message.trim(),
        },
        EMAILJS_PUBLIC_KEY
      )

      setStatus('ok')
    } catch (error) {
      console.error('EmailJS error:',error)
      setStatus('fail')
    } finally {
      setIsSending(false)
    }
  }

  const inp = 'mt-1 w-full rounded-lg border border-navy/20 bg-white px-3 py-2.5 text-sm focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/30'

  const serviceOptions = [
    ...services.map(s => s.title),
    'Consultation',
    'Demo: Nexora Stay',
    'Demo: Nexora POS',
  ]

  const options = v.service && !serviceOptions.includes(v.service)
    ? [v.service,...serviceOptions]
    : serviceOptions

  return (
    <>
      <Seo
        path="/contact"
        title="Contact Us"
        desc="Contact Nexora Smart Services Ltd in Buea or Yaoundé by phone, WhatsApp or enquiry form."
      />

      <PageHero
        t="Contact Us"
        d="Tell us about your business and we will get back to you."
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-5">

          <div className="space-y-5 lg:col-span-2">
            <div>
              <h2 className="text-xl font-bold text-navy">
                Let's discuss your needs
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate">
                Reach out to Nexora Smart Services Ltd for information about
                our services, software demonstrations or business consultations.
              </p>
            </div>

            <div className="rounded-2xl border border-navy/10 bg-white p-5 shadow-sm space-y-4">
              <h3 className="font-bold text-navy">
                Company Information
              </h3>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-sky" />
                <p className="text-sm leading-6 text-slate">
                  **Headquarters:** Buea, South-West Region, Cameroon.
                  <br />
                  **Active branch:** Yaoundé, Cameroon.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-sky" />
                <a
                  href="mailto:nexorasmartservices@gmail.com"
                  className="break-all text-sm text-sky-dark hover:underline"
                >
                  nexorasmartservices@gmail.com
                </a>
              </div>

              <div className="space-y-2">
                {PHONES.map(p => (
                  <a
                    key={p}
                    href={`tel:${p.replace(/\s/g,'')}`}
                    className="btn-s flex w-full items-center justify-center gap-2"
                  >
                    <Phone className="h-4 w-4" />
                    {p}
                  </a>
                ))}
              </div>

              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-p flex w-full items-center justify-center gap-2"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          <form
            onSubmit={submit}
            noValidate
            className="space-y-5 rounded-2xl border border-navy/10 bg-white p-5 shadow-sm sm:p-7 lg:col-span-3"
          >
            <div>
              <h2 className="text-xl font-bold text-navy">
                Send an Enquiry
              </h2>
              <p className="mt-1 text-sm text-slate">
                Fields marked with * are required.
              </p>
            </div>

            <ContactField
              k="name"
              l="Full Name"
              value={v.name}
              error={err.name}
              onChange={set('name')}
              placeholder="Enter your full name"
              autoComplete="name"
              className={inp}
              required
            />

            <ContactField
              k="org"
              l="Business or Organisation"
              value={v.org}
              error={err.org}
              onChange={set('org')}
              placeholder="Enter your business or organisation"
              autoComplete="organization"
              className={inp}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <ContactField
                k="email"
                l="Email Address"
                t="email"
                value={v.email}
                error={err.email}
                onChange={set('email')}
                placeholder="you@example.com"
                autoComplete="email"
                className={inp}
                required
              />

              <ContactField
                k="phone"
                l="Telephone"
                t="tel"
                value={v.phone}
                error={err.phone}
                onChange={set('phone')}
                placeholder="+237 6XX XXX XXX"
                autoComplete="tel"
                className={inp}
                required
              />
            </div>

            <div>
              <label htmlFor="service" className="text-sm font-semibold text-navy">
                Service Required <span className="text-red-600">*</span>
              </label>

              <select
                id="service"
                name="service"
                value={v.service}
                onChange={set('service')}
                required
                aria-invalid={!!err.service}
                aria-describedby={err.service ? 'service-error' : undefined}
                className={inp}
              >
                <option value="">Select a service</option>
                {options.map(o => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>

              {err.service && (
                <p id="service-error" role="alert" className="mt-1 text-sm text-red-600">
                  {err.service}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="text-sm font-semibold text-navy">
                Message <span className="text-red-600">*</span>
              </label>

              <textarea
                id="message"
                name="message"
                rows={6}
                value={v.message}
                onChange={set('message')}
                placeholder="Tell us what you need help with..."
                required
                aria-invalid={!!err.message}
                aria-describedby={err.message ? 'message-error' : undefined}
                className={inp}
              />

              {err.message && (
                <p id="message-error" role="alert" className="mt-1 text-sm text-red-600">
                  {err.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="btn-p w-full justify-center disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSending ? 'Sending enquiry...' : 'Send Enquiry'}
            </button>

            <div aria-live="polite" aria-atomic="true">
              {status === 'ok' && (
                <p role="status" className="rounded-lg bg-green-50 p-4 text-sm text-green-800">
                  Thank you! Your enquiry has been sent successfully.
                  Nexora Smart Services Ltd will get back to you shortly.
                </p>
              )}

              {status === 'fail' && (
                <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-800">
                  Sorry, we could not send your enquiry. Please check the
                  EmailJS configuration or contact us by phone or WhatsApp.
                </p>
              )}
            </div>
          </form>
        </div>
      </Section>
    </>
  )
}
