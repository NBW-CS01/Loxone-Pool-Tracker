# Loxone Pool Monitor

A simple web interface for manually entering pool data (pH and chlorine levels) and sending it to your Loxone Miniserver.

## Features

- Clean, mobile-friendly interface
- Manual entry of pH and chlorine levels
- Direct integration with Loxone Miniserver HTTP API
- Settings stored locally in browser
- Optional authentication support
- Easy deployment to Railway.app or Docker

## Quick Start

### Option 1: Deploy to Railway.app (Recommended)

1. Fork or clone this repository
2. Sign up at [Railway.app](https://railway.app) (free tier available)
3. Click "New Project" → "Deploy from GitHub repo"
4. Select this repository
5. Railway will auto-detect and deploy
6. Once deployed, you'll get a URL like `https://your-app.railway.app`
7. Open the URL on your phone and click the ⚙️ icon to configure Loxone settings

### Option 2: Docker

```bash
# Build and run with Docker Compose
docker-compose up -d

# Or build manually
docker build -t pool-monitor .
docker run -p 3000:3000 pool-monitor
```

Access at `http://localhost:3000`

### Option 3: Local Development

```bash
# Install dependencies
npm install

# Start the server
npm start

# Or use nodemon for development
npm run dev
```

Access at `http://localhost:3000`

## Configuration

### First-Time Setup

1. Open the web app
2. Click the ⚙️ settings icon in the top-right
3. Enter your Loxone Miniserver details:
   - **URL**: `http://192.168.1.100` or `http://miniserver.local`
   - **Username**: (optional, if authentication is required)
   - **Password**: (optional, if authentication is required)
4. Click "Save Settings"

Settings are stored in your browser's local storage.

### Loxone Miniserver Configuration

The app sends HTTP GET requests to these endpoints:

- pH: `http://your-miniserver/dev/sps/io/pH/{value}`
- Chlorine: `http://your-miniserver/dev/sps/io/chlorine/{value}`

**In Loxone Config:**

1. Create two Virtual HTTP Inputs:
   - Name one `pH`
   - Name one `chlorine`
2. The virtual inputs will automatically receive values when you submit the form

**To view/log the data:**

1. Connect the Virtual HTTP Inputs to Analog Memory blocks (to store current values)
2. Connect to Statistics blocks for historical logging
3. Add to a visualization in the app

## Usage

1. Open the web app on your phone (bookmark it for quick access)
2. Enter the current pH level (e.g., 7.2)
3. Enter the current chlorine level in ppm (e.g., 1.5)
4. Click "Submit Reading"
5. Data is sent to your Loxone Miniserver and logged automatically

## Network Requirements

The app server needs to reach your Loxone Miniserver:

- **Railway deployment**: Your Miniserver must be accessible from the internet (use port forwarding or VPN)
- **Docker/Local**: Must be on the same network as your Miniserver (or have network access to it)

### Security Recommendations

If exposing your Miniserver to the internet:

1. Use a VPN (Wireguard, Tailscale, etc.) instead of port forwarding
2. Enable authentication on your Miniserver
3. Use HTTPS with a reverse proxy (Nginx, Caddy)
4. Consider using Loxone's Cloud DNS feature

## API Reference

### POST /api/submit

Submit pool data to Loxone.

**Request body:**
```json
{
  "pH": 7.2,
  "chlorine": 1.5,
  "loxoneHost": "http://192.168.1.100",
  "username": "admin",
  "password": "secret"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Data sent to Loxone",
  "data": {
    "pH": 7.2,
    "chlorine": 1.5
  }
}
```

### GET /health

Health check endpoint for monitoring.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-12-05T10:30:00.000Z"
}
```

## Troubleshooting

### "Cannot connect to Loxone Miniserver"

- Verify the Miniserver URL is correct
- Check network connectivity
- Ensure Miniserver is powered on
- If using Railway, verify port forwarding/VPN is configured

### "Connection timeout"

- Check firewall rules
- Verify Miniserver HTTP API is enabled
- Test the URL in a browser first

### Settings not saving

- Check browser console for errors
- Ensure localStorage is enabled in browser
- Try a different browser

## File Structure

```
.
├── public/
│   └── index.html      # Frontend interface
├── server.js           # Express server
├── package.json        # Node.js dependencies
├── Dockerfile          # Docker configuration
├── docker-compose.yml  # Docker Compose setup
├── railway.json        # Railway deployment config
└── README.md           # This file
```

## Environment Variables

- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (production/development)

## License

MIT

## Support

For Loxone-specific questions, refer to the [Loxone documentation](https://www.loxone.com/enen/kb/virtual-inputs/).
