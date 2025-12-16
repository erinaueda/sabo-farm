// hooks/useFarm.ts
/* 画面状態の管理をおこなう hook*/
import { useEffect, useState } from 'react'
import { today, applyDailyGrowth, addWater, harvest } from '../utils/growthEngine'
import type { Field, ActiveCrop, CropType } from '../types/farm'

const EMPTY_FIELD: Field = [null, null, null] // 3スロット

export function useFarm() {
  const [field, setField] = useState<Field>(EMPTY_FIELD)

  // ---------------------------------------
  // 🍀 初期読み込み：localStorage から復元
  // ---------------------------------------
  useEffect(() => {
    const saved = localStorage.getItem('sabo-field')
    if (saved) {
      try {
        const parsed: Field = JSON.parse(saved)

        // 読み込み時に dailyGrowth を全スロットに適用
        const grown = parsed.map((crop) => {
          if (!crop) return null
          return applyDailyGrowth(crop)
        }) as Field

        setField(grown)
      } catch (e) {
        console.error('failed to load field', e)
      }
    }
  }, [])

  // ---------------------------------------
  // 🍀 畑データを保存（localStorage）
  // ---------------------------------------
  const saveField = (updatedField: Field) => {
    setField(updatedField)
    localStorage.setItem('sabo-field', JSON.stringify(updatedField))
  }

  // ---------------------------------------
  // 🌱 植える
  // ---------------------------------------
  const plantCrop = (slotIndex: number, type: CropType) => {
    const newCrop: ActiveCrop = {
      id: crypto.randomUUID(),
      type,
      plantedAt: today(),
      growthPoints: 0,
      lastWateredDate: null,
      diary: [],
      isWithered: false,
      lastActionAt: today(), // 自然成長の起点
    }

    const updated = [...field]
    updated[slotIndex] = newCrop
    saveField(updated)
  }

  // ---------------------------------------
  // 💧 水やり
  // ---------------------------------------
  const waterSlot = (slotIndex: number) => {
    const crop = field[slotIndex]
    if (!crop) return

    // growthEngine で更新
    const watered = addWater(crop)

    const updated = [...field]
    updated[slotIndex] = {
      ...watered,
      lastWateredDate: today(), // UI 用
    }

    saveField(updated)
  }

  // ---------------------------------------
  // 🍅 収穫
  // ---------------------------------------
  const harvestSlot = (slotIndex: number) => {
    const crop = field[slotIndex]
    if (!crop) return

    const result = harvest(crop) // null or ActiveCrop

    const updated = [...field]
    updated[slotIndex] = result // nullになる（収穫完了）

    saveField(updated)
  }

  return {
    field,
    plantCrop,
    waterSlot,
    harvestSlot,
  }
}
