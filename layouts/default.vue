<script setup lang="ts">
import HeaderMenu from '~/components/header-menu.vue';
</script>



<template>
  <!-- Header for Sidebar Toggle -->
  <header class="lg:hidden bg-card p-3 z-10">
    <HeaderMenu/>
  </header>
    <div class="lg:grid font-sans-inter lg:grid-cols-[280px,1fr] ">
      <!-- Sidebar -->
      <Sidebar class="sticky top-[0px] hidden h-[calc(100vh-0px)]  lg:block min-w-[270px]" />
      
      <!-- Main Section -->
      <main class=" bg-background m-5">
        <slot />
      </main>
      
    </div>
    
    
</template>