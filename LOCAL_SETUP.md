# Local Docker Setup Guide

This guide will help you run the Loxone Pool Tracker locally on your home network using Docker.

## Prerequisites

You need Docker installed on the device you want to run this on (laptop, NAS, Raspberry Pi, etc.).

### Install Docker

**macOS:**
```bash
# Download and install Docker Desktop from:
# https://www.docker.com/products/docker-desktop

# Or use Homebrew:
brew install --cask docker
```

**Windows:**
```bash
# Download and install Docker Desktop from:
# https://www.docker.com/products/docker-desktop
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install docker.io docker-compose
sudo systemctl start docker
sudo systemctl enable docker
```

**Raspberry Pi:**
```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER
# Log out and back in for group changes to take effect
```

## Quick Start

1. **Navigate to the project directory:**
   ```bash
   cd /Users/nickbartonwells/Projects/private/Loxone-Pool-Tracker
   ```

2. **Start the application:**
   ```bash
   docker-compose up -d
   ```

   This will:
   - Build the Docker image
   - Start the container in the background
   - Make the app available on port 3000

3. **Find your local IP address:**

   **macOS/Linux:**
   ```bash
   ifconfig | grep "inet " | grep -v 127.0.0.1
   ```

   **Windows:**
   ```bash
   ipconfig
   ```

   Look for something like `192.168.1.XXX`

4. **Access the app:**
   - From the same device: `http://localhost:3000`
   - From your phone/tablet: `http://192.168.1.XXX:3000` (use your actual IP)

5. **Configure Loxone settings:**
   - Click the ⚙️ icon
   - Enter your Loxone Miniserver URL (e.g., `http://192.168.1.100`)
   - Add username/password if needed
   - Save settings

6. **Bookmark on your phone:**
   - Open the URL on your phone
   - Add to home screen for quick access

## Managing the Application

### View logs:
```bash
docker-compose logs -f
```

### Stop the application:
```bash
docker-compose down
```

### Restart the application:
```bash
docker-compose restart
```

### Update the application (after making code changes):
```bash
docker-compose down
docker-compose up -d --build
```

### Check if it's running:
```bash
docker-compose ps
```

## Accessing from Your Phone

Once the app is running on your laptop/server:

1. Make sure your phone is on the same WiFi network
2. Open your browser and go to: `http://YOUR-LAPTOP-IP:3000`
3. Bookmark it or add to home screen

**Example URLs:**
- `http://192.168.1.150:3000`
- `http://192.168.1.42:3000`

## Troubleshooting

### Can't access from phone

1. Check firewall settings on the device running Docker
2. Ensure both devices are on the same network
3. Verify the app is running: `docker-compose ps`

### Port 3000 already in use

Edit `docker-compose.yml` and change the port:
```yaml
ports:
  - "8080:3000"  # Use 8080 instead
```

Then access at `http://localhost:8080`

### Container won't start

View the logs:
```bash
docker-compose logs
```

### Need to start automatically on boot

The `docker-compose.yml` includes `restart: unless-stopped`, so the container will automatically restart when your device reboots.

## Running on Different Devices

### NAS (Synology, QNAP, etc.)

Most NAS devices have Docker support built-in:
1. Enable Docker from the package manager
2. Upload project files via file browser
3. Use the Docker UI to import the docker-compose.yml

### Raspberry Pi

Perfect for 24/7 operation:
1. Install Raspberry Pi OS
2. Install Docker (see prerequisites above)
3. Clone this repo and run `docker-compose up -d`
4. Use a static IP for your Pi for consistent access

### Always-on Laptop

If you have an old laptop:
1. Install Docker
2. Set power settings to never sleep
3. Run `docker-compose up -d`
4. Access from any device on your network

## Security Benefits of Local Deployment

- ✅ No internet exposure - only accessible on your home network
- ✅ No authentication needed - protected by your WiFi password
- ✅ Credentials stay local - never sent to external servers
- ✅ No hosting costs - completely free
- ✅ Better privacy - all data stays in your home
- ✅ Lower latency - direct communication with Loxone

## Next Steps

1. Test the deployment
2. Bookmark the URL on your phone
3. Remove the Railway deployment (see main README)
4. Enjoy secure, local pool tracking!
