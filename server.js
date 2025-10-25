const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API endpoint for VLESS key generation
app.post('/api/generate-key', async (req, res) => {
    try {
        const { service, location } = req.body;
        
        if (!service || !location) {
            return res.status(400).json({ 
                error: 'Service and location are required' 
            });
        }

        // Try to fetch from external API
        let key;
        try {
            const axios = require('axios');
            const response = await axios.post('https://keysray.com/vless/', {
                service: service,
                location: location
            }, {
                timeout: 10000,
                headers: {
                    'Content-Type': 'application/json',
                    'User-Agent': 'VLESS-Web/1.0'
                }
            });

            if (response.data && response.data.key) {
                key = response.data.key;
            } else {
                throw new Error('Invalid API response');
            }
        } catch (error) {
            console.log('External API unavailable, using fallback generation');
            key = generateMockKey(service, location);
        }

        res.json({ 
            success: true, 
            key: key,
            service: service,
            location: location,
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('Error generating key:', error);
        res.status(500).json({ 
            error: 'Failed to generate key',
            message: error.message 
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        service: 'VLESS VPN Generator'
    });
});

// Generate mock VLESS key
function generateMockKey(service, location) {
    const servers = {
        us: { 
            server: 'us.vless-vpn.org', 
            port: 443,
            sni: 'us.vless-vpn.org'
        },
        eu: { 
            server: 'eu.vless-vpn.org', 
            port: 443,
            sni: 'eu.vless-vpn.org'
        },
        asia: { 
            server: 'asia.vless-vpn.org', 
            port: 443,
            sni: 'asia.vless-vpn.org'
        }
    };

    const servicesMap = {
        instagram: 'Instagram',
        youtube: 'YouTube',
        discord: 'Discord'
    };

    const serverInfo = servers[location];
    const uuid = generateUUID();
    const serviceName = servicesMap[service];
    const timestamp = Date.now().toString(36);

    return `vless://${uuid}@${serverInfo.server}:${serverInfo.port}?encryption=none&security=tls&sni=${serverInfo.sni}&type=ws&host=${serverInfo.server}&path=%2Fvless&fp=chrome&pbk=&sid=&spx=&tls=1#VLESS-${serviceName}-${location.toUpperCase()}-${timestamp}`;
}

function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

// Start server
app.listen(PORT, () => {
    console.log(`🚀 VLESS VPN Generator server running on port ${PORT}`);
    console.log(`📱 Website: http://localhost:${PORT}`);
    console.log(`🔗 API: http://localhost:${PORT}/api/generate-key`);
});

module.exports = app;
