<script setup lang="ts">
const navigation = [
  { label: '首页', to: '/' },
  { label: '关于我们', to: '/about/' },
  { label: '产品服务', to: '/products/' },
  { label: '解决方案', to: '/solutions/' },
  { label: '新闻动态', to: '/news/' }
]
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-[#e7ebe7]/80 bg-[#f7f8f6]/90 backdrop-blur-xl">
    <div class="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-6 md:px-10">
      <NuxtLink to="/" class="flex items-center gap-3" aria-label="企业名称，返回首页">
        <span class="grid h-9 w-9 place-items-center rounded-xl bg-[#203b30] text-sm font-semibold text-white">企</span>
        <span class="text-sm font-semibold tracking-wide text-[#203b30]">企业名称</span>
      </NuxtLink>
      <nav class="hidden items-center gap-8 md:flex" aria-label="主导航">
        <NuxtLink v-for="item in navigation" :key="item.to" :to="item.to" class="text-sm text-[#5e6b64] transition hover:text-[#203b30]">{{ item.label }}</NuxtLink>
      </nav>
      <NuxtLink to="/contact/" class="rounded-full bg-[#203b30] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#315746]">联系我们</NuxtLink>
    </div>
  </header>
</template>
