import { ref } from "vue";
import { useApiFetch } from "@/composables/useApiFetch";


// Tipe dasar untuk respons API
type BaseApiResponse<T> = {
  response: T;
  metaData: {
    message: string;
    code: number | string;
    response_code: string;
  };
};

// Tipe untuk "Tema Laporan"
type ReportType = {
  report_type_id: string;
  report_type_name: string;
};

type ReportTypeResponse = BaseApiResponse<{ result: ReportType[] }>;

// Tipe untuk "Jenis Laporan"
type ReportSubType = {
  sub_report_type_id: string;
  name: string;
};

type ReportSubTypeResponse = BaseApiResponse<{ result: ReportSubType[] }>;

// Tipe untuk "Daerah Militer"
type MilitaryRegion = {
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

type MilitaryRegionResponse = BaseApiResponse<{ data: MilitaryRegion[] }>;


// Tipe untuk Request Body pada POST /report/v2/list
type ReportListRequest = {
  status?: string;
  role_id?: string;
  type?: string;
  subType?: string;
  source?: string;
  date?: {
    start?: string;
    end?: string;
  };
  search?: string;
  pageNumber: number;
  pageSize: number;
};

// Tipe untuk data "ReportListItem" dalam respons
type ReportListItemAuthor = {
  personnel_id: string;
  name: string;
  email: string;
  phone_number: string;
};

type ReportListItemRegion = {
  military_region_id: string;
  name: string;
};

type ReportListItemSubType = {
  name: string;
  sub_report_type_id: string;
};

type ReportListItemDetail = {
  content_type_name: string;
  content_text: string;
};

type ReportListItem = {
  report_id: string;
  report_name: string;
  description: string;
  status_report: string;
  status: string;
  created_at: string;
  updated_at: string;
  author: ReportListItemAuthor;
  source_region: ReportListItemRegion;
  target_region: ReportListItemRegion;
  report_sub_type: ReportListItemSubType;
  details: ReportListItemDetail[];
};

// Tipe untuk Respons POST /report/v2/list
type ReportListResponseData = {
  totalRecords: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  data: ReportListItem[];
};

type ReportListResponse = BaseApiResponse<ReportListResponseData>;


// Tipe untuk Respons DELETE /report/v2/delete/:report_id
type ReportDeleteResponse = {
  report_id: string;
  author_id: string;
  target: string;
  source: string;
  sub_report_type_id: string;
  report_type_id: string;
  report_name: string;
  description: string;
  status_report: string;
  status: string;
  created_at: string;
  updated_at: string;
};

type ReportDeleteApiResponse = BaseApiResponse<ReportDeleteResponse>;


// Tipe untuk "Author" dalam detail laporan
type ReportDetailAuthor = {
  personnel_id: string;
  military_region_id: string;
  role_id: string;
  name: string;
  email: string;
  phone_number: string;
  military_region: {
    military_region_id: string;
    name: string;
  };
  role: {
    role_id: string;
    name: string;
  };
};

// Tipe untuk "Source Region" dan "Target Region" dalam detail laporan
type ReportDetailRegion = {
  military_region_id: string;
  name: string;
};

// Tipe untuk "Report Sub Type" dan "Report Type" dalam detail laporan
type ReportDetailSubType = {
  name: string;
  sub_report_type_id: string;
};

type ReportDetailType = {
  report_type_name: string;
  report_type_id: string;
};

// Tipe untuk "Details" dalam detail laporan
type ReportDetailContent = {
  content_type_name: string;
  content_text: string;
};

// Tipe untuk Respons Detail Laporan
type ReportDetailResponse = {
  report_id: string;
  report_name: string;
  description: string;
  status_report: string;
  status: string;
  created_at: string;
  updated_at: string;
  author: ReportDetailAuthor;
  source_region: ReportDetailRegion;
  target_region: ReportDetailRegion;
  report_sub_type: ReportDetailSubType;
  report_type: ReportDetailType;
  details: ReportDetailContent[];
};

type ReportOutRequest = {
  status?: string;
  role_id?: string;
  type?: string;
  subType?: string;
  source?: string;
  date?: {
    start?: string;
    end?: string;
  };
  search?: string;
  pageNumber: number;
  pageSize: number;
};

// Tipe untuk Data Item pada Response POST /report/v2/sent
type ReportOutItem = {
  report_id: string;
  report_name: string;
  description: string;
  status_report: string;
  status: string;
  created_at: string;
  updated_at: string;
  report_sub_type: {
    name: string;
    sub_report_type_id: string;
  };
  report_type: {
    report_type_name: string;
    report_type_id: string;
  };
  // Properti lainnya dapat ditambahkan sesuai kebutuhan
};

// Tipe untuk Respons POST /report/v2/sent
type ReportOutResponseData = {
  totalRecords: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  data: ReportOutItem[];
};

type ReportDetailApiResponse = BaseApiResponse<ReportDetailResponse>;
type ReportOutApiResponse = BaseApiResponse<ReportOutResponseData>;


// State management untuk data dropdown
const temaLaporanList = ref<ReportType[]>([]);
const jenisLaporanList = ref<ReportSubType[]>([]);
const daerahMiliterList = ref<MilitaryRegion[]>([]);

// State management untuk data list laporan
const reportList = ref<ReportListItem[]>([]);
const totalRecords = ref<number>(0);
const totalPages = ref<number>(0);
const currentPage = ref<number>(1);
const reportPageSize = ref<number>(5);


export function useReportMemberApi() {

  // Fetch "Tema Laporan"
  async function fetchTemaLaporan(): Promise<BaseApiResponse<{ result: ReportType[] }>> {
    const response = await useApiFetch<ReportTypeResponse>("/report/v2/type", {
      method: "GET",
    });

    if (response.data?.response?.result) {
      temaLaporanList.value = response.data.response.result;
    }

    return response.data;
  }

  // Fetch "Jenis Laporan"
  async function fetchJenisLaporan(): Promise<BaseApiResponse<{ result: ReportSubType[] }>> {
    const response = await useApiFetch<ReportSubTypeResponse>("/report/v2/type-sub", {
      method: "GET",
    });

    if (response.data?.response?.result) {
      jenisLaporanList.value = response.data.response.result;
    }

    return response.data;
  }

  // Fetch "Daerah Militer"
  async function fetchDaerahMiliter(): Promise<BaseApiResponse<{ data: MilitaryRegion[] }>> {
    const response = await useApiFetch<MilitaryRegionResponse>("/military-region/v2/list", {
      method: "GET",
    });

    if (response.data?.response?.data) {
      daerahMiliterList.value = response.data.response.data;
    }

    return response.data;
  }

  // Fungsi untuk POST /report/v2/list
  async function fetchReportList(reqBody: ReportListRequest): Promise<BaseApiResponse<ReportListResponseData>> {
    const response = await useApiFetch<ReportListResponse>(
      "/report/v2/list",
      {
        method: "POST",
        data: reqBody,
      }
    );

    if (response.data?.response?.data) {
      reportList.value = response.data.response.data;
      totalRecords.value = response.data.response.totalRecords;
      totalPages.value = response.data.response.totalPages;
      currentPage.value = response.data.response.currentPage;
      reportPageSize.value = response.data.response.pageSize;
    }

    return response.data;
  }

  // Fungsi untuk PATCH /report/v2/delete/:report_id
  async function deleteReport(report_id: string): Promise<BaseApiResponse<ReportDeleteResponse>> {
    const response = await useApiFetch<ReportDeleteApiResponse>(
      `/report/v2/delete/${report_id}`,
      {
        method: "PATCH",
      }
    );

    return response.data;
  }

  async function reportOut(reqBody: ReportOutRequest): Promise<BaseApiResponse<ReportOutResponseData>> {
    const response = await useApiFetch<ReportOutApiResponse>(
      "/report/v2/sent",
      {
        method: "POST",
        data: reqBody,
      }
    );

    if (response.data?.response?.data) {
      totalRecords.value = response.data.response.totalRecords;
      totalPages.value = response.data.response.totalPages;
      currentPage.value = response.data.response.currentPage;
      reportPageSize.value = response.data.response.pageSize;
    }

    return response.data;
  }

  // Fungsi untuk GET /report/v2/detail/:report_id
  async function fetchReportDetail(report_id: string): Promise<BaseApiResponse<ReportDetailResponse>> {
    const response = await useApiFetch<ReportDetailApiResponse>(
      `/report/v2/detail/${report_id}`,
      {
        method: "GET",
      }
    );

    return response.data;
  }

  return {
    // State management
    reportOut,
    temaLaporanList,
    jenisLaporanList,
    daerahMiliterList,
    reportList,
    totalRecords,
    totalPages,
    currentPage,
    reportPageSize,

    // Fetch functions
    fetchTemaLaporan,
    fetchJenisLaporan,
    fetchDaerahMiliter,
    fetchReportList,
    deleteReport,
    fetchReportDetail,
  };
}
