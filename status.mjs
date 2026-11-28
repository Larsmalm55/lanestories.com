// GET /api/status?kode=…: sjekker koden og sier om bilder er slått på.
import { json, sjekkKode } from '../lib/spill.mjs';
export default async (req) => {
  const kode = new URL(req.url).searchParams.get('kode');
  if (!sjekkKode(kode)) return json(401, { ok: false, feil: 'Feil tilgangskode.' });
  return json(200, { ok: true, bilder: !!process.env.FAL_KEY });
};
export const config = { path: '/api/status' };
