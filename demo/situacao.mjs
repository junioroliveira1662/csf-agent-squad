const rotulos = new Map([
  ["recebida", "Recebida"],
  ["concluida", "Concluída"],
]);

export function rotuloDaSituacao(situacao) {
  return rotulos.get(situacao) ?? "Situação desconhecida";
}
