import assert from "node:assert/strict";
import test from "node:test";
import { rotuloDaSituacao } from "./situacao.mjs";

test("mostra os rótulos das situações conhecidas", () => {
  assert.equal(rotuloDaSituacao("recebida"), "Recebida");
  assert.equal(rotuloDaSituacao("concluida"), "Concluída");
});

test("mostra o rótulo padrão para código desconhecido", () => {
  assert.equal(rotuloDaSituacao("outro"), "Situação desconhecida");
});
