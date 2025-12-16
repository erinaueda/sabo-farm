// 作物の種類
export type CropType = 'tomato' | 'lettuce' | 'eggplant'

// コメント付き日記
export type DiaryEntry = {
  date: string
  actions: ReadonlyArray<'planted' | 'watered' | 'harvested' | 'event'>
  commentFromCharacter: string
}

// 育成中の作物（3スロットの中に入るデータ）
export type ActiveCrop = {
  id: string
  type: CropType
  plantedAt: string
  growthPoints: number // 0〜5
  lastWateredDate: string | null
  diary: DiaryEntry[]
  isWithered: boolean
  lastActionAt: string
}

// 畑（3スロット）
export type Field = (ActiveCrop | null)[]

// 過去に育てた作物の記録（絵日記用）
export type CompletedCrop = {
  id: string
  type: CropType
  plantedAt: string
  harvestedAt: string
  diary: DiaryEntry[]
  isWithered: boolean
}

// アプリ全体で保存するデータ
export type FarmData = {
  field: Field
  completed: CompletedCrop[]
}
