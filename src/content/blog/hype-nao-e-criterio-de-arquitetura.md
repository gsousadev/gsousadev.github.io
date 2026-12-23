---
title: "Hype não é critério: o que usar em cada situação, e quando voltar para o monólito"
seoTitle: "Microsserviços ou monólito modular: quando voltar"
description: "Todo time tem um plano para sair do monólito. Quase nenhum tem um critério para voltar. Um caso real, três casos públicos e os sinais de que é hora de juntar serviços."
pubDate: 2027-01-31
lang: pt-br
tags: [arquitetura, microsservicos, monolito-modular, ddd, sistemas-distribuidos]
draft: true
---

Muito time tem um plano para sair do monólito. Poucos têm um critério para voltar.

Isso diz bastante sobre como tratamos arquitetura: como uma escada. O monólito fica no primeiro degrau, os microsserviços lá em cima, e descer parece fracasso. Só que arquitetura não tem degrau. Tem problema para resolver e custo para pagar.

## Como o hype vira arquitetura

Em geral, a decisão começa com uma empresa admirada. Ela tem centenas de serviços, então o time divide o sistema também. Copia a solução e esquece de conferir se tem o mesmo problema. O Technology Radar da Thoughtworks deu nome a isso, *microservice envy*, e já pedia cautela em 2015.

Depois, o custo chega espalhado: uma chamada de rede que falha aqui, um dado divergente ali, um deploy que precisa esperar outro. Ninguém recebe a conta inteira, então ninguém questiona a decisão.

E, quando alguém questiona, aparece a trava: juntar serviços parece admitir um erro. O time prefere continuar pagando.

## O caso: um domínio só, vários serviços

Numa fintech grande, trabalhei no cadastro de empresas. O serviço principal tinha nascido como "microsserviço" e virado um serviço grande, com outros ligados a ele. A tecnologia já estava defasada em relação ao resto da empresa. E ele ainda consumia e sincronizava dados com o banco original, dos primeiros tempos do produto.

Três problemas vinham dessa divisão:

- **Não havia fonte única da verdade.** Os dados eram replicados entre sistemas. Quando dois discordam, qual está certo?
- **O domínio estava quebrado.** A informação ficava em um lugar e as ações sobre ela, em outro.
- **Havia mais pontos de falha.** O que poderia ser uma chamada de função era uma requisição HTTP, sujeita a timeout, indisponibilidade e repetição.

Era o custo de um sistema distribuído sem o benefício da independência.

Com outros dois Staff Engineers, liderei a arquitetura do novo cadastro. A decisão foi consolidar o domínio em um **monólito modular**: um deploy, módulos com limites definidos por DDD e eventos onde o processamento podia ser assíncrono. Registramos o caminho em 16 ADRs.

"Mas monólito não escala." O desenho foi dimensionado para 500 a 1.000 transações por segundo e validado nessa faixa em teste de carga. Um monólito também roda em várias instâncias. O que ele não faz é escalar cada módulo separadamente, e nós não precisávamos disso.

A migração a partir do legado começou de forma gradual. Saí da empresa antes do fim, então não vou contar aqui um final que não vi.

## O mesmo critério, outra resposta

Antes disso, na mesma empresa, participei da construção de uma plataforma de cobranças feita com microsserviços. Um deles só cuidava da integração com um sistema externo, e isolava o resto da plataforma das regras de lá. Mais tarde, outras unidades de negócio reutilizaram essas peças.

Ali existiam fronteiras de verdade: uma integração com regras próprias e capacidades que interessavam a mais de um consumidor. No cadastro, a fronteira passava pelo meio de um domínio só.

## Quem voltou, e por quê

**Segment (2018).** Juntou mais de 140 serviços em um. Cada destino novo de dados trazia mais um serviço para operar, e três engenheiros passavam a maior parte do tempo mantendo tudo no ar. O próprio relato admite o que se perdeu: um bug em um destino pode derrubar todos.

**Istio (2020).** Uniu os componentes do control plane em um binário. Eles eram lançados juntos, na mesma versão, e quase sempre operados pelo mesmo time. A independência existia no diagrama, não na prática.

**Prime Video (2023).** Uma ferramenta de análise de qualidade de vídeo passou a rodar em um único processo e custou 90% menos. É o caso mais citado e o mais distorcido: foi uma ferramenta, não o Prime Video inteiro, e ela saiu de uma arquitetura serverless. A primeira versão ajudou a validar a ideia; o volume mudou a conta.

Do outro lado, a **Uber** tinha cerca de 2.200 microsserviços críticos em 2020 e não voltou ao monólito. Agrupou os serviços em 70 domínios. A **Shopify** modularizou o monólito sem multiplicar os deploys, e depois contou que isolar um único pacote levou muitos meses.

As respostas são diferentes, mas o trabalho difícil é parecido: **acertar o limite do domínio**. O limite do deploy vem depois.

## O que usar em cada situação

| Opção | Faz sentido quando | Desconfie quando |
| --- | --- | --- |
| **Monólito modular** | O domínio ainda muda muito, ou poucos times cuidam de tudo | Um módulo lê a tabela do outro |
| **Microsserviços** | Times precisam publicar sem esperar uns pelos outros, ou uma parte tem escala, risco ou segurança muito diferentes | Os serviços sempre sobem juntos |
| **Eventos** | Quem produz não precisa da resposta, ou há picos para absorver | O usuário está esperando o resultado na tela |
| **Serverless** | A carga é irregular, ou a ideia ainda está em teste | O volume é alto e constante, com muita troca entre etapas |

As opções se combinam. O cadastro do exemplo era um monólito modular orientado a eventos.

## Quatro sinais de que é hora de juntar

1. **Mudança simples, deploy em cadeia.** Um campo novo exige alterar vários serviços, na ordem certa.
2. **O mesmo dado mora em vários lugares** e, de vez em quando, diverge.
3. **O mesmo time cuida de todos eles.** A separação não dá autonomia a ninguém.
4. **Quando um cai, os outros param.** A falha não fica isolada.

Um sinal sozinho pode ter um conserto mais barato. Três ou quatro no mesmo domínio indicam que a fronteira está no lugar errado.

## Como voltar sem parar tudo

- **Comece pelo domínio, não pelo código.** Juntar repositórios sem rever os limites só troca o problema de lugar.
- **Defina o dono de cada dado** antes de migrar a primeira tela.
- **Migre um fluxo por vez**, com o padrão *strangler fig*, e mantenha os contratos externos estáveis.
- **Proteja os módulos no pipeline.** Sem uma regra automática, o atalho entre módulos aparece na primeira semana apertada.
- **Escreva no ADR o que faria você mudar de ideia.** "Se este módulo precisar escalar sozinho, ele sai." A próxima mudança deixa de parecer derrota.

## E começar separado, para não sofrer depois?

É um bom argumento. Stefan Tilkov defende que dividir um monólito existente é extremamente difícil e que, se o destino são os microsserviços, é melhor começar por eles. Martin Fowler defende o contrário: começar pelo monólito, porque até arquitetos experientes erram os limites no início. Ele mesmo admite que a evidência é pouca.

Fico com o monólito modular como ponto de partida, por um motivo prático: errar um limite entre módulos custa uma refatoração. Errar entre serviços custa uma migração de dados.

## Resumindo

Microsserviço é uma ferramenta para comprar independência. Se o seu sistema precisa dela, o preço vale. Se não precisa, ou deixou de precisar, voltar para o monólito também é evoluir a arquitetura.

Qual serviço do seu sistema você juntaria a outro amanhã, se ninguém fosse chamar isso de retrocesso?

---

**Fontes**

- [Microservice envy](https://www.thoughtworks.com/en-us/radar/techniques/microservice-envy), Thoughtworks Technology Radar.
- [Goodbye Microservices](https://twilio.com/en-us/blog/developers/best-practices/goodbye-microservices), Segment.
- [Introducing istiod: simplifying the control plane](https://istio.io/latest/blog/2020/istiod/), Istio.
- [Prime Video: de serverless para EC2 e ECS](https://www.infoq.com/news/2023/05/prime-ec2-ecs-saves-costs/), InfoQ.
- [Introducing Domain-Oriented Microservice Architecture](https://www.uber.com/en-us/blog/microservice-architecture/), Uber.
- [Deconstructing the Monolith](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity) e [A Packwerk Retrospective](https://shopify.engineering/a-packwerk-retrospective), Shopify.
- [Monolith First](https://www.martinfowler.com/bliki/MonolithFirst.html), Martin Fowler, e [Don't start with a monolith](https://www.martinfowler.com/articles/dont-start-monolith.html), Stefan Tilkov.
