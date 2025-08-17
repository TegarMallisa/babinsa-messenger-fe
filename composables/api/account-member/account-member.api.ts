import { ref } from "vue";
import { useApiFetch } from "@/composables/useApiFetch";

// Tipe dasar untuk respons API
type BaseApiResponse<T> = {
  response: T;
  metaData: {
    message: string;
    code: string;
    response_code: string;
  };
};

// Tipe untuk Hierarchy Item
type HierarchyItem = {
  military_region_id: string;
  name: string;
  alias: string;
  isChildren: boolean;
};

// Tipe untuk Daftar Daerah Militer
type MilitaryRegionList = {
  id_daerah_militer: string;
  nama: string;
  alias: string;
  parent: string;
  level: number;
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
};

// Tipe untuk Role
type Role = {
  role_id: string;
  name: string;
  description: string;
  alias: string;
};

// Tipe untuk Payload Pembuatan Akun
type CreateAccountPayload = {
  role_id: string;
  military_region_id: string;
  username: string;
  registry_number: string;
  email: string;
  phone_number: string;
  name: string;
  nik: string;
  password: string;
  file_name: string;
  file_name_label: string;
};

// Tipe untuk Payload List Accounts
type ListAccountsPayload = {
  role_id?: string;
  military_region_id?: string;
  page: number;
  pageSize: number;
  startDate?: string;
  endDate?: string;
  search?: string;
};

// Tipe untuk Pagination
type Pagination = {
  page: number;
  pageSize: number;
  totalPersonnelCount: number;
  totalPages: number;
};

// Tipe untuk Data Personnel
type Personnel = {
  personnel_id: string;
  name: string;
  role_id: string;
  role_name: string;
  military_region_id: string;
  military_region_name: string;
  military_region_alias: string;
  username: string;
  registry_number: string;
  email: string;
  phone_number: string;
  nik: string;
  password: string;
  personnel_status: number | string;
  file_name: string;
  file_name_label: string;
  created_at: string;
  updated_at: string;
  atasan: string;
};

// Tipe untuk Respons List Accounts
type ListAccountsResponse = BaseApiResponse<{
  permission: boolean;
  role_user: string;
  personnel: Personnel[];
  pagination: Pagination;
}>;

// Tipe untuk Payload Update Account
type UpdateAccountPayload = {
  personnel_id: string;
  role_id: string;
  military_region_id: string;
  username: string;
  registry_number: string;
  email: string;
  phone_number: string;
  name: string;
  nik: string;
  personnel_status: number;
  file_name: string;
  file_name_label: string;
};

// Tipe untuk Respons Update Account
type UpdateAccountResponse = BaseApiResponse<Personnel>;

// Tipe untuk Respons Delete Account
type DeleteAccountResponse = BaseApiResponse<{
  personnel_id: string;
  personnel_status: string;
  updated_at: string;
}>;

// Tipe untuk Respons Account Detail dengan Struktur Baru
type AccountDetailResponse = BaseApiResponse<{
  data: {
    personnel: Personnel;
    hierarchy: HierarchyItem[];
  };
}>;

// Tipe untuk Respons RegionUser API
type RegionUserResponse = {
  military_region_id: string;
  military_alias_id: string;
  parent: string;
  code: string;
  name: string;
  alias: string;
  level: number;
  isbypass: boolean;
  created_at: string;
  updated_at: string;
  isChildren: boolean;
};
type RegionUserApiResponse = BaseApiResponse<RegionUserResponse>;

// Tipe untuk Respons Dropdown Militer Parent
type DropdownMiliterParentApiResponse = BaseApiResponse<HierarchyItem[]>;

// Tipe untuk Respons Role Parent API
type RoleParentApiResponse = BaseApiResponse<Role[]>;

// State management
const militaryRegionList = ref<MilitaryRegionList[] | null>(null);
const roles = ref<Role[] | null>(null);
const accountList = ref<Personnel[] | null>(null);
const pagination = ref<Pagination | null>(null);
const permission = ref<boolean | null>(null);
const roleUser = ref<string | null>(null);
const accountDetail = ref<Personnel | null>(null);

// State untuk RegionUser
const regionUser = ref<RegionUserResponse | null>(null);

// State untuk Dropdown Militer Parent
const dropdownMiliterParent = ref<HierarchyItem[] | null>(null);

// State untuk Role berdasarkan Military Region
const rolesByRegion = ref<Role[] | null>(null);

// State untuk Hierarchy
const hierarchy = ref<HierarchyItem[] | null>(null);

export function useAccountMemberApi() {
  // Fetch Dropdown Daerah Militer
  async function fetchMilitaryRegionList() {
    const response = await useApiFetch<BaseApiResponse<{ data: MilitaryRegionList[] }>>(
      "/military-region/v2/list"
    );

    if (response.data?.response?.data) {
      militaryRegionList.value = response.data.response.data;
    }

    return response;
  }

  // Fetch Dropdown Jabatan (Role)
  async function fetchRoles() {
    const response = await useApiFetch<BaseApiResponse<Role[]>>(
      "/master-data/v2/role"
    );

    if (response.data?.response) {
      roles.value = response.data.response;
    }

    return response;
  }

  // Fetch Create Account (Tambah Anggota)
  async function createAccount(payload: CreateAccountPayload) {
    const response = await useApiFetch<BaseApiResponse<any>>(
      "/account/v2/create",
      {
        method: "POST",
        data: payload,
      }
    );
    return response;
  }

  // Fungsi: List Accounts
  async function listAccounts(payload: ListAccountsPayload) {
    const response = await useApiFetch<ListAccountsResponse>(
      "/account/v2/list",
      {
        method: "POST",
        data: payload,
      }
    );

    if (response.data?.response) {
      accountList.value = response.data.response.personnel;
      pagination.value = response.data.response.pagination;
      permission.value = response.data.response.permission;
      roleUser.value = response.data.response.role_user;
    }

    return response;
  }

  // Fetch Update Account
  async function updateAccount(payload: UpdateAccountPayload) {
    const response = await useApiFetch<UpdateAccountResponse>(
      `/account/v2/update`,
      {
        method: "PATCH",
        data: payload,
      }
    );
    return response;
  }

  // Fetch Delete Account
  async function deleteAccount(personnel_id: string) {
    const response = await useApiFetch<DeleteAccountResponse>(
      `/account/v2/delete/${personnel_id}`,
      {
        method: "PATCH",
      }
    );
    return response;
  }

  // Fetch Get Account Detail dengan Struktur Baru
  async function getAccountDetail(personnel_id: string) {
    const response = await useApiFetch<AccountDetailResponse>(
      `/account/v2/detail/${personnel_id}`,
      {
        method: "GET",
      }
    );

    if (response.data?.response?.data?.personnel) {
      accountDetail.value = response.data.response.data.personnel;
      hierarchy.value = response.data.response.data.hierarchy;
    }

    return response;
  }

  // Fetch Region User
  async function fetchRegionUser() {
    const response = await useApiFetch<RegionUserApiResponse>(
      "/military-region/v2/user",
      {
        method: "GET",
      }
    );

    if (response.data?.response) {
      regionUser.value = response.data.response;
    }

    return response;
  }

  // Fetch Dropdown Militer Parent
  async function fetchDropdownMiliterParent(parent: string) {
    const response = await useApiFetch<DropdownMiliterParentApiResponse>(
      `/military-region/v2/dropdown/${parent}`,
      {
        method: "GET",
      }
    );

    if (response.data?.response) {
      dropdownMiliterParent.value = response.data.response;
    }

    return response;
  }

  // Fetch Roles berdasarkan Military Region
  async function fetchRolesByMilitaryRegion(military_region_id: string, personnel_id?: string): Promise<BaseApiResponse<Role[]>> {
    let endpoint = `/account/v2/role/${military_region_id}`;
    if (personnel_id && personnel_id.trim() !== '') {
      endpoint = `/account/v2/role/${military_region_id}/${personnel_id}`;
    }
  
    const response = await useApiFetch<RoleParentApiResponse>(
      endpoint,
      {
        method: "GET",
      }
    );
  
    if (response.data?.response) {
      rolesByRegion.value = response.data.response;
    }
  
    return response.data;
  }

  return {
    roles,
    militaryRegionList,
    accountList,
    pagination,
    permission,
    roleUser,
    accountDetail,
    regionUser,
    dropdownMiliterParent,
    rolesByRegion,
    hierarchy,
    fetchMilitaryRegionList,
    fetchRoles,
    createAccount,
    listAccounts,
    updateAccount,
    deleteAccount,
    getAccountDetail,
    fetchRegionUser,
    fetchDropdownMiliterParent,
    fetchRolesByMilitaryRegion,
  };
}
