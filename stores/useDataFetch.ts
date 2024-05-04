import { defineStore } from "pinia";
import { useApiFetch } from "~/composables/useApiFetch";

type DataPersonel = {
  id_personil: string;
  noregis_personil: string;
  nama: string;
  jabatan: string;
  Daerah_militer: string;
  atasan: string;
  tgl_dibuat: string;
}

type filterPersonel = {
  startDate: string;
  endDate: string;
  levelDaerahMiliter: string;
  jabatan: string;
}


type DataLaporan = {
  id_laporan: string,
  id_personil: string,
  gambar: string,
  id_registrasi: string,
  personel: string,
  jabatan: string,
  daerah_militer: string,
  jenis_laporan: string,
  status: string,
  Tanggal_laporan: string,
}

type filterLaporan = {
  startDate: string;
  endDate: string;
  jabatan: string;
  jenis: string;
  daerah_militer: string;
}


type DataPohon = {
  id_personil: string,
  wilayah: string,
  nama: string,
  children: NodeList
}

type DataJenisLaporan = {
  data(arg0: string, data: any): unknown;
}

type DataJabatan = {
  data(arg0: string, data: any): unknown;
}

type DaerahMiliter = {
  level: string,
  daerah_militer: string
}

export const useDataFetch = defineStore('data', () => {
  const dataPersonel = ref<DataPersonel | null>(null)
  const dataLaporan = ref<DataLaporan | null>(null)
  const dataPohon = ref<DataPohon | null>(null)
  const dataJenisLaporan = ref<DataJenisLaporan | null>(null)
  const dataJabatan = ref<DataJabatan | null>(null)
  const dataDaerahMiliter = ref<DaerahMiliter | null>(null)

  // Manajemen Babinsa
  async function fetchPersonel() {
    const { data, error } = await useApiFetch("/members/v1/list");
    dataPersonel.value = data.value as DataPersonel;
  }
  async function fetchFilterPersonel(filterPersonel: filterPersonel) {
    const filteredPersonel = await useApiFetch("/members/v1/filter", { method: "POST", body: filterPersonel });
    console.log("filter", filteredPersonel)
    return filteredPersonel
  }

  // Manajemen Laporan
  async function fetchLaporan() {
    const { data } = await useApiFetch("/report/v1/list");

    dataLaporan.value = data.value as DataLaporan;
  }
  async function fetchFilterLaporan(filterLaporan: filterLaporan) {
    console.log("filter")
    const filteredLaporan = await useApiFetch("/report/v1/filter", { method: "POST", body: filterLaporan });
    return filteredLaporan
  }

  // Pohon Komando
  async function fetchPohon() {
    const { data, error } = await useApiFetch("/members/v1/structure");
    console.log(error)
    dataPohon.value = data.value as DataPohon;
  }

  // Filltering
  async function fetchJenisLaporan() {
    const { data, error } = await useApiFetch("/military-units/v1/dropdown-jenis");
    dataJenisLaporan.value = data.value as DataJenisLaporan;
  }

  async function fetchJabatan() {
    const { data, error } = await useApiFetch("/military-units/v1/dropdown-jabatan");
    dataJabatan.value = data.value as DataJabatan;
  }

  async function fetchDaerahMiliter() {
    const { data, error } = await useApiFetch("/military-units/v1/dropdown-jenis-militer");
    dataDaerahMiliter.value = data.value as DaerahMiliter;
  }



  return { dataPersonel, dataLaporan, dataPohon, dataJenisLaporan, dataJabatan, dataDaerahMiliter,fetchFilterLaporan, fetchFilterPersonel, fetchDaerahMiliter, fetchJabatan, fetchJenisLaporan, fetchPersonel, fetchLaporan, fetchPohon }
})