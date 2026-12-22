import { getLiveQuotesPayload } from '../netlify/functions/_shared.mjs';

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.status(405).send('Method Not Allowed');
    return;
  }

  try {
    const url = new URL(req.url || '/api/quotes', `https://${req.headers.host || 'localhost'}`);
    const debug = url.searchParams.get('debug') === '1';
    const force = url.searchParams.get('fresh') === '1';
    const payload = await getLiveQuotesPayload({ debug, force });
    const daysParam = Number(url.searchParams.get('days'));
    const body =
      Number.isFinite(daysParam) && daysParam > 0
        ? { ...payload, history: payload.quote ? [payload.quote] : [] }
        : payload;

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.status(200).send(JSON.stringify(body));
  } catch (err) {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res
      .status(502)
      .send(JSON.stringify({ error: 'Upstream unavailable', detail: err?.message || 'Unknown error' }));
  }
}
