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


export const usePelaporanPersonel = defineStore('data', () => {
  const dataPersonel = ref<DataPersonel | null>(null)
  const dataLaporan = ref<DataLaporan | null>(null)
  
  async function fetchPersonel() {
    const {data,error} = await useApiFetch("/members/v1/list");
    console.log(error)
    dataPersonel.value = data.value as DataPersonel;
  }

  async function fetchLaporan() {
    const {data} = await useApiFetch("/report/v1/list");
    dataLaporan.value = data.value as DataLaporan;
  }




  return {dataPersonel, dataLaporan, fetchPersonel, fetchLaporan}
})