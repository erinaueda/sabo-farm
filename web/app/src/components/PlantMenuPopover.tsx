// components/PlantMenuPopover.tsx
import { createPortal } from 'react-dom'
import { LAYER } from '../utils/layers'
import { createMenuItems } from './PlantMenu/createMenuItems'
import type { CropType, ActiveCrop } from '../types/farm'

type PlantMenuPopoverProps = {
  crop: ActiveCrop | null
  slotIndex: number
  triangleX: number
  onPlant: (slot: number, type: CropType) => void
  onWater: (slot: number) => void
  onHarvest: (slot: number) => void
  close: () => void
}

export default function PlantMenuPopover({
  crop,
  slotIndex,
  triangleX,
  onPlant,
  onWater,
  onHarvest,
  close,
}: PlantMenuPopoverProps) {
  const container = document.getElementById('bottom-menu-container')
  if (!container) return null

  const menuItems = createMenuItems(
    crop,
    (type) => onPlant(slotIndex, type),
    () => onWater(slotIndex),
    () => onHarvest(slotIndex),
  )

  const panelLeft = container.getBoundingClientRect().left

  return createPortal(
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'auto',
        zIndex: LAYER.MENU_BG,
      }}
    >
      {/* 背景クリックで閉じる */}
      <div onClick={close} style={{ position: 'absolute', inset: 0, zIndex: LAYER.MENU_BG }} />

      {/* パネル本体 */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '30%',
          background: '#cfe0f6',
          borderRadius: '12px 12px 0 0',
          borderTop: '2px solid #8aa3c2',
          zIndex: LAYER.MENU_PANEL,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 三角 */}
        <div
          style={{
            position: 'absolute',
            top: -32,
            left: triangleX - panelLeft - 12,
            width: 0,
            borderLeft: '20px solid transparent',
            borderRight: '20px solid transparent',
            borderBottom: '20px solid #cfe0f6',
          }}
        />

        {/* メニュー表示 */}
        <div
          style={{
            marginTop: 24,
            display: 'flex',
            justifyContent: 'center',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          {menuItems.map((item, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.stopPropagation()
                item.action?.()
                close()
              }}
              style={{
                padding: '8px 14px',
                fontSize: 16,
                borderRadius: 8,
                background: '#8bb0dd',
                border: '2px solid #799dc7',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>,
    container,
  )
}
