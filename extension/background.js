// Payse background service worker (Manifest V3).
//
// Watches for top-level navigations to a Stripe checkout and, before the page
// loads, redirects the tab to the Payse app's /intercept screen — passing
// the original Stripe URL (so "Continue to Payment" can hand back off) and the
// merchant's domain (so we can show the right transparency info).

const STRIPE_HOSTS = ['checkout.stripe.com', 'buy.stripe.com']
const APPROVED_MARKER = 'bp_ok' // set by the app after the user reviews & continues

const DEFAULTS = {
  enabled: true,
  appBase: 'http://localhost:5173', // change to your deployed app URL in the popup
  count: 0,
}

async function getSettings() {
  const stored = await chrome.storage.sync.get(DEFAULTS)
  return { ...DEFAULTS, ...stored }
}

function buildInterceptUrl(appBase, stripeUrl, merchantHost) {
  const base = appBase.replace(/\/+$/, '')
  const next = encodeURIComponent(stripeUrl)
  const merchant = encodeURIComponent(merchantHost || '')
  // HashRouter route: <appBase>/#/intercept?next=...&merchant=...
  return `${base}/#/intercept?next=${next}&merchant=${merchant}`
}

async function onStripeNavigation(details) {
  if (details.frameId !== 0) return // top frame only

  const { enabled, appBase, count } = await getSettings()
  if (!enabled) return

  // Already reviewed in Payse → let the payment through (avoids a loop).
  if (details.url.includes(APPROVED_MARKER)) return

  // Identify the merchant from the tab's current (pre-navigation) URL.
  let merchantHost = ''
  try {
    const tab = await chrome.tabs.get(details.tabId)
    if (tab && tab.url) merchantHost = new URL(tab.url).hostname
  } catch (_) {
    /* tab may be gone; fall back to empty merchant */
  }

  const interceptUrl = buildInterceptUrl(appBase, details.url, merchantHost)

  try {
    await chrome.tabs.update(details.tabId, { url: interceptUrl })
    await chrome.storage.sync.set({ count: (count || 0) + 1 })
  } catch (_) {
    /* navigation may have been superseded; ignore */
  }
}

// Filter so the listener only wakes for actual Stripe checkout navigations.
const FILTER = {
  url: [{ hostEquals: 'checkout.stripe.com' }, { hostEquals: 'buy.stripe.com' }],
}

chrome.webNavigation.onBeforeNavigate.addListener(onStripeNavigation, FILTER)

// Seed defaults on install so the popup shows sensible values immediately.
chrome.runtime.onInstalled.addListener(async () => {
  const current = await chrome.storage.sync.get(DEFAULTS)
  await chrome.storage.sync.set({ ...DEFAULTS, ...current })
})
