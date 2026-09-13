import { pricing } from '../config/pricing'
import { formatMoney } from '../lib/format'

const steps = [
  { title: 'We ship devices to approved plumbers', body: 'Partners hold hardware on consignment. They buy nothing upfront.' },
  { title: 'The plumber offers it on a service call', body: 'It is an add-on to a job already in progress, recommended by a trusted tech standing at the panel.' },
  { title: 'The homeowner covers it on the invoice', body: 'Plumbers can pass hardware and monitoring costs straight through as a line item on the job.' },
  { title: 'Activation triggers the one-time fee', body: `The partner pays ${formatMoney(pricing.activationFee)} only when a device is installed and online.` },
  { title: 'Active devices bill every month', body: 'The partner pays a base platform fee plus a telemetry fee for each active device.' },
]

export function Consignment() {
  return (
    <section className="section section-band" id="model">
      <div className="wrap">
        <h2 className="section-title">Hardware-enabled SaaS, sold through the plumbers who already have the customer.</h2>
        <div className="model">
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="step-num" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <figure className="invoice">
            <figcaption>What a plumbing partner pays</figcaption>
            <dl className="rates">
              <div>
                <dt>Activation, per device</dt>
                <dd>{formatMoney(pricing.activationFee)}<small>one time</small></dd>
              </div>
              <div>
                <dt>Platform, per partner</dt>
                <dd>{formatMoney(pricing.platformFeeMonthly)}<small>per month</small></dd>
              </div>
              <div>
                <dt>Telemetry, per active device</dt>
                <dd>{formatMoney(pricing.telemetryFeeMonthly)}<small>per month</small></dd>
              </div>
            </dl>
            <p className="rates-note">
              No inventory purchase, and no fee for a device sitting on the shelf. Partners can pass these
              costs through to the homeowner.
            </p>
          </figure>
        </div>
      </div>
    </section>
  )
}
