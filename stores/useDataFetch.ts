import type { List } from "@amcharts/amcharts5/.internal/core/util/List";
import { defineStore } from "pinia";
import { useApiFetch } from "~/composables/useApiFetch";


// Data Personel
type DataPersonel = {
  id_personil: string;
  noregis_personil: string;
  nama: string;
  jabatan: string;
  Daerah_militer: string;
  atasan: string;
  tgl_dibuat: string;
}

type DetailPersonel = {
  id_personil: string;
  username: string;
  gambar: string;
  noregis_personil: string;
  nama_lengkap: string;
  nik: string;
  no_hp: string;
  email: string;
  nama_atasan: string;
  id_atasan: string;
  daerah_militer: string;
  satuan_militer: string;
  kode_daerah_militer: string;
  wilayah_militer: string;
}

type filterPersonel = {
  startDate: string;
  endDate: string;
  levelDaerahMiliter: string;
  jabatan: string;
  index: string;
}

type searchPersonel = {
  search: string;
  index: string;
}



// Data Laporan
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
  index: string;
}

type DataPohon = {
  id_personil: string,
  wilayah: string,
  nama: string,
  children: NodeList
}

type DataTabelPohon = {
  id_personil: string,
  noregis_personil: string,
  akun_personil: string,
  nama_dapil: string,
  wilayah: string,
}

type searchPohon = {
  search: string;
  index: string;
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


type updatePohon =
  {
    noregis_personil: String,
    nama: String,
    email: String,
    no_hp: String,
    id_daerah_militer: String,
    id_wilayah_kerja: String,
    id_atasan: String,
    gambar: String,
  }

type register = {
  noregis_personil: String,
  nik: String,
  nama: String,
  username: String,
  email: String,
  no_hp: String,
  id_daerah_militer: String,
  id_wilayah_kerja: String,
  id_atasan: String,
  gambar: String,
  jabatan: String,
}
type editPersonil = {
  noregis_personil: String,
  nik: String,
  nama: String,
  email: String,
  no_hp: String,
  id_daerah_militer: String,
  id_wilayah_kerja: String,
  id_atasan: String,
  gambar: String,
  jabatan: String,
  status: String
}


export const useDataFetch = defineStore('data', () => {
  // Manajemen Babinsa
  const dataPersonel = ref<DataPersonel | null>(null)
  const detailPersonel = ref<DetailPersonel | null>(null)


  const dataLaporan = ref<DataLaporan | null>(null)
  const dataPohon = ref<DataPohon | null>(null)
  const dataTabelPohon = ref<DataTabelPohon | null>(null)
  const dataJenisLaporan = ref<DataJenisLaporan | null>(null)
  const dataJabatan = ref<DataJabatan | null>(null)
  const dataDaerahMiliter = ref<DaerahMiliter | null>(null)

  // Manajemen Babinsa
  async function fetchPersonel(page: string) {
    const { data, error } = await useApiFetch("/members/v1/list/" + page);
    dataPersonel.value = data.value as DataPersonel;
    return data
  }
  async function fetchDetailPersonel(uid: string) {
    const { data, error } = await useApiFetch("/members/v1/detail/" + uid);
    dataPersonel.value = data.value as DataPersonel;
    return data
  }
  async function fetchFilterPersonel(filterPersonel: filterPersonel) {
    const filterLaporam = await useApiFetch("/members/v1/filter", { method: "POST", body: filterPersonel });
    return filterLaporam
  }
  async function deletePersonel(uid: string) {
    const deletePersonel = await useApiFetch("/members/v1/delete/" + uid, { method: "DELETE" });
    return deletePersonel
  }
  async function registerPersonel(reqBody: register) {
    console.log(reqBody)
    const registerPersonel = await useApiFetch("/members/v1/register", { method: "POST", body: reqBody });
    return registerPersonel
  }
  async function editPersonel(id_personil: String, reqBody: editPersonil) {
    console.log(reqBody)
    const registerPersonel = await useApiFetch("/members/v1/update/" + id_personil, { method: "PUT", body: reqBody });
    return registerPersonel
  }

  async function fetchSearchPersonel(search: searchPersonel) {
    const searchPersonel = await useApiFetch("/members/v1/search/" + search.search + '/' + search.index);
    return searchPersonel
  }
  async function downloadPersonil() {
    const downloadPersonil = await useApiFetch("/members/v1/download-data");
    return downloadPersonil
  }

  // Manajemen Laporan
  async function fetchLaporan(page: string) {
    const { data, error } = await useApiFetch("/report/v1/list/" + page);
    console.log('ceklap', error)
    dataLaporan.value = data.value as DataLaporan;
    return data
  }
  async function fetchDetailLaporan(id_laporan: string) {
    const { data, error } = await useApiFetch("/report/v1/detail/" + id_laporan);
    console.log("cekkkkk error", error)
    dataPersonel.value = data.value as DataPersonel;
    return data
  }
  async function fetchFilterLaporan(filterLaporan: filterLaporan) {
    const filteredPersonel = await useApiFetch("/report/v1/filter", { method: "POST", body: filterLaporan });
    return filteredPersonel
  }
  async function fetchSearchLaporan(search: searchPersonel) {
    const searchPersonel = await useApiFetch("/report/v1/search/" + search.search + '/' + search.index);
    return searchPersonel
  }
  async function downloadLaporan() {
    const downloadLaporan = await useApiFetch("/report/v1/download-data");
    return downloadLaporan
  }
  async function deleteLaporan(id_laporan: String) {
    const deleteLaporan = await useApiFetch("/report/v1/delete/"+id_laporan, { method: "DELETE" });
    return deleteLaporan
  }

  // Pohon Komando
  async function fetchDataPohon(page: string) {
    const { data, error } = await useApiFetch("/members/v1/structure-table/" + page);
    dataTabelPohon.value = data.value as DataTabelPohon;
    return data
  }

  async function fetchDetailTabelPohon(uid: string) {
    const { data, error } = await useApiFetch("/members/v1/detail-structure/" + uid);
    dataPersonel.value = data.value as DataPersonel;
    return data
  }

  async function fetchSearchPohon(search: searchPohon) {
    const searchPersonel = await useApiFetch("/members/v1/structure-table-search/" + search.search + '/' + search.index);
    return searchPersonel
  }

  async function fetchPohon() {
    const { data, error } = await useApiFetch("/members/v1/structure");
    console.log(error)
    dataPohon.value = data.value as DataPohon;
  }
  async function editDataPohon(uid: string, reqBody: updatePohon) {
    const edit = await useApiFetch("/members/v1/update-structure/" + uid, {
      method: "PUT",
      body: reqBody,
    });
    return edit
  }
  async function downloadDataPohon() {
    const downloadDataPohon = await useApiFetch("/members/v1/download-structure-data");
    return downloadDataPohon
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


  async function fetchDropdownSatuanMiliter() {
    const satuanMiliter = await useApiFetch("/military-units/v1/dropdown-militer");
    return satuanMiliter
  }
  async function fetchDropdownAtasan(code: string) {
    const atasan = await useApiFetch("/military-units/v1/dropdown-atasan/" + code);
    return atasan
  }
  async function fetchDropdownWilayahMiliter(code: string) {
    const wilayahMiliter = await useApiFetch("/military-units/v1/dropdown-wilayah-militer/" + code);
    return wilayahMiliter
  }



  return {
    dataPersonel,
    detailPersonel,
    dataLaporan,
    dataPohon,
    dataJenisLaporan,
    dataJabatan,
    dataDaerahMiliter,

    dataTabelPohon,

    fetchFilterPersonel,
    fetchSearchPersonel,
    fetchDetailPersonel,
    registerPersonel,
    deletePersonel,
    editPersonel,
    downloadPersonil,


    fetchLaporan,
    fetchDetailLaporan,
    fetchFilterLaporan,
    fetchSearchLaporan,
    downloadLaporan,
    deleteLaporan,


    fetchDaerahMiliter,
    fetchJabatan,
    fetchJenisLaporan,
    fetchPersonel,

    fetchPohon,
    fetchDataPohon,
    fetchSearchPohon,
    fetchDetailTabelPohon,
    editDataPohon,
    downloadDataPohon,

    fetchDropdownSatuanMiliter,
    fetchDropdownAtasan,
    fetchDropdownWilayahMiliter
  }

})