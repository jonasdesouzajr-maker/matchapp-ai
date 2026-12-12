import assert from "node:assert/strict";
import test from "node:test";
import { LINES, PROMPTS, matchLine, speechLanguage, tonightFor } from "./lines.ts";

test("matchLine understands Portuguese intents", () => {
  assert.equal(matchLine("oi"), "greet");
  assert.equal(matchLine("Olá, quem é você?"), "greet");
  assert.equal(matchLine("quero ver futebol ao vivo"), "sports");
  assert.equal(matchLine("onde passa isso"), "where");
  assert.equal(matchLine("um anime leve hoje"), "anime");
  assert.equal(matchLine("algo aconchegante"), "feelgood");
  assert.equal(matchLine("something warm"), "feelgood");
});

test("speechLanguage keeps Portuguese listeners on pt-BR", () => {
  assert.equal(speechLanguage("pt-BR"), "pt-BR");
  assert.equal(speechLanguage("pt"), "pt-BR");
  assert.equal(speechLanguage("en-US"), "en-US");
  assert.equal(speechLanguage(""), "en-US");
});

test("both companions use the same English and Portuguese intent rules", () => {
  assert.equal(matchLine("boa   tarde!"), "greet");
  assert.equal(matchLine("queria uma comédia engraçada"), "feelgood");
  assert.equal(matchLine("qual serviço?"), "where");
  assert.equal(matchLine("campeonato"), "sports");
  assert.equal(matchLine("feel-good"), "feelgood");
  assert.equal(matchLine("shounen"), "anime");
  assert.equal(matchLine("Which apple?"), "fallback");
  assert.equal(matchLine("Me animei com o filme"), "fallback");
  assert.equal(matchLine("  "), "fallback");
  for (const { label, id } of PROMPTS) assert.equal(matchLine(label), id);
});

for (const host of ["jonas", "aureya"] as const) {
  test(`${host} cards agree with the selected host's recordings`, () => {
    const cards = tonightFor(host);
    assert.deepEqual(cards.map((card) => card.id), PROMPTS.map((prompt) => prompt.id));
    for (const card of cards) {
      const line = LINES[host][card.id];
      assert.ok(line.audio.startsWith(`/voice/${host}/`));
      if (card.id === "feelgood" || card.id === "anime") {
        assert.ok(line.caption.includes(card.title), card.title);
      }
    }
  });
}
