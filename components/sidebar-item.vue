<template>
  <div class="flex flex-col">
    <NuxtLink to="/welcome-page" class="p-5">
      <span class="text-[20px] font-bold ">Big Military System</span>
    </NuxtLink>
    
    <template v-for="(l, i) in links" :key="i">
      <NuxtLink
        v-if="!l.items"
        to="/dashboard"
        class="inline-flex items-center gap-4 p-2 px-4 text-left text-[15px] hover:bg-muted rounded mr-2"
      >
        <Icon v-if="l.icon" :name="l.icon" class="h-5 w-5 text-muted-foreground transform rotate-90" />
        <p class="truncate">
          {{ l.title }}
        </p>
      </NuxtLink>

      <HDisclosure v-slot="{ open }" v-else>
        <HDisclosureButton
          class="inline-flex items-center justify-between p-3 px-4 text-left text-[15px]"
        >
          <div class="flex items-center gap-4">
            <Icon v-if="l.icon" :name="l.icon" class="h-5 w-5 text-muted-foreground" />
            <p class="truncate text-[16px]">
              {{ l.title }}
            </p>
          </div>
          <div>
            <Icon
              name="heroicons:chevron-down"
              :class="[open && 'rotate-180']"
              class="h-4 w-4 text-muted-foreground transition"
            />
          </div>
        </HDisclosureButton>
        <TransitionExpand>
          <HDisclosurePanel class="mx-6 flex flex-col border-l">
            <template v-for="(i, j) in l.items" :key="j">
              <NuxtLink class="rounded-md px-3 py-1.5 text-[16px] hover:bg-muted" :to="i.link">
                {{ i.title }}
              </NuxtLink>
            </template>
          </HDisclosurePanel>
        </TransitionExpand>
      </HDisclosure>
    </template>
  </div>
</template>

<script setup lang="ts">
  const props = defineProps<{
    links?: any[];
  }>();
</script>
