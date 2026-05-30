const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('✅ Shopify site checker API is running!');
});

app.get('/check-site', async (req, res) => {
    let siteUrl = req.query.site;

    if (!siteUrl) {
        return res.status(400).json({ error: 'Missing "site" query parameter' });
    }

    siteUrl = siteUrl.replace(/^(https?:|)\/\//, '');
    const baseUrl = `https://${siteUrl}`;
    const productsUrl = `${baseUrl}/products.json?limit=1`;

    try {
        const productsResponse = await axios.get(productsUrl);
        const products = productsResponse.data.products;

        if (!products || products.length === 0) {
            return res.json({ status: 'dead', reason: 'No products found on store.' });
        }

        res.json({ status: 'alive', message: `Successfully connected to ${siteUrl}. Found ${products.length} products.` });

    } catch (error) {
        res.json({ status: 'dead', reason: `Could not reach the site: ${error.message}` });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});