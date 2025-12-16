// pages/Field/FieldPage.tsx
import bgImage from '../../assets/background.png'
import { useCharacterMessage } from '../../hooks/useCharacterMessage'
import { useFarm } from '../../hooks/useFarm'
import FieldView from '../../components/FieldView'
import CharacterView from '../../components/CharacterView'
import CharacterBubble from '../../components/CharacterBubble'
import { LAYER } from '../../utils/layers'

export default function FieldPage() {
  const { field, plantCrop, waterSlot, harvestSlot } = useFarm()
  const { message, speak } = useCharacterMessage()

  return (
    <div
      style={{
        top: 0,
        width: 370,
        height: 667,
        position: 'relative',
        margin: 0,
        padding: 0,
        background: `url(${bgImage}) no-repeat center bottom`,
        backgroundSize: 'cover',
        overflow: 'hidden',
      }}
    >
      {/* ──────────────── キャラクターの吹き出し（最前面・メニューより後） */}
      <div
        style={{
          position: 'absolute',
          top: 50,
          left: 20,
          width: 200,
          zIndex: LAYER.Character,
        }}
      >
        <CharacterBubble message={message} />
      </div>

      {/* ──────────────── 畝エリア（z-index なし） */}
      <div
        style={{
          position: 'absolute',
          top: 278,
          left: -20,
          scale: '85%',
          display: 'flex',
          justifyContent: 'left',
          gap: 10,
        }}
      >
        <FieldView
          field={field}
          onSelectCrop={(slot, type) => {
            plantCrop(slot, type)
            speak('plant')
          }}
          onWater={(slot) => {
            waterSlot(slot)
            speak('water')
          }}
          onHarvest={(slot) => {
            harvestSlot(slot)
            speak('harvest')
          }}
        />
      </div>

      {/* ──────────────── キャラクター立ち絵 */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          right: 50,
          scale: '250%',
          zIndex: LAYER.Character,
        }}
      >
        <CharacterView />
      </div>

      {/* ──────────────── 常設ボタン（収穫物一覧・日記一覧） */}
      <div
        style={{
          position: 'absolute',
          bottom: 120,
          left: 0,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          gap: 16,
          zIndex: LAYER.CROP,
        }}
      >
        <button
          style={{
            padding: '8px 14px',
            fontSize: 16,
            borderRadius: 8,
            background: '#cfe0f6',
            border: '2px solid #8aa3c2',
          }}
          onClick={() => {
            console.log('収穫物一覧を開く')
          }}
        >
          収穫物
        </button>

        <button
          style={{
            padding: '8px 14px',
            fontSize: 16,
            borderRadius: 8,
            background: '#cfe0f6',
            border: '2px solid #8aa3c2',
          }}
          onClick={() => {
            console.log('日記一覧を開く')
          }}
        >
          日記
        </button>
      </div>

      {/* ──────────────── メニュー表示用ポータル */}
      <div
        id="bottom-menu-container"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'transparent',
          pointerEvents: 'none', // 親はクリックを拾わない
          zIndex: LAYER.MENU_BG, // 背景レイヤーの起点
        }}
      />
    </div>
  )
}
