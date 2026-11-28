// POST /api/bilde: lager et bilde av øyeblikket. Språkmodellen skriver en engelsk bildeprompt ut fra
// de siste linjene (og avviser det som ikke passer), så lager fal.ai bildet med sikkerhetsfilteret på.
import Anthropic from '@anthropic-ai/sdk';
import { MODELL, json, sjekkKode, brukKvote, rens, bildeGrunnlag } from '../lib/spill.mjs';

const client = new Anthropic();

export default async (req) => {
  if (req.method !== 'POST') return json(405, { feil: 'Bare POST.' });
  if (!process.env.FAL_KEY) return json(503, { feil: 'Bilder er ikke slått på ennå.' });
  let b; try { b = await req.json(); } catch { return json(400, { feil: 'Ugyldig forespørsel.' }); }
  const hvem = sjekkKode(b.kode);
  if (!hvem) return json(401, { feil: 'Feil tilgangskode.' });
  const s = rens(b);
  const kvote = await brukKvote(hvem, 'bilde');
  if (!kvote.ok) return json(429, { feil: kvote.grunn });

  const siste = s.logg.slice(-8).map(e => e.tekst).join('\n');
  let prompt = '';
  try {
    const msg = await client.messages.create({
      model: MODELL(), max_tokens: 2000, output_config: { effort: 'low' },
      system: `You write one prompt for an image model that shows the current moment in a cosy Norwegian cabin story, seen from the player's eyes (the player is not in the picture). Use the setting and the people given; describe each visible person by appearance only, never by name. Natural, photographic, warm, realistic. All people are adults and fully clothed; no nudity, no sexual content, no gore, no weapons pointed at anyone, no text in the image. If the moment cannot be shown within these rules, show the landscape and the cabin instead. Reply with the prompt only, in English, at most 80 words.`,
      messages: [{ role: 'user', content: `${bildeGrunnlag(s)}\n\nWhat just happened (Norwegian):\n${siste || 'The player has just arrived at the cabin.'}` }],
    });
    if (msg.stop_reason === 'refusal') return json(422, { feil: 'Det øyeblikket kan ikke bli et bilde.' });
    prompt = msg.content.filter(c => c.type === 'text').map(c => c.text).join(' ').trim();
  } catch (e) {
    console.error('bildeprompt', e?.status, e?.message);
    return json(502, { feil: 'Klarte ikke å beskrive bildet.' });
  }

  try {
    const r = await fetch(`https://fal.run/${process.env.BILDE_MODELL || 'fal-ai/flux/schnell'}`, {
      method: 'POST',
      headers: { Authorization: `Key ${process.env.FAL_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({ prompt, image_size: 'landscape_4_3', num_images: 1, enable_safety_checker: true }),
    });
    if (!r.ok) { console.error('fal', r.status, (await r.text()).slice(0, 300)); return json(502, { feil: 'Bildemaskinen svarte ikke.' }); }
    const d = await r.json();
    if (d.has_nsfw_concepts?.[0]) return json(422, { feil: 'Bildet ble stoppet av filteret.' });
    const url = d.images?.[0]?.url;
    if (!url) return json(502, { feil: 'Fikk ikke noe bilde.' });
    return json(200, { url, prompt, igjen: kvote.igjen });
  } catch (e) {
    console.error('fal', e?.message);
    return json(502, { feil: 'Bildemaskinen svarte ikke.' });
  }
};

export const config = { path: '/api/bilde' };
