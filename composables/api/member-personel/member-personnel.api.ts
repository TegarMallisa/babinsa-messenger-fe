import { ref } from 'vue';
import { useApiFetch } from '@/composables/useApiFetch'; // Import useApiFetch

// Tipe untuk personnel
type Personnel = {
  personnel_id: string;
  username: string;
  name: string;
  email: string;
  phone_number: string;
  personnel_status: number;
  created_at: string;
  updated_at: string;
};

// Fungsi untuk mengonsumsi API
export function useMemberPersonnelApi() {
  // State untuk menyimpan daftar personnel
  const personnelList = ref<Personnel[]>([]);

  // Fungsi untuk mengambil daftar personnel
  async function fetchPersonnelList() {
    const response = await useApiFetch<{ response: Personnel[] }>("/account/v1/list");
    
    // Mengakses data.response yang sudah diketikkan dengan benar
    personnelList.value = response.data.response;
    return response;
  }

  // Mengembalikan state dan fungsi untuk mengakses data
  return {
    personnelList,
    fetchPersonnelList,
  };
}
