import { useEffect, useRef, useState } from 'react'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'

type Pump = 'idle' | 'running' | 'failed'
type Message = 'none' | 'alert' | 'ack' | 'resolved'

interface Phase {
  duration: number
  pump: Pump
  current: number
  beacon: boolean
  message: Message
  status: string
}

// One scripted incident, looped: normal cycles, a failed pump, the alarm, the fix.
const PHASES: Phase[] = [
  { duration: 3200, pump: 'idle', current: 0.1, beacon: false, message: 'none', status: 'Pump on standby' },
  { duration: 2800, pump: 'running', current: 8.6, beacon: false, message: 'none', status: 'Pump cycle complete, 41 s' },
  { duration: 3000, pump: 'idle', current: 0.1, beacon: false, message: 'none', status: 'Pump on standby' },
  { duration: 3000, pump: 'failed', current: 0, beacon: false, message: 'none', status: 'Pump called, no current draw' },
  { duration: 2400, pump: 'failed', current: 0, beacon: true, message: 'none', status: 'Float tripped, alarm signal received' },
  { duration: 3800, pump: 'failed', current: 0, beacon: true, message: 'alert', status: 'Text sent to on-call plumber' },
  { duration: 3200, pump: 'failed', current: 0, beacon: true, message: 'ack', status: 'Acknowledged, tech en route' },
  { duration: 4200, pump: 'running', current: 8.9, beacon: false, message: 'resolved', status: 'Resolved, pump running' },
]

// The frame shown when motion is reduced: the moment that explains the product.
const STILL_FRAME = 5

const pumpLabel: Record<Pump, string> = {
  idle: 'Standby',
  running: 'Running',
  failed: 'Fault',
}

export function AlarmDemo() {
  const rootRef = useRef<HTMLDivElement>(null)
  const inView = useInView(rootRef)
  const reducedMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [tick, setTick] = useState(0)

  const animate = inView && !reducedMotion
  const phase = PHASES[reducedMotion ? STILL_FRAME : index]

  useEffect(() => {
    if (!animate) return
    const timer = setTimeout(
      () => setIndex((i) => (i + 1) % PHASES.length),
      PHASES[index].duration,
    )
    return () => clearTimeout(timer)
  }, [animate, index])

  useEffect(() => {
    if (!animate) return
    const timer = setInterval(() => setTick((t) => t + 1), 900)
    return () => clearInterval(timer)
  }, [animate])

  // Small deterministic jitter so readouts feel live without randomness in render.
  const wobble = (((tick * 37) % 9) - 4) / 10
  const voltage = (240 + wobble).toFixed(1)
  const temperature = (78.4 + wobble / 4).toFixed(1)
  const signal = -71 + Math.round(wobble * 2)
  const current = phase.current > 1 ? (phase.current + wobble / 2).toFixed(1) : phase.current.toFixed(1)

  return (
    <div
      ref={rootRef}
      className="demo"
      role="img"
      aria-label="Animated example: a grinder pump fails, the high-water alarm trips, and Vanguard texts the plumber, who acknowledges and resolves it."
    >
      <div className={`panel${phase.beacon ? ' is-alarm' : ''}`}>
        <div className="panel-top">
          <span className="beacon" aria-hidden="true" />
          <span className="panel-name">Grinder pump panel, 14 Birch Ln</span>
        </div>

        <div className="panel-body">
          <dl className="readouts">
            <div>
              <dt>Panel voltage</dt>
              <dd>{voltage}<small>V</small></dd>
            </div>
            <div>
              <dt>Pump current</dt>
              <dd>{current}<small>A</small></dd>
            </div>
            <div>
              <dt>Pump</dt>
              <dd className={`pump-${phase.pump}`}>{pumpLabel[phase.pump]}</dd>
            </div>
            <div>
              <dt>High-water float</dt>
              <dd className={phase.beacon ? 'pump-failed' : undefined}>{phase.beacon ? 'Tripped' : 'Normal'}</dd>
            </div>
            <div>
              <dt>Panel temp</dt>
              <dd>{temperature}<small>°F</small></dd>
            </div>
            <div>
              <dt>Cellular signal</dt>
              <dd>{signal}<small>dBm</small></dd>
            </div>
          </dl>
        </div>

        <div className="panel-foot">
          <span className={`led${phase.beacon ? ' led-alarm' : ''}`} aria-hidden="true" />
          <span className="module">Vanguard</span>
          <span className="status" aria-live="off">{phase.status}</span>
        </div>
      </div>

      <div className={`phone${phase.message === 'none' ? '' : ' has-message'}`}>
        <div className="phone-head">Northside Plumbing, on call</div>
        <div className="thread">
          {phase.message === 'none' && <p className="phone-empty">No active alerts</p>}
          {phase.message !== 'none' && (
            <p className="sms">
              High-water alarm at 14 Birch Ln. The float tripped and the pump is drawing no current. Reply 1 to take the job.
            </p>
          )}
          {(phase.message === 'ack' || phase.message === 'resolved') && (
            <p className="sms sms-out">On my way. ETA 40 min.</p>
          )}
          {phase.message === 'resolved' && (
            <p className="sms sms-ok">Resolved. Pump running at 8.9 A, float back to normal.</p>
          )}
        </div>
      </div>
    </div>
  )
}
