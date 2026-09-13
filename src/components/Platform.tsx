const pipeline = [
  { name: 'Vanguard device', detail: 'Cellular, MQTT over TLS' },
  { name: 'Azure IoT Hub', detail: 'Per-device identity and provisioning' },
  { name: 'Ingestion worker', detail: 'Validation, deduplication, archive' },
  { name: 'Azure SQL', detail: 'History, alarms, tenants' },
  { name: 'API', detail: 'Tenant-scoped, role-based' },
  { name: 'Partner dashboard', detail: 'Multi-tenant dashboard and CRM dispatch, being finalized', next: true },
]

const capabilities = [
  { name: 'Factory-to-field provisioning', body: 'Devices are generated in manufacturing batches and claim a secure identity on first power-up.' },
  { name: 'Alarm lifecycle', body: 'Alarms are raised, acknowledged, suppressed, and resolved, with a full audit trail.' },
  { name: 'Email and SMS alerts', body: 'Alarm-driven notifications with escalation tracking when nobody responds.' },
  { name: 'Offline detection', body: 'A device that goes quiet raises an alarm. Maintenance windows keep planned work from paging anyone.' },
  { name: 'Remote diagnostics', body: 'Reboot, ping, and self-test commands, plus remote configuration changes.' },
  { name: 'Company-level isolation', body: 'Each plumbing company sees only its own customers and devices. Direct homeowner accounts are supported too.' },
]

export function Platform() {
  return (
    <section className="section section-dark" id="platform">
      <div className="wrap">
        <div className="split">
          <div>
            <h2>The platform behind it is already built.</h2>
            <p className="section-lede">
              A production .NET and Azure backend handles every device from provisioning to alarm resolution. The pilot round finishes the partner dashboard and CRM dispatching on top of it.
              Telemetry is archived long term, which builds the dataset for predicting pump failures.
            </p>
          </div>
          <dl className="proof">
            <div><dt>Unit tests</dt><dd>150</dd></div>
            <div><dt>End-to-end tests against live Azure</dt><dd>4</dd></div>
          </dl>
        </div>

        <ol className="pipeline" aria-label="How data flows from the pump to the plumber">
          {pipeline.map((p) => (
            <li key={p.name} className={'next' in p ? 'is-next' : undefined}>
              <strong>{p.name}</strong>
              <span>{p.detail}</span>
            </li>
          ))}
        </ol>

        <ul className="capabilities">
          {capabilities.map((c) => (
            <li key={c.name}>
              <h3>{c.name}</h3>
              <p>{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
