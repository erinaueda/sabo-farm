import CharacterDefault from '../assets/character.png'

// type CharacterViewProps = {
//   message: string
// }

export default function CharacterView() {
  // export default function CharacterView(CharacterViewProps) {
  return (
    <div
      style={{
        width: 100,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        padding: '8px 0',
      }}
    >
      {/* キャラクター立ち絵（仮画像 / 後で差し替え） */}
      <img
        src={CharacterDefault}
        alt="Character"
        style={{
          width: 100,
          objectFit: 'contain',
        }}
      />
    </div>
  )
}
