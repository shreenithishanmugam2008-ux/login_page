import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useCountUp } from '../hooks/useCountUp'

const recentDays = [
  { id: 23, title: 'Merge k sorted lists', tag: 'DSA', done: true, date: 'Aug 7', xp: 80 },
  { id: 22, title: 'LRU cache implementation', tag: 'DSA', done: true, date: 'Aug 6', xp: 90 },
  { id: 21, title: 'Design rate limiter', tag: 'System design', done: true, date: 'Aug 5', xp: 100 },
  { id: 20, title: 'Binary search variants', tag: 'DSA', done: false, date: 'Aug 4', xp: 0 },
  { id: 19, title: 'Consistent hashing', tag: 'System design', done: true, date: 'Aug 3', xp: 85 },
]

const weekDots = [
  { day: 'M', done: true },
  { day: 'T', done: true },
  { day: 'W', done: true },
  { day: 'T', done: false },
  { day: 'F', done: true },
  { day: 'S', done: false },
  { day: 'S', done: false },
]

const leaderboard = [
  { rank: 1, name: 'Priya Mehta', streak: 41, avatar: 'PM' },
  { rank: 2, name: 'Jordan Kim', streak: 38, avatar: 'JK' },
  { rank: 3, name: 'Alex Osei', streak: 35, avatar: 'AO' },
  { rank: 4, name: 'You', streak: 23, avatar: 'ME', isMe: true },
  { rank: 5, name: 'Sam Rivera', streak: 21, avatar: 'SR' },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<'activity' | 'leaderboard'>('activity')

  const streakCount = useCountUp(23, 500, 200)
  const xpCount = useCountUp(1840, 1100, 300)
  const daysSubmitted = useCountUp(21, 800, 250)
  const rankCount = useCountUp(4, 600, 150)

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
        <button
          onClick={() => navigate('/')}
          style={{
            background: 'none',
            border: 'none',
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: 18,
            color: '#E6EDF3',
            cursor: 'pointer',
            padding: 0,
          }}
        >
          AB<span style={{ color: '#39FF88' }}>Talks</span>
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, color: '#8B949E' }}>Alex Osei</span>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              backgroundColor: '#1C2333',
              border: '2px solid #39FF88',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 12,
              fontWeight: 600,
              color: '#39FF88',
            }}
          >
            AO
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: 390, margin: '0 auto', padding: '0 20px' }}>
        {/* Header */}
        <div style={{ paddingTop: 24, marginBottom: 20 }}>
          <p style={{ fontSize: 13, color: '#8B949E', margin: '0 0 2px' }}>Good evening, Alex</p>
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 24,
              fontWeight: 700,
              color: '#E6EDF3',
              margin: 0,
            }}
          >
            Day 23 of 60
          </h1>
        </div>

        {/* Streak + progress card */}
        <div
          className="card-stagger"
          style={{
            '--i': 0,
            backgroundColor: '#151B23',
            border: '1px solid #21262D',
            borderRadius: 12,
            padding: '20px',
            marginBottom: 12,
            position: 'relative',
            overflow: 'hidden',
          } as React.CSSProperties}
        >
          <div className="shimmer-sweep" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  marginBottom: 4,
                }}
              >
                <span className="streak-fire-wrapper" style={{ fontSize: 22 }}>🔥</span>
                <span
                  className="badge-pop"
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 32,
                    fontWeight: 700,
                    color: '#FF6B35',
                    lineHeight: 1,
                    display: 'inline-block',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {streakCount}
                </span>
              </div>
              <div style={{ fontSize: 13, color: '#8B949E' }}>Day streak</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 28,
                  fontWeight: 700,
                  color: '#39FF88',
                  lineHeight: 1,
                  marginBottom: 4,
                }}
              >
                78%
              </div>
              <div style={{ fontSize: 13, color: '#8B949E' }}>Track complete</div>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ marginBottom: 12 }}>
            <div
              style={{
                height: 6,
                backgroundColor: '#1C2333',
                borderRadius: 3,
                overflow: 'visible',
              }}
            >
              <div
                className="bar-wobble bar-grow"
                style={{
                  height: '100%',
                  backgroundColor: '#39FF88',
                  borderRadius: 3,
                  '--target-width': '78%',
                } as React.CSSProperties}
              />
            </div>
          </div>

          {/* Week dots */}
          <div style={{ display: 'flex', gap: 6 }}>
            {weekDots.map((d, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, flex: 1 }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 6,
                    backgroundColor: d.done ? 'rgba(57,255,136,0.15)' : '#1C2333',
                    border: d.done ? '1px solid rgba(57,255,136,0.3)' : '1px solid #21262D',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 14,
                  }}
                >
                  {d.done ? <span className="check-bounce" style={{ animationDelay: `${i * 0.05}s` }}>✓</span> : ''}
                </div>
                <span style={{ fontSize: 10, color: '#8B949E' }}>{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stat mini-cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 20 }}>
          {[
            { label: 'Best streak', value: '29 🔥', color: '#FF6B35' },
            { label: 'XP earned', value: xpCount.toLocaleString(), color: '#E6EDF3' },
            { label: 'Days submitted', value: `${daysSubmitted} / 23`, color: '#E6EDF3' },
            { label: 'Rank in cohort', value: `#${rankCount}`, color: '#E6EDF3' },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="card-hover card-stagger"
              style={{
                backgroundColor: '#151B23',
                border: '1px solid #21262D',
                borderRadius: 12,
                padding: '14px',
                '--i': i + 1,
              } as React.CSSProperties}
            >
              <div style={{ fontSize: 12, color: '#8B949E', marginBottom: 6 }}>{stat.label}</div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, fontWeight: 700, color: stat.color }}>
                {stat.value.includes('🔥')
                  ? <>{stat.value.replace('🔥', '')} <span className="streak-fire-wrapper" style={{ fontSize: 22 }}>🔥</span></>
                  : stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Tonight's focus */}
        <div
          className="card-hover"
          style={{
            backgroundColor: '#151B23',
            borderRadius: 12,
            padding: '18px 16px',
            marginBottom: 20,
            borderLeft: '3px solid #FF6B35',
            border: '1px solid #21262D',
            borderLeftColor: '#FF6B35',
            borderLeftWidth: 3,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              marginBottom: 10,
            }}
          >
            <span style={{ fontSize: 14 }}>⚡</span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: '#FF6B35',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Tonight's focus
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontSize: 11,
                color: '#8B949E',
                backgroundColor: '#1C2333',
                padding: '2px 7px',
                borderRadius: 4,
              }}
            >
              ~20 min
            </span>
          </div>
          <h3
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 17,
              fontWeight: 600,
              color: '#E6EDF3',
              margin: '0 0 6px',
            }}
          >
            Day 24 — Sliding window maximum
          </h3>
          <p style={{ fontSize: 13, color: '#8B949E', margin: '0 0 14px', lineHeight: 1.5 }}>
            Use a deque to maintain a sliding window. One pass, O(n) time. You've solved two similar
            problems this week — this one's in reach.
          </p>
          <button
            onClick={() => navigate('/day/24')}
            className="btn-press"
            style={{
              width: '100%',
              backgroundColor: '#39FF88',
              color: '#0D1117',
              fontWeight: 700,
              fontSize: 14,
              padding: '11px 0',
              borderRadius: 8,
              border: 'none',
              cursor: 'pointer',
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            Start day 24 →
          </button>
        </div>

        {/* Tabs: activity / leaderboard */}
        <div
          style={{
            display: 'flex',
            gap: 0,
            backgroundColor: '#151B23',
            borderRadius: 10,
            border: '1px solid #21262D',
            padding: 3,
            marginBottom: 14,
          }}
        >
          {(['activity', 'leaderboard'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                flex: 1,
                padding: '8px 0',
                borderRadius: 8,
                border: 'none',
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: 600,
                backgroundColor: tab === t ? '#1C2333' : 'transparent',
                color: tab === t ? '#E6EDF3' : '#8B949E',
                fontFamily: "'Inter', system-ui, sans-serif",
                transition: 'all 0.15s',
                textTransform: 'capitalize',
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Activity list */}
        {tab === 'activity' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 32 }}>
            {recentDays.map((d) => (
              <div
                key={d.id}
                className="card-hover"
                onClick={() => navigate(`/day/${d.id}`)}
                style={{
                  backgroundColor: '#151B23',
                  border: '1px solid #21262D',
                  borderRadius: 12,
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    backgroundColor: d.done ? 'rgba(57,255,136,0.1)' : 'rgba(139,148,158,0.1)',
                    border: `1px solid ${d.done ? 'rgba(57,255,136,0.25)' : '#21262D'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 16,
                    flexShrink: 0,
                  }}
                >
                  {d.done ? '✓' : '✗'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: '#E6EDF3', marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    Day {d.id} — {d.title}
                  </div>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <span
                      style={{
                        fontSize: 10,
                        color: '#39FF88',
                        backgroundColor: 'rgba(57,255,136,0.08)',
                        padding: '1px 6px',
                        borderRadius: 3,
                        fontWeight: 500,
                      }}
                    >
                      {d.tag}
                    </span>
                    <span style={{ fontSize: 11, color: '#8B949E' }}>{d.date}</span>
                  </div>
                </div>
                {d.done && (
                  <span style={{ fontSize: 12, color: '#39FF88', fontWeight: 600, flexShrink: 0 }}>
                    +{d.xp} xp
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Leaderboard */}
        {tab === 'leaderboard' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 32 }}>
            {leaderboard.map((person) => (
              <div
                key={person.rank}
                style={{
                  backgroundColor: person.isMe ? 'rgba(57,255,136,0.05)' : '#151B23',
                  border: `1px solid ${person.isMe ? 'rgba(57,255,136,0.2)' : '#21262D'}`,
                  borderRadius: 12,
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 14,
                    fontWeight: 700,
                    color: person.rank <= 3 ? '#FF6B35' : '#8B949E',
                    width: 20,
                    flexShrink: 0,
                  }}
                >
                  {person.rank}
                </span>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    backgroundColor: '#1C2333',
                    border: `2px solid ${person.isMe ? '#39FF88' : '#21262D'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 11,
                    fontWeight: 600,
                    color: person.isMe ? '#39FF88' : '#8B949E',
                    flexShrink: 0,
                  }}
                >
                  {person.avatar}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: person.isMe ? '#39FF88' : '#E6EDF3' }}>
                    {person.name}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                  <span className="streak-fire-wrapper" style={{ fontSize: 14 }}>🔥</span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700, color: '#FF6B35' }}>
                    {person.streak}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
