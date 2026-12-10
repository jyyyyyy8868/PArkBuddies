// Data storage service — park data management + import validation
// Supports future import of JSON/CSV/GeoJSON, validates duplicate records, missing fields and invalid coordinates

import type { DataStorageService, ImportResult } from "./interfaces";
import type { Park } from "../models/types";
import { demoParks } from "../data/parks";
import { yangpuParks } from "../data/yangpuParks";
import { currentLang } from "@/store/useLangStore";

const en = () => currentLang() === "en";

export class DataStorageServiceImpl implements DataStorageService {
  private parks: Park[] = [...demoParks, ...yangpuParks];

  getParks(): Park[] {
    return this.parks;
  }

  getPark(parkId: string): Park | undefined {
    return this.parks.find((p) => p.id === parkId);
  }

  validateCoordinates(lng: number, lat: number): boolean {
    // Shanghai park coordinate range: longitude 121.0-121.8, latitude 30.8-31.5
    return (
      typeof lng === "number" &&
      typeof lat === "number" &&
      !isNaN(lng) &&
      !isNaN(lat) &&
      lng >= 121.0 &&
      lng <= 121.8 &&
      lat >= 30.8 &&
      lat <= 31.5
    );
  }

  validatePark(data: unknown): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    const p = data as Record<string, unknown>;

    if (!p || typeof p !== "object") {
      return { valid: false, errors: [en() ? "Invalid data format" : "数据格式无效"] };
    }

    // Required field validation
    const requiredFields: [string, string][] = [
      ["id", "string"],
      ["name", "string"],
      ["district", "string"],
      ["intro", "string"],
      ["lng", "number"],
      ["lat", "number"],
    ];

    for (const [field, type] of requiredFields) {
      if (p[field] === undefined || p[field] === null || p[field] === "") {
        errors.push(en() ? `Missing required field: ${field}` : `缺少必填字段：${field}`);
      } else if (typeof p[field] !== type) {
        errors.push(en() ? `Field ${field} type should be ${type}` : `字段 ${field} 类型应为 ${type}`);
      }
    }

    // Coordinate validation
    if (typeof p.lng === "number" && typeof p.lat === "number") {
      if (!this.validateCoordinates(p.lng as number, p.lat as number)) {
        errors.push(en() ? "Coordinates not within valid Shanghai range" : "坐标不在上海有效范围内");
      }
    }

    return { valid: errors.length === 0, errors };
  }

  importParksFromJSON(json: string, mergeMode: "replace" | "append" = "append"): ImportResult {
    const errors: string[] = [];
    let imported = 0;
    let skipped = 0;

    let parsed: unknown;
    try {
      parsed = JSON.parse(json);
    } catch {
      return {
        success: false,
        imported: 0,
        skipped: 0,
        errors: [en() ? "JSON format error, cannot parse" : "JSON 格式错误，无法解析"],
      };
    }

    const items = Array.isArray(parsed) ? parsed : [parsed];
    const newParks: Park[] = [];

    if (mergeMode === "replace") {
      this.parks = [];
    }

    for (const item of items) {
      const { valid, errors: itemErrors } = this.validatePark(item);
      if (!valid) {
        skipped++;
        errors.push(`Record ${(item as { id?: string }).id ?? "unknown"}: ${itemErrors.join(", ")}`);
        continue;
      }

      const park = item as Park;
      // Duplicate validation
      if (this.parks.some((p) => p.id === park.id) || newParks.some((p) => p.id === park.id)) {
        skipped++;
        errors.push(en() ? `Park ID "${park.id}" already exists, skipped` : `公园 ID "${park.id}" 已存在，已跳过`);
        continue;
      }

      newParks.push(park);
      imported++;
    }

    this.parks = [...this.parks, ...newParks];

    return {
      success: true,
      imported,
      skipped,
      errors,
    };
  }
}

// Singleton
export const dataStorage = new DataStorageServiceImpl();
