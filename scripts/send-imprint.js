// Sends the three contact details from .env to GitHub and updates the site. Run with: npm run imprint
// Only the names listed here are sent, so the calendar login never leaves this computer.
import { execFileSync } from 'node:child_process'

const NAMES = ['IMPRINT_NAME', 'IMPRINT_ADDRESS', 'IMPRINT_EMAIL']
const missing = NAMES.filter((name) => !process.env[name]?.trim())

if (missing.length) {
  console.error(`Please fill in .env first: ${missing.join(', ')}`)
  process.exitCode = 1
} else {
  for (const name of NAMES) {
    execFileSync('gh', ['variable', 'set', name, '--body', process.env[name].trim()], { stdio: 'inherit' })
  }
  execFileSync('gh', ['workflow', 'run', 'pages.yml'], { stdio: 'inherit' })
  console.log('Sent. The pages should be online in about a minute.')
}
