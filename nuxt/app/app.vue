<script setup lang="ts">
const count = ref(0);

useHead({
  title: 'Counter',
  htmlAttrs: { lang: 'en' },
});
</script>

<template>
  <main>
    <h1>Counter</h1>
    <p>Count: {{ count }}</p>
    <button type="button" @click="count++">Increment</button>
  </main>
</template>
