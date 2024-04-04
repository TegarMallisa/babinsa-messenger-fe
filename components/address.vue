<template>
    <!-- Path -->
    <div class="whitespace-nowrap overflow-x-auto">
        <NuxtLink to="/welcome-page">
            <Icon name="heroicons:home" class="mr-1 w-5 h-5 text-muted-foreground" />
        </NuxtLink>

        <Icon name="heroicons:chevron-right" class="mr-1 w-4 h-4 text-muted-foreground" />

        <span class="mr-2 text-[14px] text-gray-500">{{ menu }}</span>

        <Icon name="heroicons:chevron-right" class="mr-1 w-4 h-4 text-muted-foreground" />

        <NuxtLink :to="pathSubMenu" class="text-[14px] text-gray-500">
            {{ subMenu }}
        </NuxtLink>
    </div>
</template>

<script>
export default {
    props: ['menu', 'pathSubMenu', 'subMenu']
}
</script>