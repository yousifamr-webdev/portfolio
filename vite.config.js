import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const REFERRAL_CODE_PATTERN = /^[A-Z0-9_-]{2,20}$/

function parseLocalReferralCodes(raw) {
  const map = new Map()
  if (!raw) return map
  try {
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return map
    for (const [key, value] of Object.entries(parsed)) {
      const normalized = key.trim().toUpperCase()
      if (
        REFERRAL_CODE_PATTERN.test(normalized) &&
        typeof value === 'number' &&
        Number.isFinite(value) &&
        value > 0 &&
        value <= 100
      ) {
        map.set(normalized, value)
      }
    }
  } catch {
    return new Map()
  }
  return map
}

function localReferralApiPlugin(mode) {
  const env = loadEnv(mode, process.cwd(), '')

  const handler = (req, res, next) => {
    const reqUrl = req.url || ''
    if (!reqUrl.startsWith('/api/validate-referral')) {
      next()
      return
    }

    const url = new URL(reqUrl, 'http://localhost')
    const respond = (rawCode) => {
      const normalized =
        typeof rawCode === 'string' ? rawCode.trim().toUpperCase() : ''
      const codes = parseLocalReferralCodes(
        env.REFERRAL_CODES_JSON || process.env.REFERRAL_CODES_JSON,
      )
      const discount = REFERRAL_CODE_PATTERN.test(normalized)
        ? codes.get(normalized)
        : undefined
      const payload =
        discount !== undefined
          ? { valid: true, code: normalized, discount }
          : { valid: false }
      res.statusCode = 200
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.setHeader('Cache-Control', 'no-store')
      res.end(JSON.stringify(payload))
    }

    if (req.method === 'POST') {
      let rawBody = ''
      req.on('data', (chunk) => {
        rawBody += chunk
      })
      req.on('end', () => {
        try {
          const parsed = JSON.parse(rawBody)
          respond(parsed?.code)
        } catch {
          respond('')
        }
      })
      return
    }

    respond(url.searchParams.get('code'))
  }

  return {
    name: 'local-referral-api',
    configureServer(server) {
      server.middlewares.use(handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild, mode }) => ({
  plugins: [react(), localReferralApiPlugin(mode)],
  build: isSsrBuild
    ? undefined
    : {
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [
                {
                  name: 'vendor-react',
                  test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/,
                  priority: 20,
                },
                {
                  name: 'vendor-motion',
                  test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/,
                  priority: 15,
                },
              ],
            },
          },
        },
      },
}))
