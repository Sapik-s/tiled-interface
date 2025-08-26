<script setup lang="ts">
defineProps({
  size: {
    type: Number,
    default: 15,
  }
});
</script>

<template>
  <svg xmlns="http://www.w3.org/2000/svg" :width="size" :height="size" viewBox="0 0 15 15" fill="none">
    <path d="M7.29175 0.698364V14.1984" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M0.543945 7.44836H14.0397" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
</template>
