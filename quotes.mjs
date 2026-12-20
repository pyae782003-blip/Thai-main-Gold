import { getLiveQuotesPayload } from './_shared.mjs';

export default async (req) => {
  try {
    const url = new URL(req.url);
    const payload = await getLiveQuotesPayload();
    const daysParam = Number(url.searchParams.get('days'));
    const body =
      Number.isFinite(daysParam) && daysParam > 0
        ? { ...payload, history: payload.quote ? [payload.quote] : [] }
        : payload;

    return new Response(JSON.stringify(body), {
      status: 200,
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'public, max-age=0, s-maxage=30',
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
