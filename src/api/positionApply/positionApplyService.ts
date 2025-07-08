import apiClient from "@/lib/apiClient";
import type {
    PositionApply,
    PositionApplyDocumentType,
    ApplyPositionPayload,
    GetPositionAppliesQuery,
} from "@/types/types";

/** GET /api/PositionApply/GetPositionApplies */
export async function fetchPositionApplies(
    { pageSize, pageNumber, search }: GetPositionAppliesQuery = {},
): Promise<PositionApply[]> {
    const { data } = await apiClient.get<PositionApply[]>(
        "/api/PositionApply/GetPositionApplies",
        { params: { pageSize, pageNumber, search } },
    );
    return data;
}

export async function applyPosition({ formData }: ApplyPositionPayload) {
    const { data } = await apiClient.post<PositionApply>(
        "/api/PositionApply/Apply",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } },
    );
    return data;
}

/** GET /api/PositionApply/GetPositionApplyDocumentTypes */
export async function fetchPositionApplyDocumentTypes(): Promise<
    PositionApplyDocumentType[]
    > {
    const { data } = await apiClient.get<PositionApplyDocumentType[]>(
        "/api/PositionApply/GetPositionApplyDocumentTypes",
    );
    return data;
}

/** GET /api/PositionApply/HasApplied?positionId=… */
export async function hasApplied(positionId: number): Promise<boolean> {
    const { data } = await apiClient.get<boolean>(
        "/api/PositionApply/HasApplied",
        { params: { positionId } },
    );
    return data;
}
