import { site } from '../config/site'
import { formatCount, formatMoney } from '../lib/format'

const plan = [
  {
    title: 'Sell owner to owner',
    body: 'Direct outreach to plumbing business owners through local trade associations, supply houses, and field demonstrations. No consumer marketing spend.',
  },
  {
    title: 'Run the Baldwin County pilot',
    body: 'Onboard 3 to 5 high-volume local plumbing companies and equip their fleets with consignment hardware.',
  },
  {
    title: `Reach ${formatCount(site.milestone.endpoints)} active endpoints`,
    body: `Convert pilot partners to fleet-wide adoption on new installs, establish ${site.milestone.arr} in annual recurring revenue, then expand into neighboring regions.`,
  },
]

export function Ask() {
  const { raise, team } = site
  return (
    <section className="section section-band" id="ask">
      <div className="wrap">
        <div className="split">
          <div>
            <h2>Raising {formatMoney(raise.amount)} {raise.round} to run the Baldwin County pilot.</h2>
            <ol className="sequence ask-plan">
              {plan.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <figure className="funds">
            <figcaption>Use of funds</figcaption>
            <ul>
              {raise.useOfFunds.map((f) => (
                <li key={f.name}>
                  <div className="funds-row">
                    <h3>{f.name}</h3>
                    <span>{f.share}%, {formatMoney((raise.amount * f.share) / 100)}</span>
                  </div>
                  <div className="funds-track" aria-hidden="true">
                    <div className="funds-bar" style={{ width: `${f.share}%` }} />
                  </div>
                  <p>{f.body}</p>
                </li>
              ))}
            </ul>
          </figure>
        </div>

        <div className="team">
          <h2>The team</h2>
          <p className="section-lede">
            Founders who turn everyday field service experience into a hardware-enabled software platform.
          </p>
          <ul>
            {team.map((t) => (
              <li key={t.name}>
                <h3>{t.name}</h3>
                <p>{t.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
