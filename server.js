const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.get('/api/latest', async (req, res) => {
  try {
    const response = await axios.get('http://165.232.170.27:8001/latest');
    const data = response.data;
    res.json({ status: "success", data });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

app.get('/', (req, res) => {
  res.send('✅ API Proxy is running. Go to /api/latest');
});

app.listen(PORT, () => console.log(`Running on port ${PORT}`));