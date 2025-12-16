// components/Field/Slot/FieldSlot.tsx
import { LAYER } from '../../../utils/layers'
import { computeCropImage } from './computeCropImage'
import { useSlotMenu } from './useSlotMenu'
import PlantMenuPopover from '../../PlantMenuPopover'
import soilImg from '../../../assets/soil.png'
import type { ActiveCrop, CropType } from '../../../types/farm'

type FieldSlotProps = {
  slotIndex: number
  crop: ActiveCrop | null
  onPlant: (slotIndex: number, type: CropType) => void
  onWater: (slotIndex: number) => void
  onHarvest: (slotIndex: number) => void
}

export default function FieldSlot({
  slotIndex,
  crop,
  onPlant,
  onWater,
  onHarvest,
}: FieldSlotProps) {
  const { slotRef, menuOpen, triangleX, openMenu, closeMenu } = useSlotMenu()
  const cropImg = computeCropImage(crop)

  return (
    <div
      ref={slotRef}
      style={{
        position: 'relative',
        width: 120,
        height: 180,
      }}
    >
      {/* 畝 */}
      <img
        src={soilImg}
        alt="soil"
        style={{
          position: 'absolute',
          bottom: 50,
          left: 0,
          width: 120,
          height: 30,
          zIndex: LAYER.SOIL,
        }}
        onClick={openMenu}
      />

      {/* 作物 */}
      {cropImg && (
        <img
          src={cropImg}
          style={{
            position: 'absolute',
            bottom: 60,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 100,
            pointerEvents: 'none',
            zIndex: LAYER.CROP,
          }}
        />
      )}

      {/* メニュー */}
      {menuOpen && triangleX !== null && (
        <PlantMenuPopover
          crop={crop}
          slotIndex={slotIndex}
          triangleX={triangleX}
          onPlant={onPlant}
          onWater={onWater}
          onHarvest={onHarvest}
          close={closeMenu}
        />
      )}
    </div>
  )
}
