<script setup lang="ts">
import { useData, withBase } from 'vitepress'
const { site } = useData()
</script>

<template>
  <div class="brand">
    <a href="https://www.bilibili.com/video/BV1hMkWzVEXW/" target="_blank" rel="noopener" title="在哔哩哔哩观看原片">
      <img :src="withBase('/window.svg')" width="34" height="34" alt="观看 B 站原片">
    </a>
    <a :href="withBase('/')">{{ site.title }}</a>
  </div>
</template>

<style scoped>
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 100%;
  font-weight: 600;
  white-space: nowrap;
}
.brand a:hover { color: var(--vp-c-brand-1); }
</style>
