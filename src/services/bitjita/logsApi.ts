import type { StorageLogsResponse } from "../../types/Log";

export const fetchStorageLogs = async (
  buildingId: string
): Promise<StorageLogsResponse> => {
  const res = await fetch(
    `/api/logs/storage?buildingEntityId=${buildingId}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch logs");
  }

  return res.json();
};