// components/PlantMenu/createMenuItems.ts
import { isEmpty, isGrowing, isMature } from '../../utils/growthEngine'
import type { ActiveCrop, CropType } from '../../types/farm'

export type MenuItem = {
  label: string
  action?: () => void
}

export function createMenuItems(
  crop: ActiveCrop | null,
  onPlant: (type: CropType) => void,
  onWater: () => void,
  onHarvest: () => void,
): MenuItem[] {
  if (isEmpty(crop)) {
    return [
      { label: '🍅 トマト', action: () => onPlant('tomato') },
      { label: '🥬 レタス', action: () => onPlant('lettuce') },
      { label: '🍆 ナス', action: () => onPlant('eggplant') },
    ]
  }

  if (isGrowing(crop)) {
    return [
      { label: '水やり', action: onWater },
      { label: '肥料' },
      { label: '日記' },
      { label: '虫退治' },
    ]
  }

  if (isMature(crop)) {
    return [
      { label: '収穫', action: onHarvest },
      { label: '肥料' },
      { label: '日記' },
      { label: '虫退治' },
    ]
  }

  return []
}
