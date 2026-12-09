---
title: "Métrica de negócio não nasce no dashboard: nasce no refinamento"
description: "Quando ninguém define no refinamento como saber se a funcionalidade funcionou, quem decide é o time técnico, depois do deploy, com o que tiver à mão. O resultado são métricas de negócio pobres. A solução é mapear as métricas N3 antes do código, com produto e engenharia juntos."
pubDate: 2026-12-09
lang: pt-br
tags: [observabilidade, ddd, produto, refinamento, metricas]
image: /blog/metricas-de-negocio-nascem-no-refinamento/capa.png
imageAlt: "Duas colunas: à esquerda, um dashboard de negócio feito depois do deploy só com requests por minuto e taxa de erro; à direita, um mapa de métricas feito no refinamento, com pergunta de negócio, indicador e decisão."
draft: false
---

Abra o dashboard "de negócio" de um time qualquer e veja o que tem lá. Muitas vezes, você vai encontrar requests por minuto, taxa de erro do endpoint principal e, com sorte, um contador de pedidos criados. Tudo correto. E quase nada que ajude alguém a decidir alguma coisa sobre o produto.

Isso não acontece por falta de competência. É uma questão de **momento**: a métrica de negócio foi pensada na hora errada, pela parte errada do time.

## Três perguntas, três níveis

Gosto de separar a observabilidade de um domínio em três níveis, cada um respondendo a uma pergunta:

| Nível | Pergunta | Exemplos |
| --- | --- | --- |
| **N1 · Técnico** | Está de pé e saudável? | Disponibilidade, latência, taxa de erro |
| **N2 · Funcionalidade** | As capacidades funcionam? | Taxa de sucesso da autorização de pagamento |
| **N3 · Negócio** | O domínio está entregando valor? | Conversão do checkout, recusa de pagamento |

O N1 e o N2 saem de convenção técnica. Toda API tem latência; toda funcionalidade crítica tem uma taxa de sucesso. Um time de engenharia sozinho consegue montar os dois, e montar bem.

O N3 é diferente. "O checkout está entregando valor?" só tem resposta se alguém disser **o que é valor** para aquele checkout. Conversão de quê para quê, em que janela, comparada com o quê. Essa definição não está no código. Está na cabeça de produto, de operações, de quem vai usar o número para tomar uma decisão.

## O que acontece quando o N3 fica para depois

O fluxo comum é este: a funcionalidade é refinada, desenvolvida e publicada. Depois do deploy, alguém lembra que "precisa de um dashboard". Quem sobra para fazer é o time técnico, que mede o que conhece:

- **Volume técnico com nome de negócio.** "Pedidos por minuto" que na verdade são chamadas ao `POST /orders`, incluindo as que falharam e as repetidas.
- **Métrica sem decisão.** Um gráfico que ninguém sabe o que fazer se cair pela metade.
- **Métrica de vaidade.** Total acumulado de cadastros, que só cresce e nunca dispara um alerta.
- **Definição implícita.** Dois dashboards mostram "conversão" com valores diferentes, porque cada um escolheu um denominador.
- **Instrumentação que não existe.** O evento que mostraria a desistência na etapa 3 nunca foi emitido, e agora o card "adicionar métrica" fica no fim do backlog.

O custo mais caro não aparece no dashboard: é a **falha silenciosa**. O N1 está verde, o N2 está verde, todas as respostas são HTTP 200 sem erro técnico, e ainda assim ninguém conclui a compra. Só uma métrica de negócio bem definida pega esse tipo de problema, e só define essa métrica quem sabe o que o negócio espera.

## A proposta: tratar a métrica como requisito

A mudança é simples de enunciar:

> Uma funcionalidade só está refinada quando o time sabe **como vai saber se ela funcionou**.

Na prática, são dois momentos.

### No refinamento de negócio: o quê

Produto e engenharia juntos, e de preferência quem vai olhar o número no dia a dia. Uma conversa curta, guiada por poucas perguntas:

1. O que esta funcionalidade deve mudar para o cliente ou para o negócio?
2. Que perguntas alguém vai fazer na semana depois do lançamento?
3. Em que etapas da jornada o cliente pode desistir ou falhar?
4. Que número responde a cada pergunta? Com numerador, denominador e janela.
5. **Se esse número cair pela metade amanhã, o que alguém faz?**

A quinta pergunta é o filtro. Se ninguém faria nada, o indicador não entra. Ela elimina métrica de vaidade antes que vire painel.

O resultado é uma tabela pequena, o **mapa de métricas N3**. Um exemplo fictício, para uma funcionalidade de parcelamento no checkout de um e-commerce:

| Pergunta de negócio | Indicador | Definição | Decisão que habilita |
| --- | --- | --- | --- |
| Os clientes estão usando o parcelamento? | Adesão ao parcelamento | pedidos parcelados / pedidos com cartão, por dia | Rever a exibição da opção se a adesão for baixa |
| O parcelamento aumenta a conversão dos carrinhos altos? | Conversão por faixa de valor | concluídos / iniciados, por hora, por faixa | Manter, ajustar ou desligar a funcionalidade |
| O parcelamento aumenta a recusa? | Recusa de pagamento parcelado | recusados / tentativas parceladas | Acionar o time e o gateway se divergir |

O que **não** entrou também diz muito: "chamadas ao endpoint de simulação de parcelas" é útil, mas é N2. Não responde a nenhuma pergunta de negócio.

### No refinamento técnico: onde e como

Com o mapa na mão, a engenharia decide onde cada fato acontece no código. De preferência no **evento de domínio** (`PedidoCriado`, `PagamentoRecusado`), e não no handler HTTP. Emitir a métrica a partir do evento mantém o N3 alinhado ao modelo e o protege de refatorações de rota.

É também aqui que entram as decisões que só o time técnico pode tomar: nome e tipo da métrica, cardinalidade das dimensões (faixa de valor, sim; ID do cliente, nunca), quais indicadores viram alerta e quais só aparecem no dashboard, e qual funcionalidade do N2 o time olha primeiro quando um indicador do N3 cai.

E um detalhe que faz toda a diferença: as tarefas de instrumentação entram **na mesma história** da funcionalidade, com critério de aceite. Não num card separado "para depois".

## Definição de pronto

Se o time usa Definition of Ready e Definition of Done, poucas linhas resolvem:

- **Ready:** cada métrica N3 nova tem definição, evento de origem e a decisão que habilita; produto validou os nomes.
- **Done:** métricas visíveis em produção com os nomes do mapa; painéis e alertas criados; primeira leitura feita com produto ("o número faz sentido?"); data marcada para revisar se a métrica serviu.

A última linha é a que mais falta. Métrica também tem ciclo de vida: depois de duas a quatro semanas, ela ajudou alguém a decidir alguma coisa? Se não, ajustar ou remover também é resultado.

## Por que isso é sobre domínio, e não só sobre observabilidade

Quando o time não consegue dizer em que ponto do código o fato de negócio acontece, raramente é um problema de instrumentação. Normalmente é um problema de modelagem: o evento de domínio não existe, ou existe com outro nome em cada serviço. Mapear métricas no refinamento acaba sendo um ótimo teste da linguagem ubíqua do time. Se produto e engenharia não chegam a um acordo sobre o que é um "pedido concluído", o dashboard é o menor dos problemas.

## Onde isso está documentado

Esse modelo de três níveis vem de um framework de observabilidade orientada a domínio que criei numa fintech grande e que agora estou reescrevendo do zero como projeto aberto, o **Do11y**. O fluxo completo, com o roteiro do refinamento, o template do mapa de métricas e os anti-padrões, está na documentação: [Observabilidade no fluxo de desenvolvimento](https://gsousadev.github.io/domaino11y/fluxo/).

No seu time, quem define as métricas de negócio, e em que momento?
