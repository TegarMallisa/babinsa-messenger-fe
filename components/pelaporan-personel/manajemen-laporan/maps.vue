<template>
  <div class="bg-white rounded-lg shadow-lg max-w-lg w-full text-center z-50">
    <!-- Header Map -->
    <div class="bg-gray-50 px-4 sm:px-6 py-3 rounded-lg flex justify-between items-center">
      <button @click="handleCancel" class="text-gray-500 hover:text-gray-700 focus:outline-none">
        <span class="sr-only">Back</span>
        <svg
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>
      <h2 class="text-lg sm:text-xl font-semibold text-gray-900">
        Pilih Lokasi Kejadian
      </h2>
      <button @click="handleConfirm" class="text-gray-500 hover:text-gray-700 focus:outline-none">
        <span class="sr-only">Confirm</span>
        <svg
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </button>
    </div>
    <!-- Peta -->
    <div class="p-4 h-[500px] sm:h-[600px] w-full">
      <LMap
        style="height: 100%; width: 100%;"
        :zoom="20"
        :center="markerPosition"
        @click="updateMarkerPosition"
      >
        <LTileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <LMarker
          :lat-lng="markerPosition"
          :draggable="true"
          @moveend="onMarkerMove"
        />
      </LMap>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, defineProps, defineEmits, watch } from 'vue';
import { LMap, LTileLayer, LMarker } from '@vue-leaflet/vue-leaflet';
import 'leaflet/dist/leaflet.css';

// Props yang diterima
const props = defineProps<{
  initialPosition: [number, number];
}>();

// Emits yang didefinisikan
const emit = defineEmits<{
  (e: 'confirm', position: [number, number], address: string): void;
  (e: 'cancel'): void;
}>();

// State internal untuk posisi marker
const markerPosition = ref<[number, number]>([...props.initialPosition]);

// State untuk alamat yang diambil dari reverse geocoding
const address = ref<string>('');

watch(markerPosition, () => {
  // Reset address ketika marker berpindah
  address.value = '';
});

/**
 * Update posisi marker ketika peta di-klik
 */
function updateMarkerPosition(e: any) {
  const { lat, lng } = e.latlng;
  markerPosition.value = [lat, lng];
}

/**
 * Update posisi marker ketika marker dipindahkan
 */
function onMarkerMove(e: any) {
  const { lat, lng } = e.target.getLatLng();
  markerPosition.value = [lat, lng];
}

/**
 * Fungsi untuk melakukan reverse geocoding dan mengonfirmasi lokasi
 */
async function handleConfirm() {
  try {
    const fetchedAddress = await fetchAddressFromAPI(markerPosition.value[0], markerPosition.value[1]);
    address.value = fetchedAddress;
    emit('confirm', markerPosition.value, fetchedAddress);
  } catch (error) {
    console.error("Error fetching address:", error);
    emit('confirm', markerPosition.value, '');
  }
}

/**
 * Fungsi untuk membatalkan pemilihan lokasi
 */
function handleCancel() {
  emit('cancel');
}

/**
 * Reverse geocoding sederhana menggunakan Nominatim OpenStreetMap API
 */
async function fetchAddressFromAPI(lat: number, lng: number): Promise<string> {
  const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`;
  const response = await fetch(url);
  const data = await response.json();
  const addr = data.address || {};
  const road = addr.road || addr.street || addr.pedestrian || addr.footway || '';
  const houseNumber = addr.house_number || '';
  const desa = addr.village || addr.hamlet || addr.suburb || '';
  const kecamatan = addr.city_district || addr.district || '';
  const kabupaten = addr.county || addr.regency || addr.city || '';
  const provinsi = addr.state || '';
  const postcode = addr.postcode || '';

  const namaJalan = road ? `Jl. ${road}` : '';
  const namaDesa = desa || '';
  const namaKecamatan = kecamatan ? `Kec. ${kecamatan}` : '';
  let namaKabupaten = kabupaten.toLowerCase().includes('kota') ? kabupaten : `Kabupaten ${kabupaten}`;
  const namaProvinsi = provinsi;

  return [namaJalan, houseNumber, namaDesa, namaKecamatan, namaKabupaten, namaProvinsi, postcode]
    .filter(Boolean)
    .join(', ');
}
</script>

<style scoped>
/* Tambahkan gaya jika diperlukan */
</style>
