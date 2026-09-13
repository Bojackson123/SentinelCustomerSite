// Company details from the Vanguard pitch deck (April 2026).

export const site = {
  product: 'Vanguard',
  company: 'Sentinel Systems & Solutions',
  contact: {
    email: 'contactus@sentinelsystemsllc.com',
    phone: '+1-251-327-0789',
    website: 'https://www.sentinelsystemsllc.com',
  },
  team: [
    { name: 'Mitchell Carter', role: 'Chief Executive Officer' },
    { name: 'Rashid Al-Marri', role: 'Chief Technical Officer' },
  ],
  market: [
    {
      tier: 'Total addressable market',
      value: '$4.4B',
      body: 'Over 20% of U.S. households rely on decentralized wastewater. That is $2.4B in hardware activation and $2.0B in annual recurring revenue.',
    },
    {
      tier: 'Serviceable market',
      value: '$5.5M',
      body: 'The Baldwin County launch market has 30,000 active pumps: $3.0M in activation fees and $2.5M in annual recurring revenue.',
    },
    {
      tier: 'Initial capture',
      value: '$825K',
      body: 'Outfitting 15% of the local market, 4,500 devices, generates $445K in activation fees and $380K in annual recurring revenue.',
    },
  ],
  raise: {
    amount: 300_000,
    round: 'pre-seed',
    useOfFunds: [
      { name: 'Operations and runway', share: 50, body: '12 months of owner-to-owner sales, B2B contracts, and field support.' },
      { name: 'Hardware and compliance', share: 25, body: 'The first 500 units, plus engineering costs for UL Class 2 testing and certification.' },
      { name: 'Software and integrations', share: 20, body: 'Automated CRM dispatching and the multi-tenant partner dashboard.' },
      { name: 'Warranty buffer', share: 5, body: 'Capital that backs the panel replacement guarantee, so partners carry no risk.' },
    ],
  },
  milestone: { endpoints: 500, arr: '$42K+' },
}
