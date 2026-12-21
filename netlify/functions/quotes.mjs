import { getLiveQuotesPayload } from './_shared.mjs';

export default async (req) => {
  try {
    const url = new URL(req.url);
    const debug = url.searchParams.get('debug') === '1';
    const force = url.searchParams.get('fresh') === '1';
    const payload = await getLiveQuotesPayload({ debug, force });
    const daysParam = Number(url.searchParams.get('days'));
    const body =
      Number.isFinite(daysParam) && daysParam > 0
        ? { ...payload, history: payload.quote ? [payload.quote] : [] }
        : payload;

    return new Response(JSON.stringify(body), {
      status: 200,
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store, no-cache, must-revalidate',
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: 'Upstream unavailable', detail: err?.message || 'Unknown error' }),
      {
        status: 502,
        headers: { 'content-type': 'application/json; charset=utf-8' },
      }
    );
  }
};
