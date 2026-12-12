// Both clients import this module. The local server only serves python/web.
const picks = {
  jonas: {
    warm: { title: "The Intern", note: "Gentle, funny, easy to sink into" },
    anime: { title: "Spy x Family", note: "Bright, one perfect episode" },
  },
  aureya: {
    warm: { title: "Past Lives", note: "Quiet, tender, and hard to forget" },
    anime: { title: "Frieren", note: "A slow, thoughtful adventure" },
  },
};

/** @param {"jonas" | "aureya"} host */
export function tonightFor(host) {
  const { warm, anime } = picks[host];
  return /** @type {const} */ ([
    { id: "feelgood", kicker: "Warm", ...warm },
    { id: "sports", kicker: "Live", title: "A match on", note: "Stay with it while it happens" },
    { id: "anime", kicker: "Anime", ...anime },
    { id: "where", kicker: "Where", title: "Name a title", note: "Hear a sample viewing prompt" },
  ]);
}

/** @param {string} input */
export function matchLine(input) {
  const q = input
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!q) return "fallback";
  if (/\b(animes?|mangas?|ghibli|frieren|spy x|shou?nen)\b/.test(q)) return "anime";
  if (/\b(sports?|futebol|football|soccer|jogo|partida|campeonato|live|ao vivo)\b/.test(q)) return "sports";
  if (/\b(where|onde|which (app|service|platform)|netflix|streaming|assistir|qual (app|servico|plataforma))\b/.test(q)) return "where";
  if (/\b(warm|cozy|feel[- ]good|comedy|funny|gentle|comfort|quente|aconchegante|comedia|engracad[oa]|leve|confort|confortavel)\b/.test(q)) return "feelgood";
  if (/^(hi|hello|hey|oi|ola|e ai|bom dia|boa tarde|boa noite)[!.?,\s]*$/.test(q)) return "greet";
  if (/\b(who are you|quem e voce)\b/.test(q) && q.length < 48) return "greet";
  return "fallback";
}
