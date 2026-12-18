/* global fetch */ // built into Node 18+
// Proxy for PrivatBank exchange rates: their API does not allow
// browser requests from other sites (no CORS), so the frontend asks us.
const PRIVATBANK_URL =
  "https://api.privatbank.ua/p24api/pubinfo?json&exchange&coursid=5";
const CACHE_MS = 60 * 60 * 1000; // PrivatBank limits frequent requests

let cache = { data: null, time: 0 };

const getCurrencies = async (req, res) => {
  if (cache.data && Date.now() - cache.time < CACHE_MS) {
    return res.json(cache.data);
  }
  const response = await fetch(PRIVATBANK_URL);
  if (!response.ok) {
    if (cache.data) return res.json(cache.data);
    return res.status(502).json({ message: "Exchange rates are unavailable" });
  }
  const data = await response.json();
  cache = { data, time: Date.now() };
  res.json(data);
};

module.exports = getCurrencies;
