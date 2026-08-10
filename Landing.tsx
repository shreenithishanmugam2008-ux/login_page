import type React from 'react'
import { useNavigate } from 'react-router'
import { useCountUp } from '../hooks/useCountUp'

function StatCard({ target, suffix, label, delay }: { target: number; suffix: string; label: string; delay: number }) {
  const value = useCountUp(target, 1200, delay)
  return (
    <div
      className="badge-pop card-hover"
      style={{
        animationDelay: `${delay / 1000}s`,
        backgroundColor: '#151B23',
        border: '1px solid #21262D',
        borderRadius: 12,
        padding: '14px 8px',
        textAlign: 'center',
      } as React.CSSProperties}
    >
      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, color: '#E6EDF3', marginBottom: 2 }}>
        {value.toLocaleString()}{suffix}
      </div>
      <div style={{ fontSize: 11, color: '#8B949E', lineHeight: 1.3 }}>{label}</div>
    </div>
  )
}

const statsConfig = [
  { target: 2847, suffix: '', label: 'Active builders' },
  { target: 14, suffix: '', label: 'Days avg streak' },
  { target: 89, suffix: '%', label: 'Completion rate' },
]

const steps = [
  {
    num: '01',
    title: 'Pick a challenge',
    desc: 'Browse 60-day tracks in DSA, system design, or full-stack. Each day is one focused problem.',
  },
  {
    num: '02',
    title: 'Build and submit proof',
    desc: 'Solve it, push to GitHub, and link your commit. No hand-waving — actual code, actual repo.',
  },
  {
    num: '03',
    title: 'Maintain your streak',
    desc: 'Show up 5 days a week and watch your streak grow. Miss a day and it resets to zero.',
  },
  {
    num: '04',
    title: 'Share your profile',
    desc: "Your public profile shows your streak, completion %, and every day's proof. Recruiter-ready.",
  },
]

const tracks = [
  { tag: 'DSA', name: 'Data structures & algorithms', days: 60, enrolled: 1203 },
  { tag: 'System design', name: 'Scalable systems from scratch', days: 45, enrolled: 876 },
  { tag: 'Full-stack', name: 'Ship real features every day', days: 30, enrolled: 564 },
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div
      className="page-transition"
      style={{ minHeight: '100vh', fontFamily: "'Inter', system-ui, sans-serif", position: 'relative', zIndex: 1 }}
    >
      {/* Nav */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px',
          borderBottom: '1px solid #21262D',
          position: 'sticky',
          top: 0,
          backgroundColor: 'rgba(13, 17, 23, 0.92)',
          backdropFilter: 'blur(8px)',
          zIndex: 50,
        }}
      >
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 18, color: '#E6EDF3' }}>
          AB<span style={{ color: '#39FF88' }}>Talks</span>
        </span>
        <button
          onClick={() => navigate('/dashboard')}
          style={{
            backgroundColor: '#39FF88',
            color: '#0D1117',
            fontWeight: 600,
            fontSize: 14,
            padding: '8px 16px',
            borderRadius: 8,
            border: 'none',
            cursor: 'pointer',
            fontFamily: "'Inter', system-ui, sans-serif",
          }}
        >
          Sign in
        </button>
      </nav>

      <div style={{ maxWidth: 390, margin: '0 auto', padding: '0 20px' }}>
        {/* Hero */}
        <section style={{ paddingTop: 56, paddingBottom: 48 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              backgroundColor: '#151B23',
              border: '1px solid #21262D',
              borderRadius: 20,
              padding: '4px 12px',
              marginBottom: 24,
            }}
          >
            <span className="streak-fire-wrapper" style={{ fontSize: 14 }}>🔥</span>
            <span style={{ fontSize: 13, color: '#FF6B35', fontWeight: 500 }}>
              347 people on a streak right now
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 36,
              fontWeight: 700,
              lineHeight: 1.15,
              color: '#E6EDF3',
              margin: '0 0 16px',
            }}
          >
            Build the habit of shipping code every day
          </h1>

          <p style={{ fontSize: 16, lineHeight: 1.6, color: '#8B949E', margin: '0 0 32px' }}>
            ABTalks keeps you accountable with daily coding challenges, GitHub proof,
            and a streak counter that doesn't forgive missed days.
          </p>

          <button
            onClick={() => navigate('/dashboard')}
            className="btn-press"
            style={{
              width: '100%',
              backgroundColor: '#39FF88',
              color: '#0D1117',
              fontWeight: 700,
              fontSize: 16,
              padding: '14px 0',
              borderRadius: 10,
              border: 'none',
              cursor: 'pointer',
              fontFamily: "'Space Grotesk', sans-serif",
              marginBottom: 12,
            }}
          >
            Start your streak →
          </button>
          <p style={{ fontSize: 13, color: '#8B949E', textAlign: 'center', margin: 0 }}>
            Free to start. No credit card required.
          </p>
        </section>

        {/* Stats row */}
        <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 48 }}>
          {statsConfig.map((s, i) => (
            <StatCard key={s.label} target={s.target} suffix={s.suffix} label={s.label} delay={i * 80} />
          ))}
        </section>

        {/* How it works */}
        <section style={{ marginBottom: 48 }}>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 22,
              fontWeight: 700,
              color: '#E6EDF3',
              margin: '0 0 20px',
            }}
          >
            How it works
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {steps.map((step) => (
              <div
                key={step.num}
                className="card-hover"
                style={{
                  backgroundColor: '#151B23',
                  border: '1px solid #21262D',
                  borderRadius: 12,
                  padding: '16px',
                  display: 'flex',
                  gap: 14,
                  alignItems: 'flex-start',
                }}
              >
                <span
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#39FF88',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                >
                  {step.num}
                </span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15, color: '#E6EDF3', marginBottom: 4 }}>
                    {step.title}
                  </div>
                  <div style={{ fontSize: 13, color: '#8B949E', lineHeight: 1.5 }}>{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tracks */}
        <section style={{ marginBottom: 48 }}>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 22,
              fontWeight: 700,
              color: '#E6EDF3',
              margin: '0 0 20px',
            }}
          >
            Available tracks
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {tracks.map((track) => (
              <div
                key={track.tag}
                className="card-hover"
                style={{
                  backgroundColor: '#151B23',
                  border: '1px solid #21262D',
                  borderRadius: 12,
                  padding: '16px',
                  cursor: 'pointer',
                }}
                onClick={() => navigate('/dashboard')}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: '#39FF88',
                      backgroundColor: 'rgba(57,255,136,0.1)',
                      padding: '2px 8px',
                      borderRadius: 4,
                    }}
                  >
                    {track.tag}
                  </span>
                  <span style={{ fontSize: 12, color: '#8B949E' }}>{track.days} days</span>
                </div>
                <div style={{ fontWeight: 600, fontSize: 15, color: '#E6EDF3', marginBottom: 4 }}>
                  {track.name}
                </div>
                <div style={{ fontSize: 12, color: '#8B949E' }}>{track.enrolled.toLocaleString()} enrolled</div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section
          style={{
            backgroundColor: '#151B23',
            border: '1px solid #21262D',
            borderRadius: 12,
            padding: '28px 20px',
            textAlign: 'center',
            marginBottom: 48,
          }}
        >
          <div className="streak-fire-wrapper" style={{ fontSize: 28, marginBottom: 12 }}>🔥</div>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 20,
              fontWeight: 700,
              color: '#E6EDF3',
              margin: '0 0 8px',
            }}
          >
            Your future employer will see your streak
          </h2>
          <p style={{ fontSize: 14, color: '#8B949E', margin: '0 0 20px', lineHeight: 1.5 }}>
            Every submission links to your GitHub commit. Every day you show up, it's on your profile.
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-press"
            style={{
              width: '100%',
              backgroundColor: '#39FF88',
              color: '#0D1117',
              fontWeight: 700,
              fontSize: 15,
              padding: '13px 0',
              borderRadius: 10,
              border: 'none',
              cursor: 'pointer',
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            Begin today →
          </button>
        </section>
      </div>

      {/* Footer */}
      <div
        style={{
          borderTop: '1px solid #21262D',
          padding: '20px',
          textAlign: 'center',
          color: '#8B949E',
          fontSize: 13,
        }}
      >
        © 2026 ABTalks. Built for builders.
      </div>
    </div>
  )
}
