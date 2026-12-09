---
title: "IA no fluxo de desenvolvimento: se ela só acelera o código, o gargalo muda de lugar"
seoTitle: "IA no fluxo de desenvolvimento: o gargalo muda de lugar"
description: "Colocar IA só na escrita de código não deixa o time mais rápido; empurra a fila para a revisão, o teste e o deploy. O ganho vem de atacar o fluxo inteiro, com o pipeline como juiz."
pubDate: 2026-12-08
lang: pt-br
tags: [ia, engenharia-de-software, ci-cd, observabilidade, fluxo]
image: /blog/ia-no-fluxo-de-desenvolvimento-gargalo/capa.png
imageAlt: "Trace das etapas do fluxo de desenvolvimento: com IA, o span de codar fica curto e o de revisar ganha uma longa fila de espera."
draft: false
---

Escrever código ficou barato. Um agente gera em minutos o que levava uma tarde. A pergunta que pouca gente faz depois disso é simples: **o time entrega mais rápido?**

Muitas vezes, não. E o motivo é velho, bem mais velho que a IA.

## O sistema anda na velocidade da etapa mais lenta

A Teoria das Restrições, do Goldratt, diz que a vazão de um sistema é a vazão do seu gargalo. Acelerar uma etapa que não é o gargalo não muda nada. Acelerar a etapa que vem *antes* do gargalo piora: a fila cresce na frente dele.

O fluxo de entrega de software tem várias etapas:

```text
entender → desenhar → codar → revisar → testar → publicar → observar
```

Quando a IA entra só no "codar", a etapa que já era rápida fica mais rápida ainda. O resultado aparece logo à frente:

- **PRs maiores e mais numerosos.** Gerar 800 linhas custa o mesmo que gerar 80.
- **Fila na revisão.** O revisor continua sendo uma pessoa, com o mesmo número de horas por dia.
- **Revisão rasa.** Diante de um diff enorme, o "LGTM" vira mecanismo de defesa.
- **Mais falhas em produção.** O que não foi revisado de verdade vai ser testado pelo usuário.

Isso não é só intuição. O relatório DORA de 2024 encontrou que, conforme a adoção de IA aumentava, a vazão de entrega caía cerca de 1,5% e a estabilidade, cerca de 7,2%. Uma das explicações discutidas na época foi justamente o tamanho dos lotes: com IA, as mudanças ficam maiores, e mudança grande é mudança arriscada. No relatório de 2025, a relação com a vazão virou positiva, mas a conclusão central ficou mais interessante: a IA funciona como **amplificador**. Ela multiplica o que o time já tem de bom e expõe o que já estava quebrado.

## Onde o gargalo vai parar, etapa por etapa

A pergunta útil não é "onde dá para usar IA?". É "se esta etapa ficar 5 vezes mais rápida, qual vira a próxima fila?".

| Etapa | Se só o código acelera | O que ajuda ali |
| --- | --- | --- |
| Entender | Código rápido para o problema errado | Refinamento com critérios de aceite escritos antes; IA ajudando a encontrar ambiguidade, não a preencher |
| Desenhar | Cada PR traz uma arquitetura nova | Decisões registradas (ADRs) e convenções versionadas que o agente lê como contexto |
| Revisar | Fila e revisão rasa | PRs pequenos por regra; revisão automática como primeira passada; humano revisa intenção e risco, não estilo |
| Testar | Teste gerado que confirma o próprio bug | Testes escritos a partir do critério de aceite; cobertura de comportamento, não de linha |
| Integrar e publicar | Deploy vira evento de risco | Pipeline rápido e confiável; deploy pequeno e frequente; rollback barato |
| Observar | Ninguém sabe se a mudança funcionou | Métrica de negócio e alerta por funcionalidade, definidos junto com o código |

Nenhuma dessas linhas é novidade. A novidade é que, com IA, deixar qualquer uma delas para depois cobra juros bem mais rápido.

## Padrão de código não morre: vira contrato

Já defendi por aqui que os padrões de código feitos para humanos tinham data de validade com a chegada da IA. Revi essa opinião.

O padrão não perde valor; ele muda de leitor. Antes, ele era combinado entre pessoas e cobrado na revisão, no cansaço. Agora ele pode ser **contrato**: escrito em um arquivo que o agente lê antes de gerar (AGENTS.md, CLAUDE.md, regras de projeto), e **conferido pelo pipeline** depois. Lint, testes de arquitetura, validação de contrato de API, verificação de que a métrica nova existe. O que a máquina confere, o revisor humano não precisa caçar no diff.

É aí que o gargalo da revisão se desfaz: não porque alguém revisa mais rápido, mas porque sobra menos para revisar à mão.

## Como apliquei isso num projeto pessoal

Construí em dois dias uma extensão do Chrome que captura candidaturas e vagas de nove plataformas e entrega o texto para skills de IA interpretarem, no lugar de escrever um parser por plataforma. A IA escreveu a maior parte do código. O meu trabalho foi o que vem antes e depois dele:

- **Contexto versionado.** As regras do projeto ficam num CLAUDE.md, cada tarefa recorrente virou uma skill, e as decisões de arquitetura ficam num log datado e imutável, protegido por um hook que impede a IA de reescrever o histórico.
- **Fronteira explícita entre IA e código determinístico.** No segundo dia, tirei da IA a responsabilidade pelo status das candidaturas. Ela gerava custo a cada leitura e criava cópias que divergiam entre si. O status passou a morar num único arquivo, atualizado por regra.

A lição não foi "a IA programa sozinha". Foi que **decidir o que a IA não faz é decisão de arquitetura**, e ela precisa ser revista quando o uso mostra o custo.

Num time anterior, desenhei com outro Staff Engineer um fluxo de desenvolvimento em que agentes passavam a responsabilidade um para o outro ao longo do ciclo, em vez de um único assistente no editor. A ideia era a mesma: cobrir o fluxo, não uma etapa.

## Como saber se o gargalo andou

Se a IA está melhorando o fluxo, isso aparece em número. Se não aparece, é opinião. O que eu acompanharia:

- **Lead time por etapa**, não só o total: quanto tempo o PR fica esperando revisão, esperando o pipeline, esperando o deploy.
- **Tamanho do PR** ao longo do tempo. Se cresce depois da adoção de IA, a fila da revisão vem logo atrás.
- **Taxa de falha de mudança e tempo de recuperação**, as métricas de estabilidade do DORA.
- **Retrabalho**: quanto do código gerado é reescrito ou revertido nas semanas seguintes.

É a mesma ideia de observabilidade que uso em sistemas distribuídos, aplicada ao próprio processo de entrega: não basta o serviço estar no ar, é preciso saber se a jornada inteira funciona.

## Resumindo

A IA que gera precisa de um pipeline que audita e de observabilidade que prova. Colocar IA só na escrita de código é otimizar a etapa que já era a mais rápida, e mandar a conta para quem revisa, testa e opera.

E no seu time: depois que a IA entrou, onde a fila foi parar?

---

**Fontes**

- [Announcing the 2024 DORA report](https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report), Google Cloud.
- [2024 DORA Report](https://www.infoq.com/news/2024/11/2024-dora-report/), InfoQ (discussão sobre tamanho de lote).
- [How are developers using AI? Inside our 2025 DORA report](https://blog.google/technology/developers/dora-report-2025/), Google.
