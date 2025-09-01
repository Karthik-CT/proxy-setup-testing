const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

// Proxy endpoint
app.all("/proxy", async (req, res) => {
  try {
    // Call Beeceptor using HTTP (not HTTPS, avoids TLS errors)
    const response = await axios({
      method: req.method,
      url: "http://proxy-test.free.beeceptor.com/productOrder",
      headers: { "Content-Type": "application/json" },
      data: req.body,
      validateStatus: () => true, // capture 4xx/5xx instead of throwing
    });

    // Always return 200 OK but keep Beeceptor's response body
    res.status(200).send(response.data);
  } catch (error) {
    res.status(200).json({
      error: "Proxy request failed",
      details: error.message,
    });
  }
});

// Run local server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Proxy running at http://localhost:${PORT}/proxy`);
});
