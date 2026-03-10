<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
  // 使用网站配置
  const { siteConfig } = useSite()

  // 动态设置页面标题
  useHead(() => ({
    title: siteConfig.name,
    meta: [
      { name: 'description', content: siteConfig.description }
    ],
    link: [
      { rel: 'icon', type: 'image/png', href: siteConfig.icon }
    ]
  }))
</script>