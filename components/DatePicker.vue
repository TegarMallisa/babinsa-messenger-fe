<template>

    <VueDatePicker v-model="date" placeholder="Piilih Periode" position="left" input-class-name="dp-custom-input" range
        multi-calendars :max-date="maxDate" :enable-time-picker="false" @click="presetDate(value)"
        :preset-dates="presetDates" @keyup.enter.prevent="presetDate(value)" @keyup.space.prevent="presetDate(value)"
        ignore-time-validation>
        <template #preset-date-range-button="{ label, value, presetDate }">
            <span role="button" :tabindex="0" @click="presetDate(value)" @keyup.enter.prevent="presetDate(value)"
                @keyup.space.prevent="presetDate(value)">
            </span>
        </template>
        <template #calendar-header="{ index, day }">
            <div :class="index === 6 ? 'text-red-700' : ''">
                {{ day }}
            </div>
        </template>

    </VueDatePicker>
    <!-- <div v-if="formattedDate">{{ formattedDate }}</div> -->
</template>

<script setup>
import { ref, computed } from 'vue';
import VueDatePicker from '@vuepic/vue-datepicker';
import { endOfMonth, endOfYear, startOfMonth, startOfYear, subDays, format } from 'date-fns';
import '@vuepic/vue-datepicker/dist/main.css';

const date = ref();
const maxDate = ref(new Date(new Date().getFullYear(), (new Date()).getMonth(), (new Date()).getDate()));
const presetDates = ref([
    { label: 'Today', value: [new Date(), new Date()] },
    { label: '7 Day', value: [subDays(new Date(), 6), new Date()] },
    { label: 'This month', value: [startOfMonth(new Date()), new Date()] },
    { label: 'Last month', value: [subDays(new Date(), 29), new Date()] },
    { label: 'This year', value: [startOfYear(new Date()), new Date()] },
]);

//   const formattedDate = computed(() => {
//     if (date.value && date.value.length === 2) {
//       const startDate = format(date.value[0], 'yyyy-MM-dd');
//       const endDate = format(date.value[1], 'yyyy-MM-dd');
//       return [startDate, endDate];
//     }
//     return null;
//   });
</script>

<style lang="scss">
.dp-custom-input {
    height: 42px;
    font-size: 16px;
    border-radius: 8px;
}
</style>