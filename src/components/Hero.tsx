import { AlarmDemo } from './AlarmDemo'

export function Hero() {
  return (
    <header className="hero wrap" id="top">
      <div className="hero-copy">
        <h1>Grinder pump failures reach the plumber before the homeowner even notices.</h1>
        <p className="lede">
          Vanguard is a cellular monitor that wires into the grinder pump panel a home already has.
          Plumbing partners deploy it on consignment with no inventory to buy, and every active
          device adds recurring revenue.
        </p>
        <div className="actions">
          <a className="button" href="#model">See the business model</a>
          <a className="button button-quiet" href="#economics">Run the numbers</a>
        </div>
      </div>
      <AlarmDemo />
    </header>
  )
}
