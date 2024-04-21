import {defineStore} from "pinia";
import {useApiFetch} from "~/composables/useApiFetch";

type DataPersonel = {
  id_personil: string;
  noregis_personil: string;
  nama: string;
  jabatan: string;
  Daerah_militer: string;
  atasan: string;
  tgl_dibuat: string;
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

type DataPohon = {
  id_personil: string,
  wilayah: string,
  nama: string,
  children: NodeList
}


export const useDataFetch = defineStore('data', () => {
  const dataPersonel = ref<DataPersonel | null>(null)
  const dataLaporan = ref<DataLaporan | null>(null)
  const dataPohon = ref<DataPohon | null>(null)
  
  async function fetchPersonel() {
    const {data,error} = await useApiFetch("/members/v1/list");
    console.log(error)
    dataPersonel.value = data.value as DataPersonel;
  }

  async function fetchLaporan() {
    const {data} = await useApiFetch("/report/v1/list");
    dataLaporan.value = data.value as DataLaporan;
  }

  async function fetchPohon() {
    const {data,error} = await useApiFetch("/members/v1/structure");
    console.log(error)
    dataPohon.value = data.value as DataPohon;
  }

  return {dataPersonel, dataLaporan, dataPohon, fetchPersonel, fetchLaporan, fetchPohon}
})