<template>
    <div>
        <NuxtLink to="/dashboard">
            <Icon name="heroicons:home" class="h-5 w-5 mr-1 text-muted-foreground" />
        </NuxtLink>

        <Icon name="heroicons:chevron-right" class="h-4 w-4 mr-1 text-muted-foreground" />

        <span class="mr-2 text-gray-500 text-xs">Manajemen Wilayah</span>

        <Icon name="heroicons:chevron-right" class="h-4 w-4 mr-1 text-muted-foreground" />

        <NuxtLink to="/manajemen-wilayah/statistik-anggota" class="text-gray-500 text-xs">
            Statistik Anggota
        </NuxtLink>

        <div class="mt-4 flex justify-between items-center">
            <span class="text-2xl font-semibold">Statistik Anggota</span>
            <div class="">
                <button class="bg-white font-semibold p-2 pl-5 rounded-md border shadow mr-3">
                    Download
                    <Icon name="heroicons:chevron-down" class="h-5 w-5 mr-2 text-muted-foreground" />
                </button>
            </div>
        </div>

        <div class="rounded-lg border bg-white mt-5 p-5">
            <div class="flex items-center justify-center">
                <div class="flex flex-wrap items-center justify-between w-full">

                    <!-- Input 1: Daerah Militer -->
                    <div class="w-full md:w-1/6 mb-4 md:mb-0 pr-4 flex-grow">
                        <label for="daerah-militer" class="block mb-1">Kodam</label>
                        <div class="relative">
                            <select id="daerah-militer" class="w-full pr-4 py-2 border rounded-md">
                                <option disabled selected>Pilih Kodam</option>
                                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
                            </select>
                            <HeroIconChevronDown
                                class="absolute top-3 right-3 h-6 w-6 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <!-- Input 2: Jabatan -->
                    <div class="w-full md:w-1/6 pr-4 flex-grow">
                        <label for="jabatan" class="block mb-1">Korem</label>
                        <div class="relative">
                            <select id="jabatan" class="w-full pr-4 py-2 border rounded-md ">
                                <option disabled selected>Pilih Korem</option>
                                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
                            </select>
                            <HeroIconChevronDown
                                class="absolute top-3 right-3 h-6 w-6 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <!-- Input 2: Jabatan -->
                    <div class="w-full md:w-1/6 pr-4 flex-grow">
                        <label for="jabatan" class="block mb-1">Kodim</label>
                        <div class="relative">
                            <select id="jabatan" class="w-full pr-4 py-2 border rounded-md ">
                                <option disabled selected>Pilih Kodim</option>
                                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
                            </select>
                            <HeroIconChevronDown
                                class="absolute top-3 right-3 h-6 w-6 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <!-- Input 2: Jabatan -->
                    <div class="w-full md:w-1/6 pr-4 flex-grow">
                        <label for="jabatan" class="block mb-1">Koramil</label>
                        <div class="relative">
                            <select id="jabatan" class="w-full pr-4 py-2 border rounded-md ">
                                <option disabled selected>Pilih Koramil</option>
                                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
                            </select>
                            <HeroIconChevronDown
                                class="absolute top-3 right-3 h-6 w-6 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <!-- Input 2: Jabatan -->
                    <div class="w-full md:w-1/6 pr-4 flex-grow">
                        <label for="jabatan" class="block mb-1">Binaan</label>
                        <div class="relative">
                            <select id="jabatan" class="w-full pr-4 py-2 border rounded-md ">
                                <option disabled selected>Pilih Binaan</option>
                                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
                            </select>
                            <HeroIconChevronDown
                                class="absolute top-3 right-3 h-6 w-6 text-gray-400 pointer-events-none" />
                        </div>
                    </div>



                    <div class="mb-4 mt-7 md:mb-0 ">
                        <button id="buttonTampilkan"
                            class="bg-green-800 text-white py-2 px-4 rounded-md ml-auto">Tampilkan</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="rounded-lg border bg-white mt-5 p-5">
            <span class="pb-5">Menampilkan Data</span>
            <div class="flex flex-wrap items-center justify-between w-full">
                <div class="w-full md:w-1/2 flex justify-center">
                    <div class="text-center">
                        <ProgressCircle class="mt-5" />
                        <div class="progress-info">
                            <span class="block text-sm">Target Pohon</span>
                            <span class="block font-bold">400.000/1.000.000</span>
                            <span class="block text-sm text-green-700">40% dari target</span>
                        </div>
                    </div>
                </div>
                <div class="w-full md:w-1/2">
                    <table class="min-w-full divide-y divide-gray-200">
                        <tbody class="bg-white divide-y divide-gray-200">
                            <tr v-for="(value, label) in data" :key="label">
                                <td class="whitespace-nowrap">{{ label }}</td>
                                <td class="pb-2 pt-2 whitespace-nowrap">{{ value }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

            </div>

        </div>
    </div>

</template>

<script>
export default {
    data() {
        return {
            data: {
                "No Register": "1234567890",
                "Nama Lengkap": "John Doe",
                "Daerah": "Jakarta",
                "Wilayah": "DKI Jakarta",
                "No. HP": "081234567890",
                "Zonasi": "Zona A",
                "Alamat": "Jl. Contoh No. 123",
                "Password": "********"
            }
        };
    }
};
</script>