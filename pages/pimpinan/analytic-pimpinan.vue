<template>
  <div>

    <!-- address -->
    <Address :menu="'Pimpinan'" :pathSubMenu="'/pimpinan/analytic-pimpinan'"
      :subMenu="'Analytic Pimpinan'" />

    <!-- Judul Halaman -->
    <div class="mt-4  sm:flex sm:justify-between items-center">
      <!-- Bagian Judul -->
      <div class="">
        <span class="text-[30px] font-semibold">Manajemen Anggota</span>
      </div>
    </div>

    <!-- filter -->
    <div class="rounded-lg border bg-white mt-5 p-5">
      <div class="flex items-center justify-center">
        <div class="flex flex-wrap items-center justify-between w-full">
          <!-- Input 1: Kodam -->
          <div class="w-full md:w-1/6 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1">Pilih Kodam</label>
            <div class="relative">
              <select id="daerah-militer"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Kodam</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>

          <!-- Input 2: Korem -->
          <div class="w-full md:w-1/6 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1">Pilih Korem</label>
            <div class="relative">
              <select id="daerah-militer"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Korem</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>

          <!-- Input 3: Kodim -->
          <div class="w-full md:w-1/6 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1">Pilih Kodim</label>
            <div class="relative">
              <select id="daerah-militer"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Kodim</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>

          <!-- Input 4: Koramil -->
          <div class="w-full md:w-1/6 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1">Pilih Koramil</label>
            <div class="relative">
              <select id="daerah-militer"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Koramil</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>

          <!-- Input 5: Binaan -->
          <div class="w-full md:w-1/6 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1">Pilih Binaan</label>
            <div class="relative">
              <select id="daerah-militer"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Binaan</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>

          <!-- Button -->
          <div class="mb-4 mt-7 md:mb-0 ">
            <button id="buttonTampilkan"
              class="bg-gradient-to-tr from-[#095C37] to-[#099250] hover:from-[#095C37] hover:to-[#095C37] shadow-inner text-white py-2 px-4 h-[44px] text-[16px] rounded-lg ml-auto">Tampilkan</button>
          </div>
        </div>
      </div>
    </div>

    <div class="sm:flex sm:justify-between">
      <div class="flex p-4 mt-4 h-[104px] bg-white rounded-md w-full md:w-1/2 border">
        <img src="/public/area-tanam.svg" alt="Area tanam">
        <div class="ml-5 inline-grid">
          <span class="text-3xl font-bold">22</span>
          <span>Area Tanam</span>
        </div>
      </div>
      <div class="flex p-3 mt-4 h-[104px] bg-white rounded-md w-full md:w-1/2 border">
        <img src="/public/jenis-pohon.svg" alt="Area tanam">
        <div class="ml-5 inline-grid">
          <span class="text-3xl font-bold">22</span>
          <span>Jenis pohon ditanam</span>
        </div>
      </div>
    </div>

    <div class="sm:flex sm:justify-between">
      <div class=" mt-4 bg-white  rounded-md w-full md:w-1/2 border mr-5">
        <div class="p-5 pb-10">
          <span>Progress Penanaman</span>
        </div>
        <div class="justify-center mt-20 ">
          <div class="progress-container">
            <div class="progress-bar">
              <div class="progress-pen">Progress Penanaman</div>
              <div role="progressbar" aria-valuenow="33" aria-valuemin="0" aria-valuemax="100"
                :style="{ '--value': progressValue }">
                <div class="progress-label">{{ progressValue }}%</div>
              </div>
            </div>
          </div>
        </div>
        <div class="flex justify-center mb-32">
          <span class="text-2xl ">800.000 / 1.000.000</span>
        </div>
      </div>
      <div class="flex-row mt-4 p-3 bg-white rounded-md w-full md:w-1/2 border">
        <span class="flex-none">Jenis Pohon</span>
        <div class="flex-grow">
          <PieChart :chartData="chartData" />
        </div>
      </div>
    </div>

    <div class="sm:flex pt-4">
      <div class="bg-white rounded-md w-full border">
        <span class="flex-none">Jumlah Pohon</span>
        <div class="flex-grow p-10">
          <BarChart :chartData="barChartData" />
        </div>
      </div>
    </div>

    <div class="sm:flex pt-4">
      <div class=" bg-white rounded-md w-full border">
        <div class="p-5">
          <span>Peta Sebaran Daerah Tanah</span>
        </div>
        <div class=" flex justify-center">
          <img src="/public/dummy-maps.svg" alt="">
        </div>
      </div>
    </div>


    <div class="sm:flex pt-4">
      <div class="bg-white rounded-md w-full border">
        <div class="p-5">
          <span>Target Wilayah</span>
        </div>
        <div class="flex overflow-auto">
          <table class="min-w-full divide-y">
            <thead>
              <tr>
                <th class="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 tracking-wider">No
                </th>
                <th class="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 tracking-wider">
                  Daerah Militer</th>
                <th class="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 tracking-wider">
                  Jumlah Pohon Tertanam</th>
                <th class="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 tracking-wider">
                  Target Pohon</th>
                <th class="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 tracking-wider">
                  Progress</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <!-- Table rows with dynamic data -->
              <tr v-for="(item, index) in targetWilayahData" :key="index">
                <td class="px-6 py-4 whitespace-nowrap">{{ index + 1 }}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{ item.daerahMiliter }}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{ item.jumlahPohon }}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{ item.targetPohon }}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <!-- Insert progress bar here -->
                  <div class="progress-bar-line">
                    <div class="progress-line" :style="{ width: item.progress + '%' }"></div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
definePageMeta({
  middleware: ['auth']
});
export default {
  data() {
    return {
      progressValue: 90,
      targetWilayahData: [
        { daerahMiliter: 'Kodam A', jumlahPohon: 200, targetPohon: 300, progress: 60 },
        { daerahMiliter: 'Kodam B', jumlahPohon: 150, targetPohon: 250, progress: 40 },
      ],
      chartData: [
        { pohon: "Mangga", amount: 30 },
        { pohon: "Jeruk", amount: 10 },
        { pohon: "Alpukat", amount: 20 },
        { pohon: "Jambu Air", amount: 10 },
        { pohon: "Sawo", amount: 20 },
        { pohon: "Cerry", amount: 10 }
      ],
      barChartData: [
        { country: "Kodam I/Bukit Barisan", value: 210 },
        { country: "Kodam II/Sriwijaya", value: 610 },
        { country: "Kodam III/Siliwangi", value: 390 },
        { country: "Kodam IV/Diponegoro", value: 580 },
        { country: "Kodam V/Brawijaya", value: 500 },
        { country: "Kodam VI/Mulawarnam", value: 185 }
      ]
    }
  },
  mounted() {
    // Fetch progress value from API or calculate dynamically
    // Example: You can set a timeout to simulate fetching data from an API
  }
}
</script>

<style scoped>
.progress-bar-line {
  width: 100%;
  height: 8px;
  /* Sesuaikan dengan tinggi yang diinginkan */
  background-color: #f3f4f6;
  /* Warna latar belakang garis */
  border-radius: 4px;
  /* Atur sesuai kebutuhan */
}

.progress-line {
  height: 100%;
  border-radius: 4px;
  /* Atur sesuai kebutuhan */
  background-color: #4caf50;
  /* Warna garis progres */
}

.progress-container {
  margin: 0;
  display: grid;
  place-items: center;
}

.progress-bar {
  position: relative;
  width: 300px;
  /* Adjust as needed */
}

.progress-pen {
  position: relative;
  bottom: -100px;
  /* Adjust as needed */
  left: 75%;
  transform: translateX(-50%);
  color: var(--primary);
}

[role="progressbar"] {
  --percentage: var(--value);
  --primary: #099250;
  --secondary: rgb(175, 175, 175);
  --size: 300px;
  animation: progress 2s 0.5s forwards;
  width: var(--size);
  aspect-ratio: 2 / 1;
  border-radius: 50% / 100% 100% 0 0;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.progress-label {
  position: absolute;
  bottom: 0px;
  /* Adjust as needed */
  left: 50%;
  transform: translateX(-50%);
  font-family: Helvetica, Arial, sans-serif;
  font-size: calc(var(--size) / 8);
  color: var(--primary);
}

[role="progressbar"]::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: conic-gradient(from 0.75turn at 50% 100%, var(--primary) calc(var(--percentage) * 1% / 2), var(--secondary) calc(var(--percentage) * 1% / 2 + 0.1%));
  mask: radial-gradient(at 50% 100%, white 55%, transparent 55.5%);
  mask-mode: alpha;
  -webkit-mask: radial-gradient(at 50% 100%, #0000 55%, #000 55.5%);
  -webkit-mask-mode: alpha;
}
</style>