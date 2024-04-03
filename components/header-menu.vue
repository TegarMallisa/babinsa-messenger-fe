<template>
  <header class="sticky top-0 z-20 ">
    <!-- Container of flex -->
    <div class="flex h-10 items-center justify-between">
      <!-- Button page title -->
      <div class="flex items-center gap-3">
        <button
          @click="isOpen = true"
          aria-label="Open menu"
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border bg-card lg:hidden"
        >
          <span class="sr-only">Button used to open menu</span>
          <Icon name="heroicons:bars-3" />
        </button>
        <!-- Page title -->
        <NuxtLink to="/welcome-page">
          <span class="text-[20px] font-bold">Big Military System</span></NuxtLink>
      </div>
    </div>
    <!-- Mobile menu -->
    <MobileMenu v-model="isOpen" />
  </header>
</template>

<script setup lang="ts">

  // Used to open/close menu
  const isOpen = ref(false);
</script>
