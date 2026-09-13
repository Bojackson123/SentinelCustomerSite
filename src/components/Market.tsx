import { site } from '../config/site'

export function Market() {
  return (
    <section className="section wrap" id="market">
      <h2 className="section-title">Decentralized wastewater is a large market that nobody monitors.</h2>
      <dl className="market">
        {site.market.map((m) => (
          <div key={m.tier}>
            <dt>{m.tier}</dt>
            <dd className="market-value">{m.value}</dd>
            <dd className="market-body">{m.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
