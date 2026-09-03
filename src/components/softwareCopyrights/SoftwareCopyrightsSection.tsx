import { useGsapStagger } from '@/hooks/useGsapReveal'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { Copyright } from 'lucide-react'
import { profile } from '@/data/profile'

export function SoftwareCopyrightsSection() {
  const listRef = useGsapStagger(0.12)

  return (
    <section id="software-copyrights" className="relative py-24 md:py-32 section-offscreen">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-accent-green)]/20 to-transparent" />

      <div className="section-container">
        <SectionTitle
          title="软件著作权"
          subtitle="参与开发的软件平台与系统"
        />

        <div ref={listRef} className="grid gap-5 md:grid-cols-2">
          {profile.softwareCopyrights.map((item) => (
            <div
              key={item.name}
              className="glass-panel group relative overflow-hidden p-6 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_8px_32px_rgba(0,229,255,0.1)]"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[var(--color-accent-green)] to-[var(--color-accent-cyan)]" />

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 rounded-xl bg-[var(--color-accent-green)]/10 text-[var(--color-accent-green)] transition-transform duration-300 group-hover:scale-110">
                  <Copyright className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-base font-semibold text-[var(--color-text-primary)] leading-relaxed font-[family-name:var(--font-display)] group-hover:text-[var(--color-accent-cyan)] transition-colors duration-300">
                    {item.name}
                  </h4>
                  <span className="inline-block mt-2 text-xs font-medium px-2 py-0.5 rounded bg-[var(--color-accent-cyan)]/10 text-[var(--color-accent-cyan)]">
                    {item.role}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm text-[var(--color-text-muted)] leading-relaxed transition-colors duration-300 group-hover:text-[var(--color-text-secondary)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
