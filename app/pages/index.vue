<script setup lang="ts">
useSeoMeta({
  title: '企业名称｜以专业能力创造长期价值',
  description: '了解企业名称的产品、解决方案与服务。此页面为官网初始化模板，请替换为经确认的企业介绍。',
  ogTitle: '企业名称｜官方网站',
  ogDescription: '企业产品、解决方案与服务介绍。',
  ogType: 'website'
})

const config = useRuntimeConfig()
const canonicalUrl = config.public.siteUrl
  ? new URL('/', String(config.public.siteUrl)).toString()
  : undefined

if (canonicalUrl) {
  useHead({ link: [{ rel: 'canonical', href: canonicalUrl }] })
}

const capabilities = [
  { number: '01', title: '产品与服务', text: '在此介绍企业的核心产品、服务范围与实际价值。' },
  { number: '02', title: '行业解决方案', text: '根据真实业务场景，展示企业如何解决客户问题。' },
  { number: '03', title: '专业支持', text: '补充真实的交付流程、服务能力与客户支持信息。' }
]
</script>

<template>
  <main>
    <section class="relative overflow-hidden border-b border-[#e7ebe7]">
      <div class="absolute -right-24 -top-32 h-[28rem] w-[28rem] rounded-full bg-[#dcebe2] opacity-70 blur-3xl" aria-hidden="true" />
      <div class="relative mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-[1.2fr_0.8fr] md:items-center md:px-10 md:py-32">
        <div>
          <p class="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d7e2da] bg-white/70 px-4 py-2 text-sm text-[#49675a]">
            <span class="h-2 w-2 rounded-full bg-[#5d8d73]" /> 企业官网 · 内容待完善
          </p>
          <h1 class="max-w-3xl text-5xl font-semibold leading-[1.12] tracking-[-0.05em] text-[#17231f] md:text-7xl">
            以专业能力，<br><span class="text-[#628674]">创造长期价值。</span>
          </h1>
          <p class="mt-7 max-w-xl text-lg leading-8 text-[#64716b]">
            这里是企业名称的官方网站。请根据已确认的品牌资料，补充企业介绍、产品服务和客户价值，不要将示例文案作为真实业务信息发布。
          </p>
          <div class="mt-10 flex flex-wrap gap-4">
            <NuxtLink to="/products/" class="rounded-full bg-[#203b30] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#315746]">了解产品与服务 <span aria-hidden="true">↗</span></NuxtLink>
            <NuxtLink to="/about/" class="rounded-full border border-[#cfd8d1] bg-white/70 px-6 py-3.5 text-sm font-medium text-[#273b31] transition hover:bg-white">认识我们</NuxtLink>
          </div>
        </div>
        <div class="relative min-h-72 overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#dcebe2] via-[#edf1e9] to-[#e9e3d6] p-8 shadow-[0_24px_80px_-48px_rgba(37,71,55,0.35)] md:min-h-[25rem] md:p-10">
          <div class="absolute -right-10 top-8 h-56 w-56 rounded-full border border-white/70" aria-hidden="true" />
          <div class="absolute -right-1 top-16 h-40 w-40 rounded-full border border-white/70" aria-hidden="true" />
          <div class="absolute bottom-8 left-8 right-8 rounded-2xl border border-white/70 bg-white/60 p-6 backdrop-blur-sm md:bottom-10 md:left-10 md:right-10">
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#688171]">Our focus</p>
            <p class="mt-3 text-2xl font-medium leading-snug tracking-tight text-[#23372c]">专注真实需求，<br>让每一步都更有价值。</p>
            <p class="mt-4 text-sm leading-6 text-[#68756e]">品牌主张待确认 · 请替换为企业真实内容</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
      <div class="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.18em] text-[#6b8c79]">What we do</p>
          <h2 class="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">让专业，落在每一项服务里。</h2>
        </div>
        <p class="max-w-md leading-7 text-[#69756e]">以下为内容结构示例。请依据实际业务调整板块名称、说明与对应页面链接。</p>
      </div>
      <div class="mt-10 grid gap-4 md:grid-cols-3">
        <article v-for="item in capabilities" :key="item.number" class="rounded-3xl border border-[#e3e8e3] bg-white/70 p-7 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#203b30]/5">
          <span class="text-sm font-medium text-[#7b9987]">{{ item.number }}</span>
          <h3 class="mt-8 text-xl font-semibold">{{ item.title }}</h3>
          <p class="mt-3 leading-7 text-[#69756e]">{{ item.text }}</p>
          <NuxtLink :to="item.number === '01' ? '/products/' : '/solutions/'" class="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#456b56]">了解更多 <span aria-hidden="true">→</span></NuxtLink>
        </article>
      </div>
    </section>

    <section class="bg-[#203b30]">
      <div class="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 text-white md:flex-row md:items-center md:justify-between md:px-10 md:py-20">
        <div>
          <p class="text-sm font-medium tracking-[0.16em] text-[#b8d0c0]">LET'S TALK</p>
          <h2 class="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">期待与您交流。</h2>
          <p class="mt-3 max-w-xl leading-7 text-[#d0ddd4]">联系方式尚未提供。发布前请填写经过确认的企业联系信息。</p>
        </div>
        <NuxtLink to="/contact/" class="inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#203b30] transition hover:bg-[#e8f0eb]">联系企业 <span aria-hidden="true">↗</span></NuxtLink>
      </div>
    </section>
  </main>
</template>
