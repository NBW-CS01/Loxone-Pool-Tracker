const express = require('express');
const path = require('path');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// API endpoint to proxy requests to Loxone
app.post('/api/submit', async (req, res) => {
    try {
        const { pH, chlorine, loxoneHost, username, password } = req.body;

        // Validate inputs
        if (!pH || !chlorine) {
            return res.status(400).json({ error: 'pH and chlorine values are required' });
        }

        if (!loxoneHost) {
            return res.status(400).json({ error: 'Loxone host is not configured' });
        }

        // Prepare auth if provided
        const auth = username && password ? {
            username,
            password
        } : undefined;

        // Send pH value
        const phUrl = `${loxoneHost}/dev/sps/io/pH/${pH}`;
        console.log(`Sending pH to: ${phUrl}`);

        await axios.get(phUrl, {
            auth,
            timeout: 5000,
            validateStatus: (status) => status < 500 // Accept all status codes < 500
        });

        // Send chlorine value
        const chlorineUrl = `${loxoneHost}/dev/sps/io/chlorine/${chlorine}`;
        console.log(`Sending chlorine to: ${chlorineUrl}`);

        await axios.get(chlorineUrl, {
            auth,
            timeout: 5000,
            validateStatus: (status) => status < 500
        });

        // Log success
        console.log(`Successfully sent - pH: ${pH}, Chlorine: ${chlorine}`);

        res.json({
            success: true,
            message: 'Data sent to Loxone',
            data: { pH, chlorine }
        });

    } catch (error) {
        console.error('Error sending to Loxone:', error.message);

        if (error.code === 'ECONNREFUSED') {
            return res.status(503).json({
                error: 'Cannot connect to Loxone Miniserver. Check the URL and network connection.'
            });
        }

        if (error.code === 'ETIMEDOUT') {
            return res.status(504).json({
                error: 'Connection to Loxone timed out. Check the URL and network connection.'
            });
        }

        res.status(500).json({
            error: error.message || 'Failed to send data to Loxone'
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
    console.log(`Pool Data Entry Server running on port ${PORT}`);
    console.log(`Access the app at: http://localhost:${PORT}`);
});
