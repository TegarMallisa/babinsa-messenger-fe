import {defineStore} from "pinia";


type DataPohon = {
    id_personil: string,
    wilayah: string,
    nama: string,
    children: NodeList
}


export const useKonfigurasi= defineStore('data', () => {
  const dataPohon = ref<DataPohon | null>(null)
  
  async function fetchPohon() {
    const {data,error} = await useApiFetch("/members/v1/structure");
    console.log(error)
    dataPohon.value = data.value as DataPohon;
  }

  return {dataPohon, fetchPohon}
})