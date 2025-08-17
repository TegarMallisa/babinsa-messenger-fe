import { ref } from "vue";
import { useApiFetch } from "@/composables/useApiFetch"; // Mengimpor useApiFetch

// Define the type for the hierarchy response
type MilitaryRegionHierarchy = {
  id_daerah_militer: string;
  permission: boolean;
  nama: string;
  alias:string;
  level: number;
  isbypass: boolean;
  personnel: string[];
  region: {
    region_name: string;
    region_level: number;
    region_id?: string;
  }[];
  military_alias: {
    military_alias_id: string;
    military_region_name: string;
    military_region_alias: string;
    created_at: string;
    updated_at: string;
  };
  children: MilitaryRegionHierarchy[]; // Ensure that we get the children as well
};

// Define the type for Military Alias
type MilitaryAlias = {
  military_alias_id: string;
  military_region_name: string;
  military_region_alias: string;
};

type CreateMilitaryRegionPayload = {
  parent: string;
  military_alias_id: string;
  level: string;
  name: string;
  code: string;
  alias: string;
  isbypass: string;
  region_id: string[];
};

// State management
const militaryRegionHierarchy = ref<MilitaryRegionHierarchy | null>(null);
const militaryAliases = ref<MilitaryAlias[] | null>(null);

export function useMilitaryRegionApi() {
  // Fetch military region hierarchy
  async function fetchMilitaryRegionHierarchy() {
    try {
      const response = await useApiFetch<{ response: { data: MilitaryRegionHierarchy } }>(
        "/military-region/v2/hierarchy"
      );

      // Pastikan response.data.response.data sesuai dengan struktur yang dibutuhkan
      if (response.data && response.data.response && response.data.response.data) {
        // Simpan data dari response ke dalam state militaryRegionHierarchy
        militaryRegionHierarchy.value = response.data.response.data;
      }
      return response;
    } catch (error) {
      console.error("Error fetching military region hierarchy:", error);
      throw error;
    }
  }

  // Fetch military aliases
  async function fetchMilitaryAliases() {
    try {
      const response = await useApiFetch<{ response: MilitaryAlias[] }>(
        "/military-region/v2/militer-alias"
      );
      
      // Hanya simpan field yang dibutuhkan: military_region_name dan military_region_alias
      militaryAliases.value = response.data.response.map(alias => ({
        military_alias_id: alias.military_alias_id,
        military_region_name: alias.military_region_name,
        military_region_alias: alias.military_region_alias,
      }));

      return response;
    } catch (error) {
      console.error("Error fetching military aliases:", error);
      throw error;
    }
  }


  // Create military region hierarchy (POST)
  async function createMilitaryRegionHierarchy(payload: CreateMilitaryRegionPayload){
    try {
      const response = await useApiFetch<{ response: { data: any }; metaData: { message: string; code: number; response_code: string } }>(
        "/military-region/v2/create-hierarchy",
        {
          method: "POST",
          data: payload,
        }
      );
      console.log("Create Military Region Hierarchy response:", response.data);
      return response;
    } catch (error) {
      console.error("Error creating military region hierarchy:", error);
      throw error;
    }
  }

  return {
    militaryRegionHierarchy,
    militaryAliases,
    
    fetchMilitaryRegionHierarchy,
    fetchMilitaryAliases,
    createMilitaryRegionHierarchy,
  };
}
