// A carreira como um trace distribuído. Fonte dos fatos: carreira/versoes/2026-11-26-mercado.md
// (repositório de carreira). Só fatos do currículo mestre; nada de métrica nova aqui.

export type Servico = 'inicio' | 'tradeup' | 'picpay' | 'xp' | 'formacao';

export type Evento = { titulo: string; texto: string };

export type Span = {
  id: string;
  nome: string; // empresa ou instituição
  papel: string; // cargo ou curso
  inicio: string; // AAAA-MM
  fim: string; // AAAA-MM
  emAndamento?: boolean;
  servico: Servico;
  pai?: string;
  contexto?: string;
  atributos?: Record<string, string>;
  eventos?: Evento[];
};

export const AGORA = '2026-11';
export const EIXO = { inicio: '2015-01', fim: '2027-06' };

export const SPANS: Span[] = [
  {
    id: 'uninove', nome: 'UNINOVE', papel: 'Análise e Desenvolvimento de Sistemas',
    inicio: '2015-01', fim: '2018-12', servico: 'formacao',
    contexto: 'Universidade Nove de Julho',
  },
  {
    id: 'sansuy', nome: 'Sansuy S.A.', papel: 'Full Stack Developer',
    inicio: '2015-03', fim: '2016-06', servico: 'inicio',
    atributos: { stack: 'php, codeigniter' },
    eventos: [{ titulo: 'Único desenvolvedor dos canais digitais', texto: 'primeiro e-commerce da indústria em PHP (CodeIgniter), MVC e SEO.' }],
  },
  {
    id: 'activa', nome: 'Activa Design', papel: 'Full Stack Developer',
    inicio: '2016-08', fim: '2018-02', servico: 'inicio',
    atributos: { stack: 'php, wordpress' },
    eventos: [{ titulo: 'Sistemas sob medida para clientes corporativos', texto: 'módulos e integrações em PHP, além dos plugins do WordPress, para clientes da agência.' }],
  },
  {
    id: 'digifair', nome: 'Digifair365', papel: 'Full Stack Developer',
    inicio: '2018-08', fim: '2019-06', servico: 'inicio',
    atributos: { times: 'brasil, israel, londres' },
    eventos: [{ titulo: 'Plataforma B2B global do setor têxtil', texto: 'equipes no Brasil, em Israel e em Londres; servidores e deploys na DigitalOcean, sistemas web e SEO.' }],
  },
  {
    id: 'tradeup', nome: 'TradeUp Group', papel: 'Telecom e varejo',
    inicio: '2019-07', fim: '2021-10', servico: 'tradeup',
    contexto: 'Barueri, SP. Sistemas de venda e atendimento para telecom e varejo.',
  },
  {
    id: 'tradeup-se', pai: 'tradeup', nome: 'TradeUp Group', papel: 'Software Engineer',
    inicio: '2019-07', fim: '2021-01', servico: 'tradeup',
    eventos: [{ titulo: 'Sistemas para operadoras de telefonia', texto: 'desenvolvi sistemas de venda, gestão comercial e abertura de chamados para Claro, TIM e Nextel, com APIs e integrações entre parceiros (PHP, MySQL, JavaScript/TypeScript e AWS).' }],
  },
  {
    id: 'tradeup-tl', pai: 'tradeup', nome: 'TradeUp Group', papel: 'Tech Lead | Sênior SWE',
    inicio: '2021-01', fim: '2021-10', servico: 'tradeup',
    atributos: { time: '2 devs' },
    eventos: [
      { titulo: 'Área de sustentação criada do zero', texto: 'escolhido pela liderança, separei a sustentação da squad de produto e liderei 2 desenvolvedores em incidentes, causa raiz e integrações críticas de clientes como Claro, TIM e Casas Bahia.' },
      { titulo: 'Padrões de código e de solução', texto: 'defini padrões em PHP, MySQL, AWS e TypeScript e traduzi fluxos comerciais de clientes e parceiros em especificações de sistema.' },
    ],
  },
  {
    id: 'picpay', nome: 'PicPay', papel: 'PIX PJ e Banking PJ',
    inicio: '2021-10', fim: '2026-05', servico: 'picpay',
    contexto: 'Remoto. Sistemas críticos, regulados e de alta escala.',
  },
  {
    id: 'picpay-se', pai: 'picpay', nome: 'PicPay', papel: 'Software Engineer',
    inicio: '2021-10', fim: '2022-02', servico: 'picpay',
    atributos: { stack: 'php hyperf, kafka, mysql, aws, k8s' },
    eventos: [{ titulo: 'Primeiro estudo de QR Code PIX dinâmico da empresa', texto: 'conduzi, ainda como pleno, a análise das especificações do Banco Central e desenvolvi os primeiros serviços em PHP (Hyperf/Swoole), Kafka e MySQL sobre AWS e Kubernetes.' }],
  },
  {
    id: 'picpay-tl', pai: 'picpay', nome: 'PicPay', papel: 'Tech Lead | Sênior SWE',
    inicio: '2022-02', fim: '2024-06', servico: 'picpay',
    atributos: { time: '6 engenheiros', promocoes: '3 em 4 meses' },
    eventos: [
      { titulo: 'Primeira plataforma de cobranças com QR Code PIX dinâmico da empresa', texto: 'liderei a construção como sênior e depois como Tech Lead de 6 engenheiros; microsserviços e camada anticorrupção reutilizados por outras unidades de negócio.' },
      { titulo: 'Um dos primeiros produtos PJ com receita direta', texto: 'projetei o motor de tarifação de recebimentos PIX PJ, com regras de isenção, hierarquia e customização por cliente, integrado ao sistema central de PIX.' },
      { titulo: '3 promoções em 4 meses', texto: 'assumi também a gestão de pessoas após uma sequência de trocas de gestores e estabilizei o time com 1:1s estruturados e planos individuais de desenvolvimento.' },
    ],
  },
  {
    id: 'picpay-staff', pai: 'picpay', nome: 'PicPay', papel: 'Staff Software Engineer',
    inicio: '2024-06', fim: '2026-05', servico: 'picpay',
    atributos: { squads: '~24', adrs: '16', tps: '500–1.000' },
    eventos: [
      { titulo: 'Cultura de observabilidade em cerca de 24 squads', texto: 'criei o Watchtower, com dashboards, alertas e runbooks por domínio, e o difundi em tech talks internas; montar um dashboard caiu de cerca de 10 para 2 dias.' },
      { titulo: 'Adoção medida e automatizada', texto: 'desenvolvi uma ferramenta que audita, via API do Dynatrace, os artefatos de cada time no padrão do Watchtower, e skills de IA que geram dashboards e alertas nesse padrão.' },
      { titulo: 'Novo onboarding PJ, decidido em 16 ADRs', texto: 'liderei, com outros 2 Staff Engineers, a arquitetura de um monólito modular (DDD e Clean Architecture) orientado a eventos (Kafka), dimensionado para 500 a 1.000 TPS e validado em carga.' },
      { titulo: 'Cobranças PIX abertas a parceiros', texto: 'evoluí a plataforma para um SaaS externo (PIX Connect), integrado a parceiros de TEF e ERP como Fiserv, TOTVS e Shipay, com reforço de segurança na conexão, e integrei o QR Code dinâmico ao motor de tarifação.' },
      { titulo: 'Padrões e pessoas além do time', texto: 'propus o padrão de métricas OpenTelemetry da empresa (Semantic Conventions) e estruturei as entrevistas de System Design da tribo, com uma rubrica de 6 dimensões.' },
    ],
  },
  {
    id: 'mba', nome: 'Full Cycle', papel: 'MBA em Arquitetura de Software',
    inicio: '2025-02', fim: '2027-03', emAndamento: true, servico: 'formacao',
    contexto: 'Faculdade Full Cycle de Tecnologia. MBA em Arquitetura de Software e Soluções, em andamento.',
  },
  {
    id: 'xp', nome: 'XP Inc.', papel: 'Engineering Manager',
    inicio: '2026-06', fim: '2026-11', servico: 'xp',
    contexto: 'Híbrido. BU de Cartões, squads de Gestão de Gastos e de Crédito e Cobrança.',
    atributos: { time: '8 engenheiros' },
    eventos: [
      { titulo: 'Caminho claro para incidentes em um time majoritariamente júnior', texto: 'criei e documentei o framework do plantonista da sprint, com triagem, prioridade pelo prazo do SLA e acionamento de times parceiros.' },
      { titulo: 'Base para métricas de fluxo', texto: 'implantei o registro disciplinado do trabalho (pontos, horas e status), estruturei um refinamento de mais qualidade e retomei a retrospectiva como rito de melhoria contínua.' },
      { titulo: 'Gestão de 8 engenheiros', texto: 'conduzi 1:1s, feedbacks e planos de desenvolvimento.' },
    ],
  },
];

const meses = (ym: string) => {
  const [a, m] = ym.split('-').map(Number);
  return a * 12 + (m - 1);
};

export const TOTAL = meses(EIXO.fim) - meses(EIXO.inicio);
export const pos = (ym: string) => ((meses(ym) - meses(EIXO.inicio)) / TOTAL) * 100;

export const duracao = (ini: string, fim: string) => {
  const d = meses(fim) - meses(ini);
  const a = Math.floor(d / 12);
  const m = d % 12;
  return [a && `${a}a`, m && `${m}m`].filter(Boolean).join(' ') || '<1m';
};

export const mesAno = (ym: string) => {
  const [a, m] = ym.split('-');
  return `${m}/${a}`;
};

export const ANOS_TICKS = [2015, 2017, 2019, 2021, 2023, 2025, 2027];
