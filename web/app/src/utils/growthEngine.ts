// utils/growthEngine.ts
import type { ActiveCrop } from '../types/farm'

// 🌱 基本設定（作物共通）
export const MAX_GROWTH = 5 // 5回で収穫
export const STAGE_COUNT = 5 // 1〜5段階の画像がある前提

// -----------------------------
// 成長ステージ（0〜4）
// -----------------------------
export function getGrowthStage(growthPoints: number): number {
  // 例：0〜1 → stage0、2〜3 → stage1、4〜5 → stage2...
  const stage = Math.floor((growthPoints / MAX_GROWTH) * STAGE_COUNT)
  return Math.min(STAGE_COUNT - 1, Math.max(0, stage))
}

// -----------------------------
// 状態判定
// -----------------------------
export function isEmpty(crop: ActiveCrop | null): crop is null {
  return crop === null
}

export function isGrowing(crop: ActiveCrop | null): boolean {
  if (!crop) return false
  return crop.growthPoints < MAX_GROWTH
}

export function isMature(crop: ActiveCrop | null): boolean {
  if (!crop) return false
  return crop.growthPoints >= MAX_GROWTH
}

// -----------------------------
// 成長ポイントの更新
// -----------------------------
export function addWater(crop: ActiveCrop): ActiveCrop {
  if (crop.growthPoints >= MAX_GROWTH) return crop
  return {
    ...crop,
    growthPoints: crop.growthPoints + 1,
    lastActionAt: today(),
  }
}

// -----------------------------
// 自然成長（1日1ポイント）
// サボった場合の遅れにも対応
// -----------------------------
export function applyDailyGrowth(crop: ActiveCrop): ActiveCrop {
  if (crop.growthPoints >= MAX_GROWTH) return crop

  const last = new Date(crop.lastActionAt)
  const now = new Date(today())

  const diffDays = dateDiffInDays(last, now)
  if (diffDays <= 0) return crop

  const added = Math.min(diffDays, MAX_GROWTH - crop.growthPoints)

  return {
    ...crop,
    growthPoints: crop.growthPoints + added,
    lastActionAt: today(),
  }
}

// -----------------------------
// 収穫
// -----------------------------
export function harvest(crop: ActiveCrop): ActiveCrop | null {
  if (!isMature(crop)) return crop
  return null
}

// -----------------------------
// ユーティリティ
// -----------------------------
export function today(): string {
  return new Date().toISOString().split('T')[0]
}

// 日付差分（日単位）
export function dateDiffInDays(d1: Date, d2: Date): number {
  const ms = d2.getTime() - d1.getTime()
  return Math.floor(ms / 86400000)
}
