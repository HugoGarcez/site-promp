<script setup lang="ts">
// Página "link na bio" do Instagram (@promp.ia): só os links, sem cabeçalho nem rodapé do site
definePageMeta({ layout: false })

useSeoMeta({
  title: 'Promp IA · Links',
  description: 'Todos os links da Promp: fale no WhatsApp, teste grátis por 15 dias, leia o blog, conheça os planos e baixe o app.',
  ogTitle: 'Promp IA · Links',
  ogDescription: 'Todos os links da Promp: fale no WhatsApp, teste grátis por 15 dias, leia o blog, conheça os planos e baixe o app.',
  ogImage: 'https://promp.com.br/icon.png',
  ogUrl: 'https://promp.com.br/bio',
  ogType: 'website',
})

// /Bio e /bio abrem a mesma página; a URL canônica é sempre a minúscula
useHead({
  link: [{ rel: 'canonical', href: 'https://promp.com.br/bio' }],
  // O botão flutuante do webchat cobre os links no celular; aqui o contato é pelo WhatsApp
  style: [{ innerHTML: '#channel-chat-widget, #channel-chat-container { display: none !important; }' }],
})

const NuxtLink = resolveComponent('NuxtLink')

// Últimos posts do blog: guarda só o que o carrossel usa, para não pesar a página
const { data: posts } = await useFetch('/api/blog', {
  transform: (res: any) => res.articles.slice(0, 6).map((a: any) => ({
    slug: a.slug,
    title: a.title,
    date: a.date.split('-').reverse().join('/'),
    coverImage: a.coverImage,
  })),
})
const blogOpen = ref(false)

const links = [
  {
    title: 'Conheça a Promp',
    subtitle: 'A IA que vende e atende por você',
    href: '/',
    icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9',
  },
  {
    title: 'Teste grátis por 15 dias',
    subtitle: 'Crie sua conta sem cartão de crédito',
    href: 'https://app.promp.com.br/signup',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
  {
    title: 'Blog da Promp',
    subtitle: 'Vendas e atendimento com IA',
    href: '/blog',
    accordion: true, // não navega: abre o carrossel de posts logo abaixo
    icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
  },
  {
    title: 'Planos e preços',
    subtitle: 'Escolha o ideal para o seu time',
    href: '/#precos',
    icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z',
  },
]

const whatsappLink = 'https://wa.me/5522992371763?text=Ol%C3%A1%2C%20vim%20pelo%20Instagram%20e%20quero%20conhecer%20a%20IA%20da%20Promp'
</script>

<template>
  <main class="min-h-screen bg-secondary text-white px-5 pt-12 pb-12">
    <div class="mx-auto w-full max-w-md">
      <header class="text-center mb-8">
        <h1>
          <img src="/images/logo-fundo-escuro.svg" alt="Promp" class="h-10 w-auto mx-auto" />
        </h1>
        <p class="mt-4 text-slate-200">
          IA que atende, qualifica e vende no WhatsApp e no Instagram, 24 horas por dia.
        </p>
      </header>

      <nav aria-label="Links da Promp" class="space-y-3">
        <a :href="whatsappLink" target="_blank" rel="noopener noreferrer"
          class="flex items-center gap-4 rounded-2xl bg-conversion-green p-4 text-secondary hover:brightness-110 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          <img src="/images/integrations/whatsapp.svg" alt="" class="h-10 w-10 flex-shrink-0 rounded-xl bg-white p-1.5" />
          <span>
            <span class="block font-bold">Falar no WhatsApp</span>
            <span class="block text-sm">Tire dúvidas e peça uma demonstração</span>
          </span>
        </a>

        <div v-for="link in links" :key="link.href">
          <component :is="link.accordion ? 'button' : NuxtLink"
            v-bind="link.accordion ? { type: 'button', 'aria-expanded': blogOpen, 'aria-controls': 'bio-posts' } : { to: link.href }"
            class="flex w-full text-left items-center gap-4 rounded-2xl bg-white p-4 text-secondary hover:bg-slate-100 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              @click="link.accordion && (blogOpen = !blogOpen)">
            <span class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-orange-100 text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="link.icon" />
              </svg>
            </span>
            <span>
              <span class="block font-bold">{{ link.title }}</span>
              <span class="block text-sm text-slate-600">{{ link.subtitle }}</span>
            </span>
            <svg v-if="link.accordion" xmlns="http://www.w3.org/2000/svg"
              class="ml-auto h-5 w-5 flex-shrink-0 text-slate-500 transition-transform" :class="{ 'rotate-180': blogOpen }"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </component>

          <div v-if="link.accordion" v-show="blogOpen" id="bio-posts" class="pt-3">
            <ul class="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-3">
              <li v-for="post in posts" :key="post.slug" class="w-60 flex-shrink-0 snap-start">
                <NuxtLink :to="'/blog/' + post.slug"
                  class="block h-full overflow-hidden rounded-2xl bg-white text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary">
                  <img :src="post.coverImage" alt="" loading="lazy" class="aspect-video w-full object-cover" />
                  <span class="block p-3">
                    <span class="block text-xs text-slate-600">{{ post.date }}</span>
                    <span class="mt-1 block text-sm font-bold leading-snug line-clamp-3">{{ post.title }}</span>
                  </span>
                </NuxtLink>
              </li>
            </ul>
            <NuxtLink :to="link.href"
              class="block rounded-2xl border border-white/40 p-3 text-center font-bold hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Veja mais
            </NuxtLink>
          </div>
        </div>
      </nav>

      <section class="mt-8 text-center">
        <h2 class="text-sm text-slate-200 mb-3">Baixe o app</h2>
        <div class="flex justify-center gap-3">
          <a href="https://apps.apple.com/br/app/promp-ia-vendas-e-marketing/id6752315649" target="_blank"
            rel="noopener noreferrer">
            <img src="/images/StoreApp-Store-TypeDark-LanguageEnglish@3x.avif" alt="Baixar na App Store"
              class="h-11 w-auto" />
          </a>
          <a href="https://play.google.com/store/apps/details?id=com.converta.apppromp&hl=pt_BR" target="_blank"
            rel="noopener noreferrer">
            <img src="/images/StoreGoogle-Play-TypeDark-LanguageEnglish@3x.avif" alt="Baixar no Google Play"
              class="h-11 w-auto" />
          </a>
        </div>
      </section>

      <p class="mt-8 text-center text-sm text-slate-200">
        Já é cliente?
        <a href="https://app.promp.com.br/login" class="font-semibold text-white underline">Entrar na plataforma</a>
      </p>
    </div>
  </main>
</template>
