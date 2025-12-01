const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 4000;

app.all('/*', async (req, res) => {
    const host = 'ramen-api.dev';
    const targetUrl = `https://${host}${req.url}`;
    
    console.log('Proxy request to:', targetUrl);
    
    try {
        const response = await fetch(targetUrl, {
            method: req.method,
            headers: {
                ...req.headers,
                'Host': host,
            },
            body: ['GET', 'HEAD'].includes(req.method) ? null : JSON.stringify(req.body)
        });
        
        const data = await response.text();
        res.status(response.status).send(data);
        
    } catch (err) {
        console.error('プロキシエラー:', err.message);
        res.status(500).send('プロキシリクエストに失敗しました');
    }
});

app.listen(PORT, () => {
    console.log(`Server running on PORT:${PORT}`);
});