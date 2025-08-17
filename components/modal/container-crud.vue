<template>
    <div v-if="show" class="fixed inset-0 flex items-center justify-center z-50">
      <div class="bg-gray-200 bg-opacity-75 transition-opacity fixed inset-0 z-40" @click="closeModal" aria-hidden="true"></div>
      <div class="bg-white rounded-[12px] p-6 w-full max-w-[320px] sm:max-w-[400px] text-center z-50">
        <slot></slot>
      </div>
    </div>
</template>

<script>
export default {
  props: {
    show: Boolean,
  },
  methods: {
    closeModal() {
      this.$emit('close');
    },
  },
};
</script>
