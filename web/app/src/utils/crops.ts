// utils/crops.ts
import type { CropType } from '../types/farm'

// index.ts でまとめてあるもの
import tomatoImages from '../assets/tomato'
import lettuceImages from '../assets/lettuce'
import eggplantImages from '../assets/eggplant'

export type CropDefinition = {
  type: CropType
  displayName: string
  growthNeeded: number
  stages: string[] // 画像の配列
}

export const crops: Record<CropType, CropDefinition> = {
  tomato: {
    type: 'tomato',
    displayName: 'トマト',
    growthNeeded: 5,
    stages: tomatoImages,
  },

  lettuce: {
    type: 'lettuce',
    displayName: 'レタス',
    growthNeeded: 5,
    stages: lettuceImages,
  },

  eggplant: {
    type: 'eggplant',
    displayName: 'ナス',
    growthNeeded: 5,
    stages: eggplantImages,
  },
}
