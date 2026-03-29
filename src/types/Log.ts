// https://bitjita.com/api/logs/storage?buildingEntityId=648518346369563399
export interface StorageLogsResponse {
  logs: StorageLog[];
  items: StorageItem[];
  cargos: StorageItem[];
}
export interface StorageLog {
  id: string;
  objectEntityId: string;
  subjectEntityId: string;
  subjectName: string;
  subjectType: string;
  data: StorageLogData;
  timestamp: string;
  daysSinceEpoch: number;
  regionId: number;
  building: StorageLogBuilding;
}
export interface StorageLogData {
  type: string;
  item_id: number;
  quantity: number;
  item_type: string;
}
export interface StorageLogBuilding {
  entityId: string;
  buildingDescriptionId: number;
  buildingName: string;
  iconAssetName: string;
}
export interface StorageItem {
  id: number;
  name: string;
  iconAssetName: string;
  tier: number;
  rarityStr: string;
  tag: string;
}
