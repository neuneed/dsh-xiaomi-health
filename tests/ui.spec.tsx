import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { SleepCard } from '../src/client/components/SleepCard.tsx'
import { StressCard } from '../src/client/components/StressCard.tsx'
import type { DailyMetrics } from '../src/types.ts'

const dict: Record<string, string> = { 'sleep.breathUnit': 'br/min' }
const t = ((key: string) => dict[key] ?? key) as never

const metrics = {
  date: '2026-12-01',
  sleepTotalMinutes: 362,
  sleepDeepMinutes: 78,
  sleepLightMinutes: 156,
  sleepRemMinutes: 114,
  sleepAwakeMinutes: 14,
  sleepScore: 64,
  sleepAvgHr: 62,
  sleepAvgSpo2: 95,
  sleepAvgBreath: 14,
  stressAvg: 29,
  stressMin: 8,
  stressMax: 44,
  stressRelaxMinutes: 30,
  stressMildMinutes: 57,
  stressModerateMinutes: 0,
} as unknown as DailyMetrics

describe('dashboard cards', () => {
  it('renders the stress card with index, level and range', () => {
    const html = renderToStaticMarkup(React.createElement(StressCard, { metrics, t }))
    expect(html).toContain('>29<')
    expect(html).toContain('stress.levelRelaxed')
    expect(html).toContain('stress.relax')
    expect(html).toContain('30m')
  })

  it('renders the empty stress state without data', () => {
    const html = renderToStaticMarkup(React.createElement(StressCard, { metrics: null, t }))
    expect(html).toContain('stress.noData')
  })

  it('renders respiratory rate and sleep vitals in the sleep card', () => {
    const html = renderToStaticMarkup(React.createElement(SleepCard, { metrics, t }))
    expect(html).toContain('14 br/min')
    expect(html).toContain('62 bpm')
    expect(html).toContain('95%')
  })
})
