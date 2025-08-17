<template>
  <transition name="fade">
    <div
      class="fixed inset-0 overflow-y-auto flex items-center justify-center z-50 px-4 sm:px-6 lg:px-8"
    >
      <!-- Background Overlay -->
      <div
        class="bg-gray-200 bg-opacity-75 transition-opacity fixed inset-0 z-40"
        aria-hidden="true"
      ></div>

      <!-- Modal Content -->
      <div
        v-if="!showMap"
        class="bg-white rounded-lg shadow-lg max-w-full sm:max-w-md lg:max-w-xl w-full text-center z-50"
      >
        <!-- Modal Header -->
        <div
          class="bg-gray-50 px-4 sm:px-6 py-3 rounded-t-lg flex justify-between items-center"
        >
          <h2 class="text-lg sm:text-xl font-semibold text-gray-900">
            {{ mode === 'edit' ? 'Edit Laporan' : 'Tambah Laporan' }}
          </h2>
          <!-- Button Close -->
          <button
            @click="openConfirmationModal"
            class="text-gray-500 hover:text-gray-700 focus:outline-none"
          >
            <span class="sr-only">Close</span>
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
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>

        <!-- Modal Body (Form) -->
        <div class="px-4 sm:px-6 py-3 max-h-[75vh] overflow-y-auto text-left">
          <!-- Formulir Dasar -->
          <div>
            <!-- a. Pilih Tema Laporan -->
            <div class="mb-4">
              <label
                class="block text-sm sm:text-base font-medium text-gray-700 mb-2"
                >Pilih Tema Laporan</label
              >
              <div>
                <select
                  v-model="temaLaporan"
                  @change="handleTemaLaporanChange"
                  class="block w-full border rounded-md p-2 focus:outline-none focus:ring-1 focus:ring-green-500"
                >
                  <option value="" disabled>Pilih Tema Laporan</option>
                  <option
                    v-for="reportType in reportTypes"
                    :key="reportType.report_type_id"
                    :value="reportType.report_type_id"
                  >
                    {{ reportType.report_type_name }}
                  </option>
                </select>
              </div>
              <div v-if="errors.temaLaporan" class="text-red-500 text-sm mt-1">
                {{ errors.temaLaporan }}
              </div>
            </div>

            <!-- b. Jenis Laporan -->
            <div class="mb-4">
              <label
                class="block text-sm sm:text-base font-medium text-gray-700 mb-2"
                >Jenis Laporan</label
              >
              <div>
                <select
                  v-model="jenisLaporan"
                  @change="clearError('jenisLaporan')"
                  class="block w-full border rounded-md p-2 focus:outline-none focus:ring-1 focus:ring-green-500"
                  :disabled="!temaLaporan"
                >
                  <option v-if="!temaLaporan" disabled value="">
                    Pilih Tema Laporan Terlebih Dahulu
                  </option>
                  <option
                    v-else-if="subReportTypes && subReportTypes.length > 0"
                    disabled
                    value=""
                  >
                    Pilih Jenis Laporan
                  </option>
                  <option
                    v-else-if="
                      temaLaporan && (!subReportTypes || subReportTypes.length === 0)
                    "
                    disabled
                    value=""
                  >
                    Tidak ada jenis laporan tersedia
                  </option>
                  <option
                    v-for="subReport in subReportTypes"
                    :key="subReport.sub_report_type_id"
                    :value="subReport.sub_report_type_id"
                  >
                    {{ subReport.name }}
                  </option>
                </select>
              </div>
              <div v-if="errors.jenisLaporan" class="text-red-500 text-sm mt-1">
                {{ errors.jenisLaporan }}
              </div>
            </div>

            <!-- c. Judul Laporan -->
            <div class="mb-4">
              <label
                class="block text-sm sm:text-base font-medium text-gray-700 mb-2"
                >Judul Laporan</label
              >
              <input
                type="text"
                v-model="judulLaporan"
                @input="clearError('judulLaporan')"
                placeholder="Judul Laporan"
                class="block w-full border rounded-md p-2 focus:outline-none focus:ring-1 focus:ring-green-500"
              />
              <div v-if="errors.judulLaporan" class="text-red-500 text-sm mt-1">
                {{ errors.judulLaporan }}
              </div>
            </div>

            <!-- d. Kepada YTH -->
            <div class="mb-4">
              <label
                class="block text-sm sm:text-base font-medium text-gray-700 mb-2"
                >Kepada YTH</label
              >
              <select
                v-model="kepadaYth"
                @change="clearError('kepadaYth')"
                class="block w-full border rounded-md p-2 focus:outline-none focus:ring-1 focus:ring-green-500"
              >
                <option value="" disabled>Pilih</option>
                <option
                  v-for="target in targets"
                  :key="target.military_region_id"
                  :value="target.military_region_id"
                >
                  {{ target.alias }}
                </option>
              </select>
              <div v-if="errors.kepadaYth" class="text-red-500 text-sm mt-1">
                {{ errors.kepadaYth }}
              </div>
            </div>

            <!-- e. Deskripsi -->
            <div class="mb-4">
              <label
                class="block text-sm sm:text-base font-medium text-gray-700 mb-2"
                >Deskripsi</label
              >
              <textarea
                v-model="deskripsi"
                @input="clearError('deskripsi')"
                placeholder="Deskripsi"
                rows="3"
                class="block w-full border rounded-md p-2 focus:outline-none focus:ring-1 focus:ring-green-500 resize-none"
              ></textarea>
              <div v-if="errors.deskripsi" class="text-red-500 text-sm mt-1">
                {{ errors.deskripsi }}
              </div>
            </div>
          </div>

          <!-- Formulir Lanjutan (Hanya Muncul Jika Tema Laporan dipilih & bukan jenis spesifik) -->
          <div v-if="isTemaLaporanSelected && !isSpecificReportType">
            <!-- Tanggal -->
            <div class="mb-4">
              <label
                class="block text-sm sm:text-base font-medium text-gray-700 mb-2"
                >Tanggal</label
              >
              <input
                type="date"
                v-model="tanggal"
                @input="clearError('tanggal')"
                :max="todayDate"
                class="block w-full border rounded-md p-2 focus:outline-none focus:ring-1 focus:ring-green-500"
              />
              <div v-if="errors.tanggal" class="text-red-500 text-sm mt-1">
                {{ errors.tanggal }}
              </div>
            </div>

            <!-- Waktu -->
            <div class="mb-4">
              <label
                class="block text-sm sm:text-base font-medium text-gray-700 mb-2"
                >Waktu</label
              >
              <input
                type="time"
                v-model="waktu"
                @input="clearError('waktu')"
                class="block w-full border rounded-md p-2 focus:outline-none focus:ring-1 focus:ring-green-500"
              />
              <div v-if="errors.waktu" class="text-red-500 text-sm mt-1">
                {{ errors.waktu }}
              </div>
            </div>

            <!-- Lokasi Kejadian -->
            <div class="mb-4 relative">
              <label
                class="block text-sm sm:text-base font-medium text-gray-700 mb-2"
                >Lokasi Kejadian</label
              >
              <div class="relative flex items-center">
                <textarea
                  v-model="lokasiKejadian"
                  @input="clearError('lokasiKejadian')"
                  placeholder="Cari Lokasi"
                  rows="2"
                  class="block w-full border rounded-md p-2 pr-10 focus:outline-none focus:ring-1 focus:ring-green-500 resize-none"
                  readonly
                ></textarea>
                <div
                  class="absolute right-2 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
                  @click="openMap"
                >
                  <Icon name="mynaui:location" class="h-5 w-5 text-black" />
                </div>
              </div>
              <div v-if="errors.lokasiKejadian" class="text-red-500 text-sm mt-1">
                {{ errors.lokasiKejadian }}
              </div>
            </div>

            <!-- Detail Lokasi -->
            <div class="mb-4">
              <label
                class="block text-sm sm:text-base font-medium text-gray-700 mb-2"
                >Detail Lokasi</label
              >
              <textarea
                v-model="detailLokasi"
                @input="clearError('detailLokasi')"
                placeholder="Detail Lokasi"
                rows="3"
                class="block w-full border rounded-md p-2 focus:outline-none focus:ring-1 focus:ring-green-500 resize-none"
              ></textarea>
              <div v-if="errors.detailLokasi" class="text-red-500 text-sm mt-1">
                {{ errors.detailLokasi }}
              </div>
            </div>
          </div>

          <!-- Konten Tema -->
          <div v-if="isTemaLaporanSelected">
            <div v-if="typeThemes && typeThemes.length > 0">
              <div v-for="theme in typeThemes" :key="theme.content_theme_id" class="mb-6">
                <h3 class="font-semibold text-gray-700 text-sm mb-2">
                  {{ theme.name }}
                </h3>
                <div v-if="theme.children && theme.children.length > 0">
                  <div
                    v-for="child in theme.children"
                    :key="child.content_theme_id"
                    class="mb-4"
                  >
                    <h4 class="font-medium text-gray-600 text-sm mb-1">
                      {{ child.name }}
                    </h4>
                    <div v-if="child.children.length === 0" class="mt-1">
                      <textarea
                        v-model="kontenTemaInputs[child.content_theme_id]"
                        @input="() => clearError(`kontenTema_${child.content_theme_id}`)"
                        :placeholder="'Masukkan ' + child.name"
                        rows="3"
                        class="block w-full border rounded-md p-2 focus:outline-none focus:ring-1 focus:ring-green-500 resize-none"
                      ></textarea>
                      <div
                        v-if="errors[`kontenTema_${child.content_theme_id}`]"
                        class="text-red-500 text-sm mt-1"
                      >
                        {{ errors[`kontenTema_${child.content_theme_id}`] }}
                      </div>
                    </div>
                  </div>
                </div>
                <div v-else class="mt-1">
                  <textarea
                    v-model="kontenTemaInputs[theme.content_theme_id]"
                    @input="() => clearError(`kontenTema_${theme.content_theme_id}`)"
                    :placeholder="'Masukkan ' + theme.name"
                    rows="3"
                    class="block w-full border rounded-md p-2 focus:outline-none focus:ring-1 focus:ring-green-500 resize-none"
                  ></textarea>
                  <div
                    v-if="errors[`kontenTema_${theme.content_theme_id}`]"
                    class="text-red-500 text-sm mt-1"
                  >
                    {{ errors[`kontenTema_${theme.content_theme_id}`] }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Lampiran -->
          <div v-if="isTemaLaporanSelected">
            <h3 class="font-semibold text-gray-700 text-sm mb-2">Lampiran</h3>
            <button
              @click="$refs.fileInput.click()"
              class="block w-full px-4 py-2 text-sm sm:text-base font-medium text-gray-700 bg-white border rounded-md hover:bg-gray-100 
              focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-50"
            >
              <Icon
                name="heroicons:plus"
                class="h-5 w-5 text-black text-muted-foreground mr-2"
              />
              <span class="align-middle">Upload File</span>
            </button>
            <input
              type="file"
              @change="handleFileChange"
              class="hidden"
              ref="fileInput"
            />

            <div v-if="lampiranFileName" class="mt-2 text-sm text-gray-600">
              {{ lampiranFileName }}
            </div>
          </div>
        </div>

        <!-- Modal Footer (Form) -->
        <div class="bg-gray-50 px-4 sm:px-6 py-3 flex justify-end rounded-b-lg">
          <button
            @click="saveDraft"
            class="w-full mr-2 px-4 py-2 text-sm sm:text-base font-medium text-gray-700 bg-white border rounded-md hover:bg-gray-100 
            focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Simpan Draft
          </button>
          <button
            @click="save"
            :class="[
              'w-full px-4 py-2 text-sm sm:text-base font-medium text-white rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2',
              isFormValid ? 'bg-[#095C37] hover:bg-[#099250]' : 'bg-gray-400'
            ]"
          >
            Simpan
          </button>
        </div>
      </div>

      <!-- Modal Konfirmasi -->
      <div
        v-if="showConfirmationModal"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      >
        <div class="bg-white rounded-lg shadow-lg w-11/12 sm:w-1/3 p-6">
          <div class="px-4 sm:px-6 rounded-lg flex justify-end items-center">
            <button
              @click="closeConfirmationModal"
              class="text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              <span class="sr-only">Close</span>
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
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>
          </div>
          <div class="flex flex-col items-center">
            <img src="/public/alert.svg" alt="delete-icon" class="w-12 h-12 mb-4" />
            <p class="text-center mb-6">
              Apakah anda yakin ingin membatalkan
              {{ mode === 'edit' ? 'Edit' : 'Tambah' }} Laporan?
            </p>
            <div class="flex space-x-3">
              <button
                @click="confirmClose"
                class="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
              >
                Ya, Batalkan
              </button>
              <button
                @click="draftAndClose"
                class="bg-white border rounded-md hover:bg-gray-100 text-gray-700 px-4 py-2"
              >
                Draft
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Komponen Maps -->
      <PelaporanPersonelManajemenLaporanMaps
        v-else-if="showMap"
        :initialPosition="[selectedLatitude || -7.782889, selectedLongitude || 110.364972]"
        @confirm="handleConfirmMap"
        @cancel="backFromMap"
      />
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { parse, format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';
import { useCreateReportApi } from '@/composables/api/report-member/create-report.api';

// 1) PROPS & EMITS
const props = defineProps<{
  showModal: boolean,
  mode: string,      // 'create' | 'edit'
  editData: any,     // struktur data detail laporan
}>();
const emit = defineEmits(['close', 'save']);

// 2) API COMPOSABLE
const {
  reportTypes,
  fetchReportTypes,
  subReportTypes,
  fetchSubReportTypes,
  targets,
  fetchTargets,
  typeThemes,
  fetchTypeThemes,
  createReport,
  // Jika Anda punya endpoint update, tambahkan di sini:
  // updateReport,
} = useCreateReportApi();

// 3) REFS UNTUK FORM
const temaLaporan = ref<string>('');
const jenisLaporan = ref<string>('');
const judulLaporan = ref<string>('');
const kepadaYth = ref<string>('');
const tanggal = ref<string>('');
const waktu = ref<string>('');
const lokasiKejadian = ref<string>('');
const detailLokasi = ref<string>('');
const deskripsi = ref<string>('');

const lampiranFileName = ref<string>('');
const lampiranFile = ref<File | null>(null);
const showMap = ref<boolean>(false);
const selectedLongitude = ref<number | null>(null);
const selectedLatitude = ref<number | null>(null);
const selectedAddress = ref<string>('');
const kontenTemaInputs = ref<{ [key: string]: string }>({});

const showConfirmationModal = ref<boolean>(false);
const errors = ref<{ [key: string]: string }>({});

// 4) FUNGSI HELPER

/**
 * Mengonversi string tanggal dan waktu menjadi format yang diinginkan menggunakan date-fns
 * @param datetimeStr Contoh: "25 Des 2024, 13.27" -> { date: "2024-12-25", time: "13:27" }
 * @returns Objek dengan properti date dan time
 */
function parseDateTime(datetimeStr: string) {
  if (!datetimeStr) return { date: '', time: '' };

  // Format input: "25 Des 2024, 13.27"
  const parsedDate = parse(datetimeStr, 'dd MMM yyyy, HH.mm', new Date(), { locale: localeId });

  if (isNaN(parsedDate.getTime())) {
    console.error('Invalid date format');
    return { date: '', time: '' };
  }

  const dateFormatted = format(parsedDate, 'yyyy-MM-dd');
  const timeFormatted = format(parsedDate, 'HH:mm');

  return {
    date: dateFormatted,
    time: timeFormatted,
  };
}

// 5) COMPUTED
const todayDate = computed(() => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
});
const isTemaLaporanSelected = computed(() => temaLaporan.value !== '');
const isSpecificReportType = computed(() => temaLaporan.value === '89f47282-d8fe-493b-851b-1b5a986f0aad');

/**
 * Populate data dari editData -> form, jika mode edit.
 */
function populateFormWithEditData(report: any) {
  // 1) Basic field
  temaLaporan.value = report.report_type_id || '';
  jenisLaporan.value = report.report_sub_type_id || '';
  judulLaporan.value = report.report_name || '';
  kepadaYth.value = report.target_region_id || '';
  deskripsi.value = report.description || '';

  // 2) Lokasi/time
  if (report.locations && report.locations.length) {
    const loc = report.locations[0];
    lokasiKejadian.value = loc.location_description || '';
    detailLokasi.value = loc.location_detail || '';
    selectedLatitude.value = parseFloat(loc.latitude) || null;
    selectedLongitude.value = parseFloat(loc.longitude) || null;

    // 2a) PARSE datetime_reported
    // Misal "25 Des 2024, 13.27"
    if (loc.datetime_reported) {
      const { date, time } = parseDateTime(loc.datetime_reported);
      tanggal.value = date; // "2024-12-25"
      waktu.value = time;   // "13:27"
    }
  }

  // 3) Details -> kontenTemaInputs
  if (report.details && report.details.length > 0) {
    for (const detail of report.details) {
      kontenTemaInputs.value[detail.content_theme_id] = detail.content_text?.trim() || '';
      if (detail.children && detail.children.length > 0) {
        for (const child of detail.children) {
          kontenTemaInputs.value[child.content_theme_id] = child.content_text?.trim() || '';
        }
      }
    }
  }
}

// 6) LIFECYCLE
onMounted(async () => {
  await fetchReportTypes();
  await fetchTargets();

  // Jika mode edit, populate
  if (props.mode === 'edit' && props.editData) {
    populateFormWithEditData(props.editData);
    // Fetch subReportTypes & typeThemes setelah temaLaporan diisi
    if (props.editData.report_type_id) {
      await fetchSubReportTypes(props.editData.report_type_id);
      await fetchTypeThemes(props.editData.report_type_id);
    }
  }
});

// Watch temaLaporan -> fetch subreport & theme
watch(temaLaporan, async (newReportTypeId) => {
  if (newReportTypeId) {
    await fetchSubReportTypes(newReportTypeId);
    await fetchTypeThemes(newReportTypeId);
  }
});

// 7) METHOD FORM
function openConfirmationModal() {
  showConfirmationModal.value = true;
}
function closeConfirmationModal() {
  showConfirmationModal.value = false;
}
function confirmClose() {
  showConfirmationModal.value = false;
  emit('close');
}
async function draftAndClose() {
  await saveReport('Draft');
}

function clearError(field: string) {
  if (errors.value[field]) {
    delete errors.value[field];
  }
}

async function handleTemaLaporanChange() {
  clearError('temaLaporan');
  if (temaLaporan.value) {
    await fetchSubReportTypes(temaLaporan.value);
    await fetchTypeThemes(temaLaporan.value);
    jenisLaporan.value = '';
    kontenTemaInputs.value = {};
  } else {
    subReportTypes.value = null;
    typeThemes.value = null;
    jenisLaporan.value = '';
    kontenTemaInputs.value = {};
  }
}

function validateForm(): boolean {
  const newErrors: { [key: string]: string } = {};

  if (!temaLaporan.value) {
    newErrors.temaLaporan = 'Pilih Tema Laporan Wajib Di isi';
  }
  if (!jenisLaporan.value) {
    newErrors.jenisLaporan = 'Jenis Laporan Wajib Di isi';
  }
  if (!judulLaporan.value.trim()) {
    newErrors.judulLaporan = 'Judul Laporan Wajib Di isi';
  }
  if (!kepadaYth.value) {
    newErrors.kepadaYth = 'Kepada YTH Wajib Di isi';
  }
  if (!deskripsi.value.trim()) {
    newErrors.deskripsi = 'Deskripsi Wajib Di isi';
  }

  if (isTemaLaporanSelected.value && !isSpecificReportType.value) {
    if (!tanggal.value) {
      newErrors.tanggal = 'Tanggal Wajib Di isi';
    } else {
      const inputDate = new Date(tanggal.value);
      const today = new Date(todayDate.value);
      inputDate.setHours(0, 0, 0, 0);
      today.setHours(0, 0, 0, 0);
      if (inputDate > today) {
        newErrors.tanggal = 'Tanggal tidak boleh di masa depan';
      }
    }
    if (!waktu.value) {
      newErrors.waktu = 'Waktu Wajib Di isi';
    }
    if (!lokasiKejadian.value.trim()) {
      newErrors.lokasiKejadian = 'Lokasi Kejadian Wajib Di isi';
    }
    if (!detailLokasi.value.trim()) {
      newErrors.detailLokasi = 'Detail Lokasi Wajib Di isi';
    }
  }

  // Validasi konten tema
  if (typeThemes.value && typeThemes.value.length > 0) {
    for (const theme of typeThemes.value) {
      if (theme.children && theme.children.length > 0) {
        for (const child of theme.children) {
          if (!kontenTemaInputs.value[child.content_theme_id]?.trim()) {
            newErrors[`kontenTema_${child.content_theme_id}`] = `${child.name} Wajib Di isi`;
          }
        }
      } else {
        if (!kontenTemaInputs.value[theme.content_theme_id]?.trim()) {
          newErrors[`kontenTema_${theme.content_theme_id}`] = `${theme.name} Wajib Di isi`;
        }
      }
    }
  }

  errors.value = newErrors;
  return Object.keys(newErrors).length === 0;
}

const isFormValid = computed(() => {
  if (
    !temaLaporan.value ||
    !jenisLaporan.value ||
    !judulLaporan.value.trim() ||
    !kepadaYth.value ||
    !deskripsi.value.trim()
  ) {
    return false;
  }
  if (isTemaLaporanSelected.value && !isSpecificReportType.value) {
    if (!tanggal.value || !waktu.value || !lokasiKejadian.value.trim() || !detailLokasi.value.trim()) {
      return false;
    }
  }
  if (typeThemes.value && typeThemes.value.length > 0) {
    for (const theme of typeThemes.value) {
      if (theme.children && theme.children.length > 0) {
        for (const child of theme.children) {
          if (!kontenTemaInputs.value[child.content_theme_id]?.trim()) {
            return false;
          }
        }
      } else {
        if (!kontenTemaInputs.value[theme.content_theme_id]?.trim()) {
          return false;
        }
      }
    }
  }
  return true;
});

async function saveReport(status: 'Publish' | 'Draft') {
  if (!validateForm()) return;

  let datetime_reported: string | null = null;
  if (isTemaLaporanSelected.value && !isSpecificReportType.value && tanggal.value && waktu.value) {
    datetime_reported = `${tanggal.value} ${waktu.value}:00`; // Menambahkan detik
  }

  const details = typeThemes.value?.flatMap(theme => {
    const parentDetail = {
      content_theme_id: theme.content_theme_id,
      content_text: kontenTemaInputs.value[theme.content_theme_id]?.trim() || ' ',
    };
    const childrenDetails =
      theme.children?.map(child => ({
        content_theme_id: child.content_theme_id,
        content_text: kontenTemaInputs.value[child.content_theme_id]?.trim() || ' ',
      })) || [];
    return [parentDetail, ...childrenDetails];
  }) || [];

  const payload = {
    report_name: judulLaporan.value.trim(),
    description: deskripsi.value.trim(),
    report_type_id: temaLaporan.value,
    sub_report_type_id: jenisLaporan.value,
    target: kepadaYth.value,
    status_report: status,
    location_description: lokasiKejadian.value.trim() || null,
    location_detail: detailLokasi.value.trim() || null,
    datetime_reported,
    latitude: selectedLatitude.value,
    longitude: selectedLongitude.value,
    details: details.map(detail => ({
      content_theme_id: detail.content_theme_id,
      content_text: detail.content_text,
    })),
  };
  
  const response = await createReport(payload);
  if (response?.metaData.response_code === '0000') {
    showConfirmationModal.value = false;
    emit('close');
    emit('save', response.response.report_id);
  } else {
    console.error(`Gagal ${status}:`, response?.metaData.message);
  }
}

async function save() {
  await saveReport('Publish');
}
async function saveDraft() {
  await saveReport('Draft');
}

function handleFileChange(e: Event) {
  const target = e.target as HTMLInputElement;
  const file = target.files?.[0] || null;
  lampiranFile.value = file;
  lampiranFileName.value = file?.name || '';
}

function openMap() {
  showMap.value = true;
}

function backFromMap() {
  showMap.value = false;
}

/**
 * Handle konfirmasi dari komponen Maps
 * @param newPosition [latitude, longitude]
 * @param newAddress Alamat yang diambil dari reverse geocoding
 */
function handleConfirmMap(newPosition: [number, number], newAddress: string) {
  // Update posisi dan alamat
  selectedLatitude.value = newPosition[0];
  selectedLongitude.value = newPosition[1];
  lokasiKejadian.value = newAddress;

  // Tutup tampilan peta
  showMap.value = false;
}
</script>