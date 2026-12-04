<template>
  <footer class="border-t border-[#e3e8e3] bg-[#f1f3ef]">
    <div class="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 md:flex-row md:items-end md:justify-between md:px-10">
      <div>
        <NuxtLink to="/" class="text-sm font-semibold tracking-wide text-[#203b30]">企业名称</NuxtLink>
        <p class="mt-2 text-sm text-[#748078]">企业介绍及品牌主张待补充。</p>
      </div>
      <div class="flex flex-col gap-2 text-sm text-[#748078] md:items-end">
        <NuxtLink to="/contact/" class="hover:text-[#203b30]">联系企业</NuxtLink>
        <p>© {{ new Date().getFullYear() }} 企业名称。请按需补充备案及版权信息。</p>
      </div>
    </div>
  </footer>
</template>
