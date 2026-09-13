import { useId, useState } from 'react'
import { assumptions, pricing } from '../config/pricing'
import { site } from '../config/site'
import { formatCount, formatMoney } from '../lib/format'
import { Illustrative } from './Illustrative'

const HORIZONS = [12, 24, 36]
const SEARCH_MONTHS = 120

interface Projection {
  month: number
  activeDevices: number
  mrr: number
  arr: number
  activationRevenue: number
}

function project(partners: number, installsPerPartner: number) {
  const newPerMonth = partners * installsPerPartner
  const rows: Projection[] = []
  let active = 0
  let activationRevenue = 0
  let milestoneMonth: number | null = null

  for (let month = 1; month <= SEARCH_MONTHS; month++) {
    active = active * (1 - assumptions.monthlyChurn) + newPerMonth
    activationRevenue += newPerMonth * pricing.activationFee
    if (milestoneMonth === null && active >= site.milestone.endpoints) milestoneMonth = month
    if (HORIZONS.includes(month)) {
      const mrr = active * pricing.telemetryFeeMonthly + partners * pricing.platformFeeMonthly
      rows.push({ month, activeDevices: active, mrr, arr: mrr * 12, activationRevenue })
    }
  }
  return { rows, milestoneMonth }
}

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
}

function Slider({ label, value, min, max, onChange }: SliderProps) {
  const id = useId()
  return (
    <div className="slider">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{formatCount(value)}</output>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  )
}

export function Economics() {
  const [partners, setPartners] = useState(5)
  const [installs, setInstalls] = useState(9)
  const { rows, milestoneMonth } = project(partners, installs)

  const threeYearDevice = pricing.activationFee + pricing.telemetryFeeMonthly * 36
  const partnerPlatformYear = pricing.platformFeeMonthly * 12

  return (
    <section className="section wrap" id="economics">
      <h2 className="section-title">Revenue starts at install and compounds with every active device.</h2>

      <div className="unit">
        <div>
          <p className="unit-value">{formatMoney(threeYearDevice)}</p>
          <p>revenue per device over three years, from activation and telemetry</p>
        </div>
        <div>
          <p className="unit-value">{formatMoney(partnerPlatformYear)}</p>
          <p>platform revenue per partner each year, on top of device fees</p>
        </div>
        <div>
          <p className="unit-value">{site.milestone.arr}</p>
          <p>annual recurring revenue at the pilot goal of {formatCount(site.milestone.endpoints)} active endpoints</p>
        </div>
      </div>

      <div className="calc">
        <div className="calc-inputs">
          <h3>Model a partner network</h3>
          <Slider label="Plumbing partners" value={partners} min={1} max={100} onChange={setPartners} />
          <Slider label="Installs per partner, per month" value={installs} min={1} max={40} onChange={setInstalls} />
          <p className="calc-milestone">
            {milestoneMonth === null
              ? `Does not reach ${formatCount(site.milestone.endpoints)} active devices within ten years.`
              : `Reaches ${formatCount(site.milestone.endpoints)} active devices in month ${milestoneMonth}.`}
          </p>
          <p className="calc-note">
            Uses deck pricing: {formatMoney(pricing.activationFee)} per activation, {formatMoney(pricing.platformFeeMonthly)} per
            partner per month, and {formatMoney(pricing.telemetryFeeMonthly)} per device per month.{' '}
            <Illustrative>Assumes {assumptions.monthlyChurn * 100}% monthly device churn</Illustrative>
          </p>
        </div>

        <div className="calc-table">
          <table>
            <thead>
              <tr>
                <th scope="col">After</th>
                <th scope="col">Annual recurring revenue</th>
                <th scope="col">Monthly recurring</th>
                <th scope="col">Active devices</th>
                <th scope="col">Activation fees to date</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.month}>
                  <th scope="row">{r.month / 12} {r.month === 12 ? 'year' : 'years'}</th>
                  <td>{formatMoney(r.arr)}</td>
                  <td>{formatMoney(r.mrr)}</td>
                  <td>{formatCount(r.activeDevices)}</td>
                  <td>{formatMoney(r.activationRevenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
