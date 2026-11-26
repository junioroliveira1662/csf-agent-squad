# CSF Agent Squad

Squad de engenharia para o GitHub Copilot. Uma pessoa descreve a entrega e o coordenador delega implementação, testes e revisão a três especialistas. Os quatro perfis vivem em `.github/agents/` e podem ser usados diretamente ao abrir este repositório.

| Perfil | Responsabilidade | Entrega |
| --- | --- | --- |
| `csf-coordenador` | Define o critério de aceite e coordena as delegações | Resumo da mudança, evidências e pendências |
| `csf-desenvolvimento` | Implementa a alteração | Código e lista dos arquivos alterados |
| `csf-qualidade` | Define cenários e executa os testes | Testes, comando e resultado |
| `csf-revisao` | Revisa a implementação e os testes | Achados reproduzíveis ou parecer de revisão |

## Primeira execução

1. Abra a raiz do repositório no VS Code com o GitHub Copilot habilitado. Inicie uma nova conversa e selecione **csf-coordenador** no seletor de agentes.
2. Para usar o terminal, abra o GitHub Copilot CLI nessa mesma pasta com `copilot --agent csf-coordenador`.
3. Envie uma demanda com um critério de aceite. Para a primeira apresentação, use o exemplo abaixo.

## Demo de engenharia

Uma aplicação fictícia exibe o andamento de uma solicitação. A função em `demo/situacao.mjs` já reconhece dois estados. O exercício da squad é acrescentar um terceiro.

> Na demo, faça o código de situação `em_analise` aparecer como “Em análise”. Preserve os rótulos de `recebida` e `concluida` e a resposta padrão para código desconhecido. Delegue a implementação a csf-desenvolvimento, os testes a csf-qualidade e a revisão do diff final a csf-revisao. No fim, mostre os arquivos alterados, o resultado dos testes e o parecer da revisão.

Para conferir o estado inicial ou a entrega, rode na raiz com Node.js 18 ou superior:

```sh
node --test demo/situacao.test.mjs
```

A demo usa o executor de testes do Node.js e arquivos locais. O ponto de partida tem dois testes passando. Ao final, confira se há cobertura explícita de `em_analise` e se os casos anteriores continuam passando.

## Usar em outro projeto

Copie os quatro arquivos `.agent.md` de `.github/agents/` para a mesma pasta no projeto de destino. Abra uma nova sessão do Copilot e selecione o coordenador. A pasta `demo/` serve apenas à apresentação.

[Perfis de agentes no GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/create-custom-agents-for-cli)
