import { useState, useEffect } from 'react'
import type React from 'react'
import { useNavigate, useParams } from 'react-router'
import { useCountUp } from '../hooks/useCountUp'

const hints = [
  'Think about what data structure lets you add and remove from both ends efficiently.',
  'A deque (double-ended queue) is your friend here — push new elements to the back, pop stale ones from the front.',
  'At each step, before adding nums[i] to the deque, pop all elements smaller than nums[i] from the back. They can never be the max for any future window.',
]

const tagColor = '#39FF88'
const tagBg = 'rgba(57,255,136,0.1)'

export default function ChallengeDay() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dayNum = parseInt(id ?? '24', 10)

  const [tab, setTab] = useState<'problem' | 'solution' | 'discussion'>('problem')
  const [githubUrl, setGithubUrl] = useState('')
  const [linkedinUrl, setLinkedinUrl] = useState('')
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [hintIdx, setHintIdx] = useState(-1)
  const [showLevelUp, setShowLevelUp] = useState(false)

  const navStreak = useCountUp(submitted ? 24 : 23, 500, 100)

  const handleSubmit = () => {
    if (!githubUrl.trim()) return
    setSubmitted(true)
    setShowLevelUp(true)
  }

  useEffect(() => {
    if (!showLevelUp) return
    const timer = setTimeout(() => {
      setShowLevelUp(false)
    }, 1200)
    return () => clearTimeout(timer)
  }, [showLevelUp])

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
          gap: 12,
          padding: '14px 20px',
          borderBottom: '1px solid #21262D',
          position: 'sticky',
          top: 0,
          backgroundColor: 'rgba(13, 17, 23, 0.92)',
          backdropFilter: 'blur(8px)',
          zIndex: 50,
        }}
      >
        <button
          onClick={() => navigate('/dashboard')}
          style={{
            background: 'none',
            border: 'none',
            color: '#8B949E',
            cursor: 'pointer',
            padding: '4px 0',
            fontSize: 16,
            lineHeight: 1,
          }}
        >
          ←
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: '#8B949E' }}>Day {dayNum} of 60</div>
          <div
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 15,
              fontWeight: 600,
              color: '#E6EDF3',
            }}
          >
            Sliding window maximum
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="streak-fire-wrapper" style={{ fontSize: 13 }}>🔥</span>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 15, fontWeight: 700, color: '#FF6B35' }}>
            {navStreak}
          </span>
        </div>
      </nav>

      {showLevelUp && (
        <div
          style={{
            position: 'fixed',
            top: 76,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 100,
            pointerEvents: 'none',
          }}
        >
          <div
            className="level-up-popup"
            style={{
              backgroundColor: '#151B23',
              border: '2px solid #39FF88',
              boxShadow: '0 0 20px rgba(57, 255, 136, 0.4), inset 0 0 10px rgba(57, 255, 136, 0.2)',
              borderRadius: 8,
              padding: '10px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span style={{ fontSize: 16 }}>⚡</span>
            <span
              style={{
                fontFamily: "'Press Start 2P', cursive, monospace",
                fontSize: 13,
                color: '#39FF88',
                letterSpacing: '0.08em',
                textShadow: '0 0 8px rgba(57, 255, 136, 0.6)',
              }}
            >
              LEVEL UP
            </span>
            <span style={{ fontSize: 16 }}>🔥</span>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 390, margin: '0 auto', padding: '0 20px' }}>

        {/* Tonight's focus bar */}
        <div
          style={{
            margin: '16px 0',
            backgroundColor: '#151B23',
            borderLeft: '3px solid #FF6B35',
            borderRadius: 10,
            padding: '12px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            border: '1px solid #21262D',
            borderLeftColor: '#FF6B35',
            borderLeftWidth: 3,
          }}
        >
          <span style={{ fontSize: 16 }}>⚡</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: '#FF6B35', fontWeight: 600, marginBottom: 1 }}>Tonight's focus</div>
            <div style={{ fontSize: 12, color: '#8B949E' }}>One deque pass · O(n) time · ~20 min</div>
          </div>
          <div
            style={{
              backgroundColor: submitted ? 'rgba(57,255,136,0.12)' : '#1C2333',
              border: `1px solid ${submitted ? 'rgba(57,255,136,0.3)' : '#21262D'}`,
              borderRadius: 6,
              padding: '4px 10px',
              fontSize: 11,
              fontWeight: 600,
              color: submitted ? '#39FF88' : '#8B949E',
            }}
          >
            {submitted ? 'Done ✓' : 'Pending'}
          </div>
        </div>

        {/* Meta row */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
          {['DSA', 'Hard', 'LeetCode 239'].map((badge) => (
            <span
              key={badge}
              style={{
                fontSize: 11,
                fontWeight: 500,
                color: tagColor,
                backgroundColor: tagBg,
                padding: '3px 8px',
                borderRadius: 4,
              }}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Tabs */}
        <div
          style={{
            display: 'flex',
            gap: 0,
            backgroundColor: '#151B23',
            borderRadius: 10,
            border: '1px solid #21262D',
            padding: 3,
            marginBottom: 16,
          }}
        >
          {(['problem', 'solution', 'discussion'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                flex: 1,
                padding: '8px 0',
                borderRadius: 8,
                border: 'none',
                cursor: 'pointer',
                fontSize: 12,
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

        {/* Problem tab */}
        {tab === 'problem' && (
          <div>
            <div
              className="card-hover"
              style={{
                backgroundColor: '#151B23',
                border: '1px solid #21262D',
                borderRadius: 12,
                padding: '18px',
                marginBottom: 14,
              }}
            >
              <h2
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 17,
                  fontWeight: 600,
                  color: '#E6EDF3',
                  margin: '0 0 12px',
                }}
              >
                Problem statement
              </h2>
              <p style={{ fontSize: 14, color: '#8B949E', lineHeight: 1.65, margin: '0 0 14px' }}>
                Given an array <code style={{ color: '#39FF88', backgroundColor: '#1C2333', padding: '1px 5px', borderRadius: 3, fontSize: 13 }}>nums</code> and an integer <code style={{ color: '#39FF88', backgroundColor: '#1C2333', padding: '1px 5px', borderRadius: 3, fontSize: 13 }}>k</code>, return an array of the maximum values in each sliding window of size <code style={{ color: '#39FF88', backgroundColor: '#1C2333', padding: '1px 5px', borderRadius: 3, fontSize: 13 }}>k</code>.
              </p>
              <div
                style={{
                  backgroundColor: '#1C2333',
                  borderRadius: 8,
                  padding: '12px 14px',
                  fontFamily: 'monospace',
                  fontSize: 13,
                  color: '#8B949E',
                  lineHeight: 1.6,
                  marginBottom: 14,
                }}
              >
                <div style={{ color: '#8B949E', marginBottom: 4 }}>Input:</div>
                <div style={{ color: '#E6EDF3' }}>nums = [1,3,-1,-3,5,3,6,7], k = 3</div>
                <div style={{ color: '#8B949E', marginTop: 8, marginBottom: 4 }}>Output:</div>
                <div style={{ color: '#39FF88' }}>[3,3,5,5,6,7]</div>
              </div>
              <div style={{ display: 'flex', gap: 16 }}>
                <div>
                  <div style={{ fontSize: 11, color: '#8B949E', marginBottom: 2 }}>Time complexity</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#E6EDF3' }}>O(n)</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: '#8B949E', marginBottom: 2 }}>Space complexity</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#E6EDF3' }}>O(k)</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: '#8B949E', marginBottom: 2 }}>Difficulty</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#FF6B35' }}>Hard</div>
                </div>
              </div>
            </div>

            {/* Hints */}
            <div
              className="card-hover"
              style={{
                backgroundColor: '#151B23',
                border: '1px solid #21262D',
                borderRadius: 12,
                padding: '16px',
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: hintIdx >= 0 ? 12 : 0,
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 500, color: '#E6EDF3' }}>
                  Hints ({hintIdx + 1}/{hints.length})
                </span>
                {hintIdx < hints.length - 1 && (
                  <button
                    onClick={() => setHintIdx((h) => h + 1)}
                    style={{
                      backgroundColor: '#1C2333',
                      border: '1px solid #21262D',
                      borderRadius: 6,
                      padding: '5px 10px',
                      fontSize: 12,
                      color: '#8B949E',
                      cursor: 'pointer',
                      fontFamily: "'Inter', system-ui, sans-serif",
                    }}
                  >
                    Reveal hint
                  </button>
                )}
              </div>
              {hints.slice(0, hintIdx + 1).map((hint, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: 13,
                    color: '#8B949E',
                    lineHeight: 1.6,
                    marginBottom: i < hintIdx ? 10 : 0,
                    paddingLeft: 10,
                    borderLeft: '2px solid #21262D',
                  }}
                >
                  {hint}
                </div>
              ))}
              {hintIdx === -1 && (
                <div style={{ fontSize: 13, color: '#8B949E' }}>
                  Try the problem first. Hints are here if you get stuck.
                </div>
              )}
            </div>

            {/* Submission */}
            {!submitted ? (
              <div
                style={{
                  backgroundColor: '#151B23',
                  border: '1px solid #21262D',
                  borderRadius: 12,
                  padding: '18px',
                  marginBottom: 32,
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 16,
                    fontWeight: 600,
                    color: '#E6EDF3',
                    margin: '0 0 14px',
                  }}
                >
                  Submit proof
                </h3>
                <div style={{ marginBottom: 10 }}>
                  <label style={{ fontSize: 12, color: '#8B949E', display: 'block', marginBottom: 5 }}>
                    GitHub commit URL *
                  </label>
                  <input
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/you/repo/commit/abc123"
                    style={{
                      width: '100%',
                      backgroundColor: '#1C2333',
                      border: '1px solid #21262D',
                      borderRadius: 8,
                      padding: '10px 12px',
                      fontSize: 13,
                      color: '#E6EDF3',
                      fontFamily: "'Inter', system-ui, sans-serif",
                      outline: 'none',
                    }}
                  />
                </div>
                <div style={{ marginBottom: 10 }}>
                  <label style={{ fontSize: 12, color: '#8B949E', display: 'block', marginBottom: 5 }}>
                    LinkedIn post URL (optional)
                  </label>
                  <input
                    type="url"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/posts/..."
                    style={{
                      width: '100%',
                      backgroundColor: '#1C2333',
                      border: '1px solid #21262D',
                      borderRadius: 8,
                      padding: '10px 12px',
                      fontSize: 13,
                      color: '#E6EDF3',
                      fontFamily: "'Inter', system-ui, sans-serif",
                      outline: 'none',
                    }}
                  />
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 12, color: '#8B949E', display: 'block', marginBottom: 5 }}>
                    What was your biggest insight today?
                  </label>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="The deque removes candidates from the back that can never be the max..."
                    rows={3}
                    style={{
                      width: '100%',
                      backgroundColor: '#1C2333',
                      border: '1px solid #21262D',
                      borderRadius: 8,
                      padding: '10px 12px',
                      fontSize: 13,
                      color: '#E6EDF3',
                      fontFamily: "'Inter', system-ui, sans-serif",
                      outline: 'none',
                      resize: 'none',
                    }}
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={!githubUrl.trim()}
                  className={githubUrl.trim() ? 'btn-press' : ''}
                  style={{
                    width: '100%',
                    backgroundColor: githubUrl.trim() ? '#39FF88' : '#1C2333',
                    color: githubUrl.trim() ? '#0D1117' : '#8B949E',
                    fontWeight: 700,
                    fontSize: 14,
                    padding: '12px 0',
                    borderRadius: 8,
                    border: 'none',
                    cursor: githubUrl.trim() ? 'pointer' : 'not-allowed',
                    fontFamily: "'Space Grotesk', sans-serif",
                    transition: 'background-color 0.15s, color 0.15s',
                  }}
                >
                  Submit day {dayNum}
                </button>
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: 'rgba(57,255,136,0.06)',
                  border: '1px solid rgba(57,255,136,0.25)',
                  borderRadius: 12,
                  padding: '24px',
                  textAlign: 'center',
                  marginBottom: 32,
                }}
              >
                <div className="badge-pop streak-fire-wrapper" style={{ fontSize: 36, marginBottom: 12, display: 'inline-block' }}>🔥</div>
                <div
                  style={{
                    fontFamily: "'Press Start 2P', cursive, monospace",
                    fontSize: 12,
                    color: '#39FF88',
                    letterSpacing: '0.05em',
                    marginBottom: 8,
                  }}
                >
                  LEVEL UP!
                </div>
                <div
                  className="badge-pop"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 20,
                    fontWeight: 700,
                    color: '#39FF88',
                    marginBottom: 6,
                    animationDelay: '0.1s',
                  } as React.CSSProperties}
                >
                  Day {dayNum} complete
                </div>
                <div style={{ fontSize: 13, color: '#8B949E', marginBottom: 16 }}>
                  Streak at 24 days. +80 XP earned.
                </div>
                <button
                  onClick={() => navigate('/dashboard')}
                  style={{
                    backgroundColor: '#151B23',
                    border: '1px solid #21262D',
                    borderRadius: 8,
                    padding: '10px 20px',
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#E6EDF3',
                    cursor: 'pointer',
                    fontFamily: "'Inter', system-ui, sans-serif",
                  }}
                >
                  Back to dashboard
                </button>
              </div>
            )}
          </div>
        )}

        {/* Solution tab */}
        {tab === 'solution' && (
          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                backgroundColor: '#FF6B35',
                borderRadius: 10,
                padding: '12px 14px',
                marginBottom: 14,
                display: 'flex',
                gap: 8,
                alignItems: 'flex-start',
              }}
            >
              <span style={{ fontSize: 14, flexShrink: 0, marginTop: 1 }}>⚠️</span>
              <div style={{ fontSize: 13, color: '#0D1117', fontWeight: 500, lineHeight: 1.5 }}>
                Try submitting before viewing the solution. Seeing it first resets your streak progress for this day.
              </div>
            </div>
            <div
              style={{
                backgroundColor: '#151B23',
                border: '1px solid #21262D',
                borderRadius: 12,
                overflow: 'hidden',
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 14px',
                  borderBottom: '1px solid #21262D',
                  backgroundColor: '#1C2333',
                }}
              >
                <span style={{ fontSize: 12, color: '#8B949E', fontFamily: 'monospace' }}>solution.py</span>
                <span style={{ fontSize: 11, color: '#39FF88' }}>Python</span>
              </div>
              <pre
                style={{
                  margin: 0,
                  padding: '16px',
                  fontFamily: 'monospace',
                  fontSize: 13,
                  lineHeight: 1.7,
                  color: '#E6EDF3',
                  overflowX: 'auto',
                }}
              >
                <span style={{ color: '#8B949E' }}>{`from collections import deque\n\n`}</span>
                <span style={{ color: '#79C0FF' }}>{`def`}</span>
                <span style={{ color: '#D2A8FF' }}>{` maxSlidingWindow`}</span>
                <span>{`(nums, k):\n`}</span>
                <span>{`    dq = deque()  `}</span>
                <span style={{ color: '#8B949E' }}>{`# stores indices\n`}</span>
                <span>{`    result = []\n\n`}</span>
                <span>{`    `}</span>
                <span style={{ color: '#79C0FF' }}>{`for`}</span>
                <span>{` i, num `}</span>
                <span style={{ color: '#79C0FF' }}>{`in`}</span>
                <span>{` enumerate(nums):\n`}</span>
                <span>{`        `}</span>
                <span style={{ color: '#8B949E' }}>{`# remove out-of-window indices\n`}</span>
                <span>{`        `}</span>
                <span style={{ color: '#79C0FF' }}>{`while`}</span>
                <span>{` dq `}</span>
                <span style={{ color: '#79C0FF' }}>{`and`}</span>
                <span>{` dq[0] < i - k + 1:\n`}</span>
                <span>{`            dq.popleft()\n\n`}</span>
                <span>{`        `}</span>
                <span style={{ color: '#8B949E' }}>{`# remove smaller elements\n`}</span>
                <span>{`        `}</span>
                <span style={{ color: '#79C0FF' }}>{`while`}</span>
                <span>{` dq `}</span>
                <span style={{ color: '#79C0FF' }}>{`and`}</span>
                <span>{` nums[dq[-1]] < num:\n`}</span>
                <span>{`            dq.pop()\n\n`}</span>
                <span>{`        dq.append(i)\n\n`}</span>
                <span>{`        `}</span>
                <span style={{ color: '#79C0FF' }}>{`if`}</span>
                <span>{` i >= k - 1:\n`}</span>
                <span>{`            result.append(nums[dq[0]])\n\n`}</span>
                <span style={{ color: '#79C0FF' }}>{`    return`}</span>
                <span>{` result`}</span>
              </pre>
            </div>
            <div
              style={{
                backgroundColor: '#151B23',
                border: '1px solid #21262D',
                borderRadius: 12,
                padding: '16px',
              }}
            >
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 15, fontWeight: 600, color: '#E6EDF3', margin: '0 0 10px' }}>
                Key insight
              </h3>
              <p style={{ fontSize: 13, color: '#8B949E', lineHeight: 1.65, margin: 0 }}>
                The deque maintains indices in decreasing order of their values. Any index whose value is smaller than the incoming element can never be a future maximum, so we discard them immediately. The front of the deque is always the index of the current window's maximum.
              </p>
            </div>
          </div>
        )}

        {/* Discussion tab */}
        {tab === 'discussion' && (
          <div style={{ marginBottom: 32 }}>
            {[
              {
                name: 'Priya Mehta',
                avatar: 'PM',
                time: '2h ago',
                text: "The deque approach finally clicked for me when I drew it out on paper. Each step, ask: 'can this old index ever be the max for a future window?' If not, pop it.",
                likes: 14,
              },
              {
                name: 'Jordan Kim',
                avatar: 'JK',
                time: '5h ago',
                text: "First attempt I used a max-heap and got O(n log k). Then realized the deque gets you O(n). The trick is maintaining a monotonic decreasing deque.",
                likes: 9,
              },
              {
                name: 'Sam Rivera',
                avatar: 'SR',
                time: '8h ago',
                text: "Stuck on the edge case where k equals 1 — turns out the solution handles it naturally, you just return nums as-is.",
                likes: 5,
              },
            ].map((c) => (
              <div
                key={c.name}
                style={{
                  backgroundColor: '#151B23',
                  border: '1px solid #21262D',
                  borderRadius: 12,
                  padding: '14px 16px',
                  marginBottom: 10,
                }}
              >
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10 }}>
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      backgroundColor: '#1C2333',
                      border: '1px solid #21262D',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 10,
                      fontWeight: 600,
                      color: '#8B949E',
                      flexShrink: 0,
                    }}
                  >
                    {c.avatar}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#E6EDF3' }}>{c.name}</span>
                      <span style={{ fontSize: 11, color: '#8B949E' }}>{c.time}</span>
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: 13, color: '#8B949E', lineHeight: 1.6, margin: '0 0 10px' }}>
                  {c.text}
                </p>
                <button
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: 12,
                    color: '#8B949E',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    fontFamily: "'Inter', system-ui, sans-serif",
                  }}
                >
                  ↑ {c.likes} helpful
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
