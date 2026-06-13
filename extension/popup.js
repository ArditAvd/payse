const DEFAULTS = {
  enabled: true,
  appBase: 'http://localhost:5173',
  count: 0,
}

const $ = (id) => document.getElementById(id)

async function load() {
  const s = await chrome.storage.sync.get(DEFAULTS)
  $('enabled').checked = s.enabled
  $('appBase').value = s.appBase
  $('count').textContent = s.count || 0
  reflectStatus(s.enabled)
}

function reflectStatus(enabled) {
  $('statusSub').textContent = enabled
    ? 'Active — watching for Stripe checkouts'
    : 'Paused — checkouts won’t be intercepted'
}

$('enabled').addEventListener('change', async (e) => {
  const enabled = e.target.checked
  await chrome.storage.sync.set({ enabled })
  reflectStatus(enabled)
})

$('save').addEventListener('click', async () => {
  let appBase = $('appBase').value.trim() || DEFAULTS.appBase
  appBase = appBase.replace(/\/+$/, '')
  await chrome.storage.sync.set({ appBase })
  $('appBase').value = appBase
  const tag = $('saved')
  tag.classList.add('show')
  setTimeout(() => tag.classList.remove('show'), 1400)
})

$('preview').addEventListener('click', async () => {
  const s = await chrome.storage.sync.get(DEFAULTS)
  const base = (s.appBase || DEFAULTS.appBase).replace(/\/+$/, '')
  // A demo merchant (rich data) + a demo Stripe session so the flow looks real.
  const next = encodeURIComponent('https://checkout.stripe.com/c/pay/cs_test_demo_session')
  const merchant = encodeURIComponent('examplebrand.com')
  const url = `${base}/#/intercept?next=${next}&merchant=${merchant}`
  chrome.tabs.create({ url })
})

// Keep the count fresh if it changes while the popup is open.
chrome.storage.onChanged.addListener((changes) => {
  if (changes.count) $('count').textContent = changes.count.newValue || 0
})

load()
