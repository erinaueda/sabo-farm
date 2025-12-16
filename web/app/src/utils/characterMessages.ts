// utils/characterMessages.ts

type MessageKey = 'plant' | 'water' | 'harvest' | 'login' | 'empty' | 'error'

const messages: Record<MessageKey, string[]> = {
  login: ['いらっしゃい！'],

  plant: ['元気に育つといいね！'],

  water: ['今日も水やりしてくれてありがとう！'],

  harvest: ['収穫おめでとう！'],

  empty: ['ここ、まだ空いてるよ！'],

  error: ['……'],
}

// ----------------------------

export function CharacterLine(key: MessageKey): string {
  const list = messages[key]
  if (!list) return ''

  const index = Math.floor(Math.random() * list.length)
  return list[index]
}
