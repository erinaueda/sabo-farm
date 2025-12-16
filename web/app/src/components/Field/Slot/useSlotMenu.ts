// components/Field/Slot/useSlotMenu.ts
import { useState, useRef } from 'react'

export function useSlotMenu() {
  const slotRef = useRef<HTMLDivElement | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [triangleX, setTriangleX] = useState<number | null>(null)

  const openMenu = () => {
    if (!slotRef.current) return
    const rect = slotRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    setTriangleX(centerX)
    setMenuOpen(true)
  }

  const closeMenu = () => {
    setMenuOpen(false)
    setTriangleX(null)
  }

  return {
    slotRef,
    menuOpen,
    triangleX,
    openMenu,
    closeMenu,
  }
}
