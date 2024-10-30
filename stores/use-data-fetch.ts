import { ref } from 'vue';
import { useApiFetch } from '~/composables/useApiFetch';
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

interface OTPData {
  email: string;
  otp: string;
}

export function useDataFetch() {
  // State
  const dataPersonel = ref<DataPersonel | null>(null);
  const dataLaporan = ref<DataLaporan | null>(null);
  const dataPohon = ref<DataPohon | null>(null);
  const dataTabelPohon = ref<DataTabelPohon | null>(null);
  const dataJenisLaporan = ref<DataJenisLaporan | null>(null);
  const dataJabatan = ref<DataJabatan | null>(null);
  const dataDaerahMiliter = ref<DaerahMiliter | null>(null);


  //Lupa Password
  async function sendOTP(email: string) {
    return await useApiFetch("/auth/v1/send-otp", {
      method: "POST",
      data: { email },
    });
  }
  
  async function verifyOTP(data: OTPData) {
    return await useApiFetch("/auth/v1/input-otp", {
      method: "POST",
      data,
    });
  }
  
  interface ResetPasswordData {
    email: string;
    newPassword: string;
    confirmPassword: string;
  }
  
  async function resetPassword(data: ResetPasswordData) {
    return await useApiFetch("/auth/v1/new-password", {
      method: "PATCH",
      data,
    });
  }

  // Manajemen Personel
  async function fetchPersonel(page: string) {
    const response = await useApiFetch<DataPersonel>("/members/v1/list/" + page);
    dataPersonel.value = response.data;
    return response;
  }

  async function fetchDetailPersonel(uid: string) {
    const response = await useApiFetch<DataPersonel>("/members/v1/detail/" + uid);
    dataPersonel.value = response.data;
    return response;
  }

  async function fetchFilterPersonel(filterPersonel: filterPersonel) {
    const response = await useApiFetch<DataPersonel>("/members/v1/filter", { method: "POST", data: filterPersonel });
    return response;
  }

  async function deletePersonel(uid: string) {
    const response = await useApiFetch("/members/v1/delete/" + uid, { method: "DELETE" });
    return response;
  }

  async function registerPersonel(reqBody: register) {
    const response = await useApiFetch("/members/v1/register", { method: "POST", data: reqBody });
    return response;
  }

  async function editPersonel(id_personil: string, reqBody: editPersonil) {
    const response = await useApiFetch("/members/v1/update/" + id_personil, { method: "PUT", data: reqBody });
    return response;
  }

  async function fetchSearchPersonel(search: searchPersonel) {
    const response = await useApiFetch("/members/v1/search/" + search.search + '/' + search.index);
    return response;
  }

  async function downloadPersonil() {
    const response = await useApiFetch("/members/v1/download-data");
    return response;
  }

  // Manajemen Laporan
  async function fetchLaporan(page: string) {
    const response = await useApiFetch<DataLaporan>("/report/v1/list/" + page);
    dataLaporan.value = response.data;
    return response;
  }

  async function fetchDetailLaporan(id_laporan: string) {
    const response = await useApiFetch<DataPersonel>("/report/v1/detail/" + id_laporan);
    dataPersonel.value = response.data;
    return response;
  }

  async function fetchFilterLaporan(filterLaporan: filterLaporan) {
    const response = await useApiFetch("/report/v1/filter", { method: "POST", data: filterLaporan });
    return response;
  }

  async function fetchSearchLaporan(search: searchPersonel) {
    const response = await useApiFetch("/report/v1/search/" + search.search + '/' + search.index);
    return response;
  }

  async function downloadLaporan() {
    const response = await useApiFetch("/report/v1/download-data");
    return response;
  }

  async function deleteLaporan(id_laporan: string) {
    const response = await useApiFetch("/report/v1/delete/" + id_laporan, { method: "DELETE" });
    return response;
  }

  // Pohon Komando
  async function fetchDataPohon(page: string) {
    const response = await useApiFetch<DataTabelPohon>("/members/v1/structure-table/" + page);
    dataTabelPohon.value = response.data;
    return response;
  }

  async function fetchDetailTabelPohon(uid: string) {
    const response = await useApiFetch<DataPersonel>("/members/v1/detail-structure/" + uid);
    dataPersonel.value = response.data;
    return response;
  }

  async function fetchSearchPohon(search: searchPohon) {
    const response = await useApiFetch("/members/v1/structure-table-search/" + search.search + '/' + search.index);
    return response;
  }

  async function fetchPohon() {
    const response = await useApiFetch<DataPohon>("/members/v1/structure");
    dataPohon.value = response.data;
    console.log(dataPohon.value);
    
    return response;
  }

  async function editDataPohon(uid: string, reqBody: updatePohon) {
    const response = await useApiFetch("/members/v1/update-structure/" + uid, { method: "PUT", data: reqBody });
    return response;
  }

  async function downloadDataPohon() {
    const response = await useApiFetch("/members/v1/download-structure-data");
    return response;
  }

  // Filtering
  async function fetchJenisLaporan() {
    const response = await useApiFetch<DataJenisLaporan>("/military-units/v1/dropdown-jenis");
    dataJenisLaporan.value = response.data;
    return response;
  }

  async function fetchJabatan() {
    const response = await useApiFetch<DataJabatan>("/military-units/v1/dropdown-jabatan");
    dataJabatan.value = response.data;
    return response;
  }

  async function fetchDaerahMiliter() {
    const response = await useApiFetch<DaerahMiliter>("/military-units/v1/dropdown-jenis-militer");
    dataDaerahMiliter.value = response.data;
    return response;
  }

  async function fetchDropdownSatuanMiliter() {
    const response = await useApiFetch("/military-units/v1/dropdown-militer");
    return response;
  }

  async function fetchDropdownAtasan(code: string) {
    const response = await useApiFetch("/military-units/v1/dropdown-atasan/" + code);
    return response;
  }

  async function fetchDropdownWilayahMiliter(code: string) {
    const response = await useApiFetch("/military-units/v1/dropdown-wilayah-militer/" + code);
    return response;
  }

  return {
    sendOTP,
    verifyOTP,
    resetPassword,
    dataPersonel,
    dataLaporan,
    dataPohon,
    dataTabelPohon,
    dataJenisLaporan,
    dataJabatan,
    dataDaerahMiliter,

    fetchPersonel,
    fetchDetailPersonel,
    fetchFilterPersonel,
    deletePersonel,
    registerPersonel,
    editPersonel,
    fetchSearchPersonel,
    downloadPersonil,

    fetchLaporan,
    fetchDetailLaporan,
    fetchFilterLaporan,
    fetchSearchLaporan,
    downloadLaporan,
    deleteLaporan,

    fetchDataPohon,
    fetchDetailTabelPohon,
    fetchSearchPohon,
    fetchPohon,
    editDataPohon,
    downloadDataPohon,

    fetchJenisLaporan,
    fetchJabatan,
    fetchDaerahMiliter,
    fetchDropdownSatuanMiliter,
    fetchDropdownAtasan,
    fetchDropdownWilayahMiliter,
  };
}

