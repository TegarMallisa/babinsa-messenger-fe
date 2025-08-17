import { ref } from "vue";
import { useApiFetch } from "@/composables/useApiFetch"; // Mengimpor useApiFetch

// Define the types for the response data
type Region = {
  region_id: string;
  region_name: string;
  region_level: number;
  parent: string;
  isRegionSelected: boolean;
};

type ApiResponse<T> = {
  response: T;
  metaData: {
    message: string;
    code: number;
    response_code: string;
  };
};

// State management

const regionsByLevel = ref<Region[] | null>(null);

export function useRegionApi() {

  // Fetch regions by province level
  async function fetchRegionsByLevel(militaryRegionId: string) {
    try {
      const response = await useApiFetch<ApiResponse<Region[]>>(`/master-data/v2/region/${militaryRegionId}`);
      regionsByLevel.value = response.data.response;
      return response;
    } catch (error) {
      console.error("Error fetching regions by level:", error);
      throw error;
    }
  }

  return {
    regionsByLevel,
    fetchRegionsByLevel,
  };
}
