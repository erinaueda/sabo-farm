import FieldSlot from './Field/Slot/FieldSlot'
import type { Field } from '../types/farm'
import type { CropType } from '../types/farm'

type FiledViewProps = {
  field: Field
  onSelectCrop: (slot: number, type: CropType) => void
  onWater: (slotIndex: number) => void
  onHarvest: (slotIndex: number) => void
}

export default function FieldView({ field, onSelectCrop, onWater, onHarvest }: FiledViewProps) {
  return (
    <div
      style={{
        display: 'flex',
      }}
    >
      {field.map((crop, idx) => (
        <FieldSlot
          key={`slot-${idx}`}
          slotIndex={idx}
          crop={crop}
          onPlant={onSelectCrop}
          onWater={onWater}
          onHarvest={onHarvest}
        />
      ))}
    </div>
  )
}
