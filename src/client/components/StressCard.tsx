import React from 'react'
import type { DailyMetrics } from '../../types.ts'
import type { Translate } from '../locales.ts'

interface Props {
  metrics: DailyMetrics | null
  t: Translate
}

const LEVEL_COLORS: Record<string, string> = {
  relaxed: '#30d158',
  mild: '#ffd60a',
  moderate: '#ff9f0a',
  severe: '#ff453a',
}

function clamp(value: number): number {
  return Math.max(0, Math.min(100, value))
}

export const StressCard: React.FC<Props> = ({ metrics, t }) => {
  const avg = metrics?.stressAvg ?? null
  const min = metrics?.stressMin ?? null
  const max = metrics?.stressMax ?? null
  const relax = metrics?.stressRelaxMinutes ?? 0
  const mild = metrics?.stressMildMinutes ?? 0
  const moderate = metrics?.stressModerateMinutes ?? 0

  const level =
    avg === null ? null : avg < 30 ? 'relaxed' : avg < 60 ? 'mild' : avg < 80 ? 'moderate' : 'severe'
  const color = level === null ? '#8e8e93' : LEVEL_COLORS[level]
  const levelLabel =
    level === 'relaxed'
      ? t('stress.levelRelaxed')
      : level === 'mild'
        ? t('stress.levelMild')
        : level === 'moderate'
          ? t('stress.levelModerate')
          : level === 'severe'
            ? t('stress.levelSevere')
            : ''

  const left = min === null ? 0 : clamp(min)
  const right = max === null ? 100 : clamp(max)
  const width = Math.max(3, right - left)
  const marker = avg === null ? 0 : clamp(avg)

  return (
    <div className="dsh-health-card">
      <div className="dsh-health-card-header">
        <span className="dsh-health-card-title">
          <span
            className="dsh-health-icon-badge"
            style={{ background: 'rgba(255, 159, 10, 0.15)', color: '#ff9f0a' }}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12h3l2.5-6 3 12 2.5-6H21" />
            </svg>
          </span>
          {t('stress.title')}
        </span>
        {level !== null && (
          <span style={{ fontSize: '12px', fontWeight: 600, color }}>{levelLabel}</span>
        )}
      </div>

      {avg === null ? (
        <div style={{ fontSize: '13px', color: '#8e8e93', padding: '18px 0' }}>{t('stress.noData')}</div>
      ) : (
        <>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '14px' }}>
            <span style={{ fontSize: '34px', fontWeight: 700, letterSpacing: '-1px', color }}>
              {Math.round(avg)}
            </span>
            <span style={{ fontSize: '12px', color: '#8e8e93' }}>{t('stress.index')}</span>
          </div>

          <div
            style={{
              position: 'relative',
              height: '8px',
              borderRadius: '4px',
              background: 'rgba(255, 255, 255, 0.08)',
              marginBottom: '8px',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: left + '%',
                width: width + '%',
                borderRadius: '4px',
                background: color,
                opacity: 0.35,
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '-3px',
                width: '14px',
                height: '14px',
                marginLeft: '-7px',
                borderRadius: '50%',
                background: color,
                left: marker + '%',
              }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '11px',
              color: '#8e8e93',
              marginBottom: '14px',
            }}
          >
            <span>0</span>
            <span>
              {t('stress.range')} {min ?? '-'}-{max ?? '-'}
            </span>
            <span>100</span>
          </div>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            {[
              { label: t('stress.relax'), value: relax, dot: '#30d158' },
              { label: t('stress.mild'), value: mild, dot: '#ffd60a' },
              { label: t('stress.moderate'), value: moderate, dot: '#ff9f0a' },
            ].map((item) => (
              <div
                key={item.label}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#8e8e93' }}
              >
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: item.dot }} />
                {item.label} {Math.round(item.value)}m
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
