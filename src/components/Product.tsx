const signals = [
  { name: 'High-water float', meaning: 'Vanguard ties into the float circuit. When the float trips the alarm, the signal reaches Vanguard and an alert goes out.' },
  { name: 'Pump current', meaning: 'Whether the pump actually runs when called, and whether it is straining.' },
  { name: 'Pump runtime', meaning: 'Cycle counts and run times that show wear before failure.' },
  { name: 'Panel voltage', meaning: 'Power loss at the panel, which silences the on-site alarm too.' },
  { name: 'Panel temperature', meaning: 'Heat and freeze conditions inside the control panel.' },
  { name: 'Cellular signal and device health', meaning: 'A device that stops reporting raises its own alarm, so silence is never mistaken for normal.' },
]

export function Product() {
  return (
    <section className="section wrap" id="product">
      <div className="split">
        <div>
          <h2>Plug-and-play monitoring for the panel a home already has.</h2>
          <p className="section-lede">
            The device wires into the existing control panel and its high-water float circuit. It connects
            over cellular, so there is no homeowner Wi-Fi to set up. A technician needs no networking
            experience, and the connection is live when the install is finished.
          </p>
          <p className="section-lede">
            Vanguard only reads the panel. It never controls the pump. When something goes wrong, the
            platform sends SMS and email alerts to the plumbing partner, who arrives first and wins the
            replacement job.
          </p>
        </div>
        <table className="spec">
          <caption>What Vanguard reads</caption>
          <thead>
            <tr>
              <th scope="col">Signal</th>
              <th scope="col">What it tells the plumber</th>
            </tr>
          </thead>
          <tbody>
            {signals.map((s) => (
              <tr key={s.name}>
                <th scope="row">{s.name}</th>
                <td>{s.meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
