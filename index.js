require('dotenv').config();

const express = require('express');
const axios = require('axios');

const app = express();
const token = process.env.HUBSPOT_PRIVATE_APP_TOKEN;
const objectType = process.env.HUBSPOT_OBJECT_TYPE;
const port = Number(process.env.PORT || 3000);

if (!token || !objectType) {
  throw new Error('Set HUBSPOT_PRIVATE_APP_TOKEN and HUBSPOT_OBJECT_TYPE in .env');
}

const endpoint = `https://api.hubapi.com/crm/v3/objects/${encodeURIComponent(objectType)}`;
const headers = {
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json',
};

app.set('view engine', 'pug');
app.use(express.static(`${__dirname}/public`));
app.use(express.urlencoded({ extended: false }));

app.get('/', async (_req, res) => {
  try {
    const response = await axios.get(endpoint, {
      headers,
      params: { properties: 'name,status,summary', limit: 100 },
    });
    res.render('homepage', {
      title: 'Integration Projects | HubSpot Practicum',
      records: response.data.results,
    });
  } catch (error) {
    console.error('HubSpot GET failed:', error.response?.status || error.message);
    res.status(502).send('Could not load the integration projects from HubSpot.');
  }
});

app.get('/update-cobj', (_req, res) => {
  res.render('updates', {
    title: 'Update Custom Object Form | Integrating With HubSpot I Practicum',
  });
});

app.post('/update-cobj', async (req, res) => {
  const name = String(req.body.name || '').trim();
  const status = String(req.body.status || '').trim();
  const summary = String(req.body.summary || '').trim();

  if (!name || !status || !summary) {
    return res.status(400).send('Name, status, and summary are required.');
  }

  try {
    await axios.post(endpoint, { properties: { name, status, summary } }, { headers });
    return res.redirect('/');
  } catch (error) {
    console.error('HubSpot POST failed:', error.response?.status || error.message);
    return res.status(502).send('Could not create the integration project in HubSpot.');
  }
});

app.listen(port, () => console.log(`Listening on http://localhost:${port}`));
