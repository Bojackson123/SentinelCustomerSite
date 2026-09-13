const groups = [
  {
    who: 'Plumbing companies',
    points: [
      'No upfront inventory risk',
      'Easy to bundle into jobs they already run',
      'The homeowner usually covers the cost',
      'A long-term monitored service relationship',
      'First on site to capture the replacement job',
    ],
  },
  {
    who: 'Homeowners',
    points: [
      'Peace of mind about a system they rarely think about',
      'Earlier warning of grinder pump problems',
      'A better chance of preventing avoidable failures',
      'Faster service when a problem does happen',
    ],
  },
  {
    who: 'Sentinel Systems',
    points: [
      'Fast deployment through partners who already have the customer',
      'Upfront revenue on every activated device',
      'Recurring revenue on every active endpoint',
      'A growing installed base of monitored homes',
    ],
  },
]

const edges = [
  {
    title: 'The real competitor is the status quo',
    body: 'Existing monitors are expensive consumer gadgets. Most homes have nothing, and service waits for an emergency call.',
  },
  {
    title: 'Works with any pump, on any network',
    body: 'Pump-agnostic hardware connects to any control panel. Cellular avoids homeowner Wi-Fi and the support tickets that come with it.',
  },
  {
    title: 'Built to pay the plumber back',
    body: 'Consignment removes inventory risk, and CRM integrations will schedule the service call when a failure is detected. The pilot is designed to prove a 3x return for partners.',
  },
]

export function WhyItWorks() {
  return (
    <section className="section wrap" id="why">
      <h2 className="section-title">Every party in the job comes out ahead.</h2>
      <div className="groups">
        {groups.map((g) => (
          <div className="group" key={g.who}>
            <h3>{g.who}</h3>
            <ul>
              {g.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="edges">
        {edges.map((e) => (
          <div key={e.title}>
            <h3>{e.title}</h3>
            <p>{e.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
