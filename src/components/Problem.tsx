const today = [
  {
    title: 'Visibility ends at install',
    body: 'Once a grinder pump is in the ground, the plumbing company that installed it has no idea how it is running.',
  },
  {
    title: 'The homeowner finds the failure',
    body: 'The only warning is a lamp and buzzer on a panel in the yard. Most people notice when wastewater starts backing up.',
  },
  {
    title: 'The job goes to whoever answers first',
    body: 'A panicked homeowner calls any plumber they can reach. The original installer loses the replacement job and the relationship.',
  },
]

export function Problem() {
  return (
    <section className="section wrap" id="problem">
      <div className="split">
        <div>
          <h2>Plumbers install grinder pumps, then lose sight of them.</h2>
          <p className="section-lede">
            Service stays reactive. Plumbers miss early-intervention calls and recurring revenue,
            and emergencies hand their best jobs to competitors.
          </p>
        </div>
        <ol className="sequence">
          {today.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
