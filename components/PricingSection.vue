<template>
  <section id="precos" class="py-20 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
    <div class="container mx-auto px-4">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">{{ $t('pricing.title') }}</h2>
        <p class="text-lg text-slate-600 dark:text-slate-400">{{ $t('pricing.subtitle') }}</p>
      </div>

      <!-- Cartões dos planos -->
      <div class="grid md:grid-cols-3 gap-6 items-stretch max-w-6xl mx-auto">
        <div
          v-for="plan in plans"
          :key="plan.id"
          :class="[
            'p-7 rounded-2xl flex flex-col h-full relative transition-all duration-300',
            plan.popular
              ? 'bg-slate-900 text-white border-2 border-primary shadow-xl md:-translate-y-4 z-10'
              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary/50 shadow-sm hover:shadow-md hover:-translate-y-1'
          ]"
        >
          <div
            v-if="plan.popular"
            class="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-full shadow-md"
          >
            Mais popular
          </div>

          <h3 :class="['text-xl font-bold mb-2', plan.popular ? 'text-white' : 'text-slate-900 dark:text-white']">{{ plan.name }}</h3>
          <p :class="['text-sm mb-5 min-h-[3.75rem]', plan.popular ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400']">{{ plan.target }}</p>

          <div class="flex items-baseline mb-6">
            <span :class="['text-4xl font-bold tabular-nums', plan.popular ? 'text-white' : 'text-slate-900 dark:text-white']">{{ plan.price }}</span>
            <span :class="['text-sm ml-1', plan.popular ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400']">/mês</span>
          </div>

          <dl :class="['grid grid-cols-2 gap-3 mb-4 rounded-xl p-3', plan.popular ? 'bg-white/5' : 'bg-slate-50 dark:bg-slate-900/50']">
            <div>
              <dt :class="['text-[11px] uppercase tracking-wide', plan.popular ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400']">Usuários</dt>
              <dd :class="['text-lg font-bold tabular-nums', plan.popular ? 'text-white' : 'text-slate-900 dark:text-white']">{{ plan.users }}</dd>
            </div>
            <div>
              <dt :class="['text-[11px] uppercase tracking-wide', plan.popular ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400']">Conexões</dt>
              <dd :class="['text-lg font-bold tabular-nums', plan.popular ? 'text-white' : 'text-slate-900 dark:text-white']">{{ plan.connections }}</dd>
            </div>
          </dl>

          <p :class="['text-xs mb-6 flex items-start gap-2', plan.popular ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300']">
            <svg class="w-4 h-4 shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span><strong>Marketplace:</strong> {{ plan.marketplace }}</span>
          </p>

          <p v-if="plan.includesPrevious" :class="['text-xs font-semibold mb-3', plan.popular ? 'text-white' : 'text-slate-900 dark:text-white']">
            Tudo do {{ plan.includesPrevious }}, mais:
          </p>
          <p v-else :class="['text-xs font-semibold mb-3', plan.popular ? 'text-white' : 'text-slate-900 dark:text-white']">
            Inclui:
          </p>

          <ul :class="['space-y-2 mb-8 text-xs flex-grow', plan.popular ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300']">
            <li v-for="item in plan.includes" :key="item" class="flex items-start">
              <svg class="w-3.5 h-3.5 text-green-500 mr-2 mt-px flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>{{ item }}</span>
            </li>
          </ul>

          <a
            :href="plan.signup"
            :class="[
              'block w-full py-3 px-4 font-bold rounded-lg text-center text-sm transition-colors',
              plan.popular
                ? 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/30'
                : 'bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-900 dark:text-white'
            ]"
          >
            Assinar {{ plan.name }}
          </a>
        </div>
      </div>

      <!-- Tabela comparativa -->
      <div class="max-w-6xl mx-auto mt-24">
        <div class="text-center mb-10">
          <h3 class="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3">Compare os planos</h3>
          <p class="text-slate-600 dark:text-slate-400">Todas as funcionalidades, lado a lado.</p>
        </div>

        <div class="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm">
          <table class="w-full min-w-[640px] table-fixed text-sm text-left border-collapse">
            <thead>
              <tr class="border-b border-slate-200 dark:border-slate-700">
                <th scope="col" class="sticky left-0 z-10 bg-white dark:bg-slate-800 py-4 px-5 font-semibold text-slate-500 dark:text-slate-400 w-2/5">
                  Funcionalidade
                </th>
                <th
                  v-for="plan in plans"
                  :key="plan.id"
                  scope="col"
                  :class="['py-4 px-4 text-center w-1/5', plan.popular ? 'bg-primary/5 dark:bg-primary/10' : '']"
                >
                  <span class="block font-bold text-slate-900 dark:text-white">{{ plan.name }}</span>
                  <span class="block text-xs font-normal text-slate-500 dark:text-slate-400 tabular-nums">{{ plan.price }}/mês</span>
                </th>
              </tr>
            </thead>
            <tbody>
              <template v-for="group in comparison" :key="group.title">
                <tr class="bg-slate-50 dark:bg-slate-900/60">
                  <th
                    scope="colgroup"
                    colspan="4"
                    class="sticky left-0 py-3 px-5 text-xs font-bold uppercase tracking-wide text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900/60"
                  >
                    {{ group.title }}
                  </th>
                </tr>
                <tr
                  v-for="row in group.rows"
                  :key="row.label"
                  class="border-t border-slate-100 dark:border-slate-700/60"
                >
                  <th scope="row" class="sticky left-0 z-10 bg-white dark:bg-slate-800 py-3 px-5 font-normal text-slate-700 dark:text-slate-300 align-middle">
                    {{ row.label }}
                  </th>
                  <td
                    v-for="(value, i) in row.values"
                    :key="i"
                    :class="['py-3 px-4 text-center align-middle', plans[i].popular ? 'bg-primary/5 dark:bg-primary/10' : '']"
                  >
                    <svg v-if="value === true" class="w-5 h-5 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" role="img" aria-label="Incluso">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                    <svg v-else-if="value === false" class="w-4 h-4 mx-auto text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" role="img" aria-label="Não incluso">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span v-else class="text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">{{ value }}</span>
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>

        <!-- Barra fixa: nome + CTA de cada plano, visível enquanto rola a tabela -->
        <div class="sticky bottom-0 z-20 mt-3">
          <div class="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-800/95 backdrop-blur shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.25)]">
            <div class="grid grid-cols-3 md:grid-cols-5 items-center">
              <div class="hidden md:block md:col-span-2 py-3 px-5 text-sm font-semibold text-slate-500 dark:text-slate-400">
                Escolha seu plano
              </div>
              <div
                v-for="plan in plans"
                :key="plan.id"
                :class="['py-3 px-2 md:px-4 text-center', plan.popular ? 'bg-primary/5 dark:bg-primary/10' : '']"
              >
                <span class="block text-sm font-bold text-slate-900 dark:text-white leading-tight">{{ plan.name }}</span>
                <span class="block text-[11px] text-slate-500 dark:text-slate-400 tabular-nums mb-2">{{ plan.price }}/mês</span>
                <a
                  :href="plan.signup"
                  :class="[
                    'inline-block w-full max-w-[10rem] py-2 px-2 rounded-lg text-xs font-bold transition-colors',
                    plan.popular
                      ? 'bg-primary hover:bg-primary/90 text-white shadow-md shadow-primary/30'
                      : 'bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100'
                  ]"
                >
                  Assinar
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 'R$597',
    target: 'Equipes pequenas que querem atender e vender com IA, inclusive em marketplace.',
    users: 5,
    connections: 2,
    marketplace: 'Mercado Livre incluso. Outros marketplaces por R$97/mês cada, pelo suporte.',
    includesPrevious: null,
    includes: [
      'Agentes de IA com histórico de atendimentos',
      'Créditos de IA, Treino com IA e Integrações de IA',
      'ChatFlow (chatbot)',
      'Automação de comentários do Instagram',
      'Comunicados',
      'Funil e Kanban, tarefas e agenda',
      'Formulários e catálogo de produtos',
      'Cobranças e avaliações (NPS)',
      'Relatórios',
      'WooCommerce, Nuvemshop e Google Calendar',
      'Meta Ads e Google Ads',
      'Integrações Meta e Grupos do WhatsApp oficial'
    ],
    signup: 'https://app.promp.com.br/signup?plano=1'
  },
  {
    id: 'advance',
    name: 'Advance',
    price: 'R$1.897',
    popular: true,
    target: 'Empresas médias que colocam atendimento, vendas, suporte, RH e logística na Promp.',
    users: 20,
    connections: 10,
    marketplace: 'todos os marketplaces liberados.',
    includesPrevious: 'Starter',
    includes: [
      'Campanhas',
      'Agendamento público',
      'Comentários de redes sociais',
      'RocketChat',
      'Painel de resultados dos agentes de IA',
      'Nota de qualidade do atendimento pela IA',
      'Analista',
      'Protocolos e registro de chamadas',
      'API Externa'
    ],
    signup: 'https://app.promp.com.br/signup?plano=2'
  },
  {
    id: 'prime',
    name: 'Prime',
    price: 'R$2.497',
    target: 'Empresas maiores, com telefonia, várias empresas ou sistemas próprios ligados à Promp.',
    users: 100,
    connections: 30,
    marketplace: 'todos os marketplaces liberados.',
    includesPrevious: 'Advance',
    includes: [
      'Operadores de IA',
      'Relacionamento',
      'Organizações',
      'WaVoIP e WebPhone (SIP)',
      'WhatsApp API oficial pela Dialog 360 e pela Gupshup',
      'Aplicativos personalizados'
    ],
    signup: 'https://app.promp.com.br/signup?plano=3'
  }
]

// true = incluso (ícone), false = não incluso (ícone), string = texto exibido
const Y = true
const N = false
const EXTRA = 'Adicional de R$97/mês, pelo suporte'

const comparison = [
  {
    title: 'Equipe',
    rows: [
      { label: 'Usuários', values: ['5', '20', '100'] },
      { label: 'Conexões', values: ['2', '10', '30'] }
    ]
  },
  {
    title: 'Canais de atendimento',
    rows: [
      { label: 'WhatsApp API oficial', values: [Y, Y, Y] },
      { label: 'WhatsApp API oficial pela Dialog 360', values: [N, N, Y] },
      { label: 'WhatsApp API oficial pela Gupshup', values: [N, N, Y] },
      { label: 'WhatsApp API não oficial', values: [Y, Y, Y] },
      { label: 'Grupos do WhatsApp oficial', values: [Y, Y, Y] },
      { label: 'Instagram (Integrações Meta)', values: [Y, Y, Y] },
      { label: 'Messenger (Integrações Meta)', values: [Y, Y, Y] },
      { label: 'Web chat', values: [Y, Y, Y] },
      { label: 'E-mail', values: [Y, Y, Y] },
      { label: 'Telegram', values: [Y, Y, Y] },
      { label: 'TikTok', values: [N, Y, Y] },
      { label: 'LinkedIn', values: [N, Y, Y] },
      { label: 'YouTube', values: [N, Y, Y] },
      { label: 'Comentários de Redes Sociais', values: [N, Y, Y] },
      { label: 'RocketChat', values: [N, Y, Y] },
      { label: 'WaVoIP', values: [N, N, Y] },
      { label: 'WebPhone (SIP)', values: [N, N, Y] }
    ]
  },
  {
    title: 'Marketplaces',
    rows: [
      { label: 'Mercado Livre', values: ['Incluso', Y, Y] },
      { label: 'Shopee', values: [EXTRA, Y, Y] },
      { label: 'Shein', values: [EXTRA, Y, Y] },
      { label: 'Magalu', values: [EXTRA, Y, Y] },
      { label: 'OLX', values: [EXTRA, Y, Y] }
    ]
  },
  {
    title: 'IA',
    rows: [
      { label: 'Integrações de IA', values: [Y, Y, Y] },
      { label: 'Agentes de IA', values: [Y, Y, Y] },
      { label: 'Agentes de IA: histórico de atendimentos', values: [Y, Y, Y] },
      { label: 'Créditos de IA', values: [Y, Y, Y] },
      { label: 'Treino com IA', values: [Y, Y, Y] },
      { label: 'Agentes de IA: painel de resultados', values: [N, Y, Y] },
      { label: 'Qualidade do atendimento: nota pela IA', values: [N, Y, Y] },
      { label: 'Analista', values: [N, Y, Y] },
      { label: 'Operadores de IA', values: [N, N, Y] }
    ]
  },
  {
    title: 'Automação',
    rows: [
      { label: 'Galeria', values: [Y, Y, Y] },
      { label: 'Mensagens Rápidas', values: [Y, Y, Y] },
      { label: 'ChatFlow (chatbot)', values: [Y, Y, Y] },
      {
        label: 'Automação de comentários do Instagram: quem comenta uma palavra-chave num post ou reel (ex.: comente SIM) recebe na hora, na DM, o conteúdo, link ou cupom que a empresa programou.',
        values: [Y, Y, Y]
      },
      { label: 'Agendamentos', values: [Y, Y, Y] },
      { label: 'Aniversários', values: [Y, Y, Y] },
      { label: 'Comunicados', values: [Y, Y, Y] },
      { label: 'Campanhas', values: [N, Y, Y] }
    ]
  },
  {
    title: 'Vendas',
    rows: [
      { label: 'Funil e Kanban', values: [Y, Y, Y] },
      { label: 'Tarefas', values: [Y, Y, Y] },
      { label: 'Agenda', values: [Y, Y, Y] },
      { label: 'Formulários', values: [Y, Y, Y] },
      { label: 'Catálogo de Produtos', values: [Y, Y, Y] },
      { label: 'Cobranças (pagamentos)', values: [Y, Y, Y] },
      { label: 'Agendamento Público', values: [N, Y, Y] },
      { label: 'Relacionamento', values: [N, N, Y] },
      { label: 'Organizações', values: [N, N, Y] }
    ]
  },
  {
    title: 'Gestão',
    rows: [
      { label: 'Relatórios', values: [Y, Y, Y] },
      { label: 'Avaliações (NPS)', values: [Y, Y, Y] },
      { label: 'Protocolos', values: [N, Y, Y] },
      { label: 'Registro de Chamadas', values: [N, Y, Y] }
    ]
  },
  {
    title: 'Integrações',
    rows: [
      { label: 'WooCommerce', values: [Y, Y, Y] },
      { label: 'Nuvemshop', values: [Y, Y, Y] },
      { label: 'Google Calendar', values: [Y, Y, Y] },
      { label: 'Meta Ads (Facebook e Instagram)', values: [Y, Y, Y] },
      { label: 'Google Ads', values: [Y, Y, Y] },
      { label: 'API Externa', values: [N, Y, Y] },
      { label: 'Aplicativos personalizados', values: [N, N, Y] }
    ]
  }
]
</script>
