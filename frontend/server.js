/**
 * Custom Express.js server for Next.js
 *
 * This server allows us to:
 * - Add custom middleware before Next.js handles requests
 * - Create custom API endpoints that proxy to Laravel
 * - Handle CORS and request logging
 * - Add authentication middleware if needed
 */

const express = require('express')
const next = require('next')
const cors = require('cors')
require('dotenv').config()

const dev = process.env.NODE_ENV !== 'production'
const hostname = process.env.HOSTNAME || 'localhost'
const port = parseInt(process.env.PORT || '3000', 10)

// Initialize Next.js app
const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  const server = express()

  // CORS configuration for the Next.js/Express server itself.
  // Here we allow browsers to reach THIS server from any origin in dev,
  // or from a specific allow-list in production.
  const allowedOrigins = process.env.CORS_ALLOWED_ORIGINS
    ? process.env.CORS_ALLOWED_ORIGINS.split(',').map(o => o.trim())
    : ['http://localhost:3000', 'http://127.0.0.1:3000']

  server.use(cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (server-to-server, curl, etc.)
      if (!origin) return callback(null, true)
      if (allowedOrigins.includes(origin) || process.env.NODE_ENV !== 'production') {
        return callback(null, true)
      }
      return callback(new Error(`CORS: origin ${origin} not allowed`))
    },
    credentials: true,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  }))

  // Parse JSON bodies
  server.use(express.json())
  server.use(express.urlencoded({ extended: true }))

  // Custom API routes (optional - can also use Next.js API routes)
  // Example: Proxy route to Laravel backend
  server.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      message: 'Next.js + Express server is running',
      backend: process.env.NEXT_PUBLIC_API_URL
    })
  })

  server.all(/.*/, (req, res) => {
    return handle(req, res)
  })

  server.listen(port, (err) => {
    if (err) throw err
    console.log(`> Ready on http://${hostname}:${port}`)
    console.log(`> Backend API: ${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}`)
  })
})
