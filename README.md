# Loxone Pool Monitor

A simple web interface for manually entering pool data (pH and chlorine levels) and sending it to your Loxone Miniserver.

## Features

- Clean, mobile-friendly interface
- Manual entry of pH and chlorine levels
- Direct integration with Loxone Miniserver HTTP API
- Settings stored locally in browser
- Optional authentication support
- Easy deployment to Railway.app or Docker

## Deployment Recommendations

### For Home Network Use (RECOMMENDED)

Since this app only needs to communicate with your Loxone Miniserver on your home network, **running it locally is the best option**:

**Why run locally:**
- **Better Security**: No public internet exposure, no need for authentication
- **Simpler Setup**: No VPN or port forwarding required
- **Lower Latency**: Direct communication with Miniserver
- **Privacy**: Credentials never leave your local network
- **Zero Cost**: No hosting fees
- **Always Available**: Works even if internet is down

**Recommended: Docker on a home device (laptop, NAS, Raspberry Pi)**

## Quick Start

### Option 1: Docker on Home Network (Recommended for most users)

**📖 See [LOCAL_SETUP.md](LOCAL_SETUP.md) for detailed step-by-step instructions**

Quick start:
```bash
# Build and run with Docker Compose
docker-compose up -d
```

Access at:
- Same device: `http://localhost:3000`
- From phone: `http://YOUR-LAPTOP-IP:3000`

The [LOCAL_SETUP.md](LOCAL_SETUP.md) guide includes:
- Docker installation instructions for all platforms
- How to find your local IP address
- Accessing from your phone
- Troubleshooting tips
- Running on NAS/Raspberry Pi

### Option 2: Local Node.js

```bash
# Install dependencies
npm install

# Start the server
npm start

# Or use nodemon for development
npm run dev
```

Access at `http://localhost:3000`

### Option 3: Railway.app (For remote access - NOT RECOMMENDED)

**Note:** Railway deployment has been removed in favor of secure local deployment.

If you need remote access, consider:
- VPN solution (Tailscale, WireGuard)
- Deploy with authentication (see Security section)

Only deploy to Railway if you:
1. Need access from outside your home network
2. Are willing to implement proper authentication
3. Understand the security implications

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

## Security

### Why Local Deployment is More Secure

The app is now configured for local-only deployment, which provides:

- ✅ **No Internet Exposure**: Only accessible on your home network
- ✅ **No Authentication Needed**: Protected by your WiFi password
- ✅ **Credentials Stay Local**: Never transmitted over the internet
- ✅ **No External Attack Surface**: Can't be discovered or attacked from outside
- ✅ **Simple & Secure**: No complex security configuration required

### If You Need Remote Access

#### Best: Run Locally (No Security Needed)

Run the app on your home network using Docker or Node.js on a laptop/NAS/Raspberry Pi:
- No public exposure = no security concerns
- Access via local IP: `http://192.168.1.XXX:3000`
- Simple, secure, and free

#### If You Must Use Railway: Add Authentication

Add HTTP Basic Authentication to protect the app:

1. **Update server.js** to add auth middleware:
   ```javascript
   // Add this near the top of server.js after the requires
   const basicAuth = (req, res, next) => {
       const authHeader = req.headers.authorization;

       if (!authHeader) {
           res.setHeader('WWW-Authenticate', 'Basic');
           return res.status(401).send('Authentication required');
       }

       const credentials = Buffer.from(authHeader.split(' ')[1], 'base64').toString();
       const [username, password] = credentials.split(':');

       if (username === process.env.APP_USERNAME && password === process.env.APP_PASSWORD) {
           next();
       } else {
           res.status(401).send('Invalid credentials');
       }
   };

   // Add before your routes
   app.use(basicAuth);
   ```

2. **Set environment variables in Railway:**
   - `APP_USERNAME`: your_chosen_username
   - `APP_PASSWORD`: your_secure_password

3. **Redeploy the app**

#### Alternative: Use IP Allowlisting

Configure Railway or Cloudflare to only allow access from specific IP addresses (your home IP).

**Cons:** Doesn't work if you have a dynamic IP or want to access from mobile data

#### Alternative: VPN-Only Access

1. Set up a VPN (Tailscale, WireGuard)
2. Deploy app to a private network only accessible via VPN
3. Only accessible when connected to VPN

### Additional Security Recommendations

If exposing your Miniserver to the internet:

1. **Use a VPN** (Wireguard, Tailscale, etc.) instead of port forwarding
2. **Enable authentication** on your Miniserver
3. **Use HTTPS** with a reverse proxy (Nginx, Caddy)
4. Consider using **Loxone's Cloud DNS** feature
5. **Never expose** Miniserver directly to the internet without protection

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
