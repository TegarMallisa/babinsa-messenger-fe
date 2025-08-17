import { ref } from "vue";
import { useApiFetch } from "@/composables/useApiFetch";

type BaseApiResponse<T> = {
  response: T;
  metaData: {
    message: string;
    code: string;
    response_code: string;
  };
};

type SubReportType = {
  sub_report_type_id: string;
  report_type_id: string;
  name: string;
};

type SubReportTypeResponse = BaseApiResponse<SubReportType[]>;

type ReportType = {
  report_type_id: string;
  report_type_name: string;
};

type ReportTypeResponse = BaseApiResponse<{
  result: ReportType[];
}>;

type Target = {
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
};

type TargetResponse = BaseApiResponse<Target[]>;

type TypeTheme = {
  content_theme_id: string;
  name: string;
  parentId: string;
  level: number;
  created_at?: string;
  content_text?: string | null;
  children: TypeTheme[];
};

type TypeThemeResponse = BaseApiResponse<TypeTheme[]>;

// Tipe untuk permintaan POST /report/v2/select
type GenerateResumeRequest = {
  report_id: string[];
};

// Tipe untuk respons POST /report/v2/select
type GenerateResumeResponse = BaseApiResponse<TypeTheme[]>;

type CreateReportRequest = {
  report_name: string;
  description: string;
  report_type_id: string;
  sub_report_type_id: string;
  target: string;
  status_report: string;
  location_description?: string | null;
  location_detail?: string | null;
  datetime_reported?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  details: Array<{
    content_theme_id: string;
    content_text?: string | null;
  }>;
};

type CreateReportResponse = BaseApiResponse<{
  created_at: string;
  updated_at: string;
  report_id: string;
  report_name: string;
  description: string;
  status_report: string;
  status: string;
  author_id: string;
  report_type_id: string;
  sub_report_type_id: string;
  source: string;
  target: string;
}>;

type UpdateReportRequest = {
  report_id: string; 
  report_name: string;
  description: string;
  report_type_id: string;
  sub_report_type_id: string;
  target: string;
  status_report: string;
  location_description?: string | null;
  location_detail?: string | null;
  datetime_reported?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  details: Array<{
    content_theme_id: string;
    content_text?: string | null;
  }>;
};

type UpdateReportResponse = BaseApiResponse<{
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
}>;

// Ref untuk menyimpan data yang diambil dari API
const subReportTypes = ref<SubReportType[] | null>(null);
const reportTypes = ref<ReportType[] | null>(null);
const targets = ref<Target[] | null>(null);
const typeThemes = ref<TypeTheme[] | null>(null);
const generatedResume = ref<TypeTheme[] | null>(null); // Ref baru untuk respons generateResume

export function useCreateReportApi() {
  async function fetchSubReportTypes(
    report_type_id: string
  ): Promise<SubReportTypeResponse | undefined> {
    const response = await useApiFetch<SubReportTypeResponse>(
      `/create-report/v2/sub-theme/${report_type_id}`,
      {
        method: "GET",
      }
    );

    if (response.data?.response) {
      subReportTypes.value = response.data.response;
    } else {
      subReportTypes.value = null;
    }

    return response.data;
  }

  async function fetchReportTypes(): Promise<ReportTypeResponse | undefined> {
    const response = await useApiFetch<ReportTypeResponse>(
      "/report/v2/type",
      {
        method: "GET",
      }
    );

    if (response.data?.response?.result) {
      reportTypes.value = response.data.response.result;
    } else {
      reportTypes.value = null;
    }

    return response.data;
  }

  async function fetchTargets(): Promise<TargetResponse | undefined> {
    const response = await useApiFetch<TargetResponse>(
      "/create-report/v2/target",
      {
        method: "GET",
      }
    );

    if (response.data?.response) {
      targets.value = response.data.response;
    } else {
      targets.value = null;
    }

    return response.data;
  }

  async function fetchTypeThemes(
    report_type_id: string
  ): Promise<TypeThemeResponse | undefined> {
    const response = await useApiFetch<TypeThemeResponse>(
      `/create-report/v2/type-theme/${report_type_id}`,
      {
        method: "GET",
      }
    );

    if (response.data?.response) {
      typeThemes.value = response.data.response;
    } else {
      typeThemes.value = null;
    }

    return response.data;
  }

  async function createReport(
    payload: CreateReportRequest
  ): Promise<CreateReportResponse | undefined> {
    const response = await useApiFetch<CreateReportResponse>(
      "/create-report/v2/babinsa",
      {
        method: "POST",
        data: payload,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  }

  async function updateReport(
    payload: UpdateReportRequest
  ): Promise<UpdateReportResponse | undefined> {
    const response = await useApiFetch<UpdateReportResponse>(
      "/create-report/v2/update",
      {
        method: "PATCH",
        data: payload,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  }

  // Fungsi baru untuk POST /report/v2/select dengan nama generateResume
  async function generateResume(
    reportIds: string[]
  ): Promise<GenerateResumeResponse | undefined> {
    const payload: GenerateResumeRequest = {
      report_id: reportIds,
    };

    const response = await useApiFetch<GenerateResumeResponse>(
      "/report/v2/select",
      {
        method: "POST",
        data: payload,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (response.data?.response) {
      generatedResume.value = response.data.response;
    } else {
      generatedResume.value = null;
    }

    return response.data;
  }

  return {
    // State
    subReportTypes,
    reportTypes,
    targets,
    typeThemes,
    generatedResume, // Menambahkan ref generatedResume

    // Actions
    fetchSubReportTypes,
    fetchReportTypes,
    fetchTargets,
    fetchTypeThemes,
    createReport,
    updateReport,
    generateResume, // Menambahkan fungsi generateResume
  };
}
