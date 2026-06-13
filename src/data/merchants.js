// Brand-level awareness data, keyed by merchant domain.
//
// The Chrome extension passes the merchant's hostname when it intercepts a
// Stripe checkout. We look it up here to show transparency before payment.
//
// Sample entries use clearly-illustrative domains (example.com / *.example) on
// purpose: we never want to make real-world claims about a real company. Any
// real domain that isn't listed falls back to a neutral "no community data yet"
// state — honest, and it still lets the user continue.

export const merchants = {
  'examplebrand.com': {
    name: 'ExampleBrand',
    domain: 'examplebrand.com',
    country: 'Germany',
    parentCompany: 'Example Holdings',
    concern: 'medium',
    note: 'Some users have flagged this brand due to concerns about company affiliations. This is based on community reports and public data, so we show a confidence level rather than an absolute claim.',
    reasons: [
      'The parent company, Example Holdings, has been named in community reports about its affiliations.',
      'Supply-chain details are limited in publicly available information.',
    ],
    confidence: 'Community Reported',
    sources: ['Community reports', 'Public corporate filings'],
    alternative: {
      name: 'Noor Roasters',
      note: 'Locally roasted, independently and Muslim-owned. No concerns reported.',
      url: '',
    },
  },
  'urbanstride.example': {
    name: 'UrbanStride',
    domain: 'urbanstride.example',
    country: 'Vietnam',
    parentCompany: 'Global Apparel Group',
    concern: 'high',
    note: 'Multiple community reports have raised concerns about this brand’s parent company and labour practices in its supply chain. We show a confidence level rather than an absolute claim — please review before purchasing.',
    reasons: [
      'Multiple community reports reference concerns about labour conditions in the supply chain.',
      'The parent company has faced publicly reported disputes over sourcing transparency.',
    ],
    confidence: 'Multiple Community Reports',
    sources: ['Community reports', 'Public news coverage', 'NGO summaries'],
    alternative: {
      name: 'Conscious Step',
      note: 'Fair-trade certified with a publicly documented supply chain.',
      url: '',
    },
  },
  'puristore.example': {
    name: 'PureNature',
    domain: 'puristore.example',
    country: 'Türkiye',
    parentCompany: 'Independently owned',
    concern: 'low',
    note: 'No notable concerns have been reported for this brand. It is independently owned, and available information aligns with its stated sourcing.',
    reasons: [
      'Independently owned, with no parent-company concerns reported by the community.',
      'Sourcing details are consistent with publicly available information.',
    ],
    confidence: 'Publicly Available Information',
    sources: ['Public business registry', 'Brand disclosures'],
    alternative: null,
  },
}

// Look up by exact host, then by registrable base domain (last two labels).
export function lookupMerchant(host) {
  if (!host) return null
  const clean = host.replace(/^www\./, '').toLowerCase()
  if (merchants[clean]) return merchants[clean]
  const base = clean.split('.').slice(-2).join('.')
  return merchants[base] || null
}

// Neutral, honest fallback for brands we don't have data on yet.
export function genericMerchant(host) {
  const domain = (host || '').replace(/^www\./, '') || 'this merchant'
  return {
    name: domain,
    domain,
    country: 'Not verified',
    parentCompany: 'Not verified',
    concern: 'unknown',
    note: 'We don’t have community data for this brand yet. That isn’t a red flag — it just means there’s nothing reported. Here are a few things worth a quick check before you pay.',
    reasons: [
      'Who owns the brand, and is there a larger parent company?',
      'Where is the product made or sourced from?',
      'Are there community reports or reviews you’d want to read first?',
    ],
    confidence: 'No community data yet',
    sources: ['Publicly available information'],
    alternative: null,
  }
}
