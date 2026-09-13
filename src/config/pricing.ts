// Pricing from the Vanguard pitch deck (April 2026), "Business Model" slide.
export const pricing = {
  /** One-time fee per device, charged to the plumbing partner at installation. */
  activationFee: 99,
  /** Monthly base platform fee per plumbing partner. */
  platformFeeMonthly: 60,
  /** Monthly telemetry fee per active deployed device. */
  telemetryFeeMonthly: 7,
}

// ASSUMPTION: not in the deck. Share of active devices removed each month.
// The page labels projections that use it as assumed.
export const assumptions = {
  monthlyChurn: 0.01,
}
