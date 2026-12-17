import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useGsapReveal } from '../../hooks/useGsapReveal'
import type { ContactCtaContent } from '../../types/home'
import { ContactInquiryFormCard } from '../contact/ContactInquiryFormCard'
import konsepImplementasiPdf from '../../assets/compro_morrus.pdf'

interface ContactCtaSectionProps {
  content: ContactCtaContent
  primaryCtaHref?: string
}

function isExternalHref(href: string) {
  return href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:') || href.startsWith('tel:')
}

function PdfModal({ isOpen, onClose, pdfUrl }: { isOpen: boolean; onClose: () => void; pdfUrl: string }) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(isOpen))
    return () => cancelAnimationFrame(frame)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (e: MouseEvent) => {
      if (overlayRef.current && e.target === overlayRef.current) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [isOpen, onClose])

  const handlePreview = () => {
    window.open(pdfUrl, '_blank', 'noopener,noreferrer')
    onClose()
  }

  const handleDownload = () => {
    const anchor = document.createElement('a')
    anchor.href = pdfUrl
    anchor.download = 'Compro_Morrus.pdf'
    document.body.appendChild(anchor)
    anchor.click()
    document.body.removeChild(anchor)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div
      ref={overlayRef}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity duration-300 ease-out ${mounted ? 'opacity-100' : 'opacity-0'}`}
    >
      <div
        className={`mx-4 w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl transition-all duration-300 ease-out ${mounted ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-4 opacity-0'}`}
      >
        <h3 className="text-center text-lg font-bold text-[#0b1f57]">PDF Company Profile</h3>
        <p className="mt-2 text-center text-sm text-slate-500">Pilih tindakan yang ingin Anda lakukan</p>
        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={handlePreview}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0b1f57] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#123a93]"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            </svg>
            Preview
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0b1f57]/20 bg-white px-6 py-3 text-sm font-semibold text-[#0b1f57] transition hover:bg-slate-50"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Download
          </button>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-4 inline-flex w-full items-center justify-center rounded-full px-6 py-2.5 text-sm text-slate-400 transition hover:text-slate-600"
        >
          Tutup
        </button>
      </div>
    </div>
  )
}

export function ContactCtaSection({ content, primaryCtaHref }: ContactCtaSectionProps) {
  const sectionRef = useGsapReveal<HTMLElement>()
  const resolvedPrimaryCtaHref = primaryCtaHref ?? content.primaryCtaHref
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false)

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#edf3ff_0%,#f5f9ff_100%)] pb-18 pt-8 md:pb-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(246,196,69,0.08),transparent_18%),radial-gradient(circle_at_84%_76%,rgba(24,74,168,0.07),transparent_18%)]" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-[#0b1f57] via-[#0f2f78] to-[#123a93] px-5 py-8 text-white shadow-[0_30px_90px_-40px_rgba(11,31,87,0.65)] sm:px-7 sm:py-9 md:rounded-[2.25rem] md:px-10 md:py-10">
          <div className="pointer-events-none absolute -left-12 top-0 h-40 w-40 rounded-full bg-[#f6c445]/20 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />

          <div className="relative grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-12">
            <div className="min-w-0 text-center lg:text-left">
              <p className="text-xs font-bold uppercase tracking-[0.34em] text-[#f6c445]">
                {content.eyebrow}
              </p>
              <h2
                className="mx-auto mt-4 max-w-3xl text-2xl font-bold leading-snug sm:text-3xl lg:mx-0"
                style={{ fontFamily: "'Sora', sans-serif" }}
              >
                {content.title}
              </h2>
              <p className="mt-4 mx-auto max-w-2xl text-sm leading-7 text-slate-300 md:text-base lg:mx-0">
                {content.description}
              </p>

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                {isExternalHref(resolvedPrimaryCtaHref) ? (
                  <a
                    href={resolvedPrimaryCtaHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-full bg-[#f6c445] px-6 py-3.5 text-sm font-semibold text-[#0b1f57] transition hover:bg-[#ffd15c] sm:w-auto"
                  >
                    {content.primaryCtaLabel}
                  </a>
                ) : (
                  <Link
                    to={resolvedPrimaryCtaHref}
                    className="inline-flex w-full items-center justify-center rounded-full bg-[#f6c445] px-6 py-3.5 text-sm font-semibold text-[#0b1f57] transition hover:bg-[#ffd15c] sm:w-auto"
                  >
                    {content.primaryCtaLabel}
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => setIsPdfModalOpen(true)}
                  className="inline-flex w-full cursor-pointer items-center justify-center rounded-full border border-white/18 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/16 sm:w-auto"
                >
                  Download PDF
                </button>
              </div>
            </div>

            <ContactInquiryFormCard
              title="Konsultasikan Kebutuhan Anda"
              description="Isi kebutuhan singkat Anda di sini, lalu tim kami akan menindaklanjuti dengan rekomendasi yang sesuai."
              className="min-w-0"
            />
          </div>
        </div>
      </div>

      <PdfModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        pdfUrl={konsepImplementasiPdf}
      />
    </section>
  )
}
