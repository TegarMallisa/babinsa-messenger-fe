<template>
  <button
    class="bg-card p-1 font-semibold pl-4 pr-2 h-[44px] text-[16px] rounded-lg border shadow"
    @click="onClick"
  >
    Download
    <Icon name="heroicons:chevron-down" class="h-5 w-5 mr-2 text-muted-foreground" />
  </button>
</template>

<script lang="ts" setup>
import { defineProps } from 'vue';

const props = defineProps<{
  onClick: (event: MouseEvent) => void;
}>();
</script>

