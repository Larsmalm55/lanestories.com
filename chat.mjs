// POST /api/chat: ett svar fra Fortelleren eller en figur, strømmet tilbake som enkle SSE-linjer.
// data: {"t":"tekst"} … data: {"ferdig":true,"igjen":n}  eller  data: {"feil":"…"}
import Anthropic from '@anthropic-ai/sdk';
import { MODELL, json, sjekkKode, brukKvote, rens, person, systemPrompt, meldinger } from '../lib/spill.mjs';

const client = new Anthropic(); // leser ANTHROPIC_API_KEY fra miljøet på Netlify

export default async (req) => {
  if (req.method !== 'POST') return json(405, { feil: 'Bare POST.' });
  let b; try { b = await req.json(); } catch { return json(400, { feil: 'Ugyldig forespørsel.' }); }
  const hvem = sjekkKode(b.kode);
  if (!hvem) return json(401, { feil: 'Feil tilgangskode.' });
  const s = rens(b);
  if (s.hvem !== 'forteller' && !person(s, s.hvem)) return json(400, { feil: 'Ukjent figur.' });
  const kvote = await brukKvote(hvem, 'svar');
  if (!kvote.ok) return json(429, { feil: kvote.grunn });

  const [fast, naa] = systemPrompt(s);
  const modell = MODELL();
  const params = {
    model: modell,
    max_tokens: 4000,
    output_config: { effort: 'low' },
    system: [{ type: 'text', text: fast, cache_control: { type: 'ephemeral' } }, { type: 'text', text: naa }],
    messages: meldinger(s),
  };
  // Avslag fra sikkerhetsfilteret: la API-et prøve en annen modell (finnes ikke for Haiku).
  const medReserve = /opus|sonnet|fable/.test(modell);
  const enc = new TextEncoder();
  const body = new ReadableStream({
    async start(c) {
      const send = o => c.enqueue(enc.encode(`data: ${JSON.stringify(o)}\n\n`));
      try {
        const stream = medReserve
          ? client.beta.messages.stream({ ...params, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' })
          : client.messages.stream(params);
        for await (const ev of stream) {
          if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta') send({ t: ev.delta.text });
        }
        const msg = await stream.finalMessage();
        if (msg.stop_reason === 'refusal') send({ feil: 'Fortellingen tok en vending som ikke passer her. Prøv noe annet.' });
        else send({ ferdig: true, igjen: kvote.igjen });
      } catch (e) {
        console.error('chat', e?.status, e?.message);
        send({ feil: e?.status === 429 ? 'Det er travelt på hytta akkurat nå. Prøv igjen om litt.' : 'Fikk ikke svar fra fortelleren.' });
      }
      c.close();
    },
  });
  return new Response(body, { headers: { 'content-type': 'text/event-stream; charset=utf-8', 'cache-control': 'no-cache' } });
};

export const config = { path: '/api/chat' };
