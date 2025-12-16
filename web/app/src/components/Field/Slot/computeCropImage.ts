// components/Field/Slot/computeCropImage.ts
import { crops } from '../../../utils/crops'
import { getGrowthStage } from '../../../utils/growthEngine'
import type { ActiveCrop } from '../../../types/farm'

export function computeCropImage(crop: ActiveCrop | null): string | null {
  if (!crop) return null

  const stage = getGrowthStage(crop.growthPoints)
  const cropDef = crops[crop.type]

  // 保険的に存在チェック（今後のスケールにも対応）
  if (!cropDef || !cropDef.stages[stage]) return null

  return cropDef.stages[stage]
}
