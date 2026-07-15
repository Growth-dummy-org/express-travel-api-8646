// Node/Express + TypeScript travel API (build variant 5)

export interface Travel {
  id: number
  name: string
  rating?: string
}

const items: Travel[] = []
let seq = 0

export function all(): Travel[] {
  return items
}

export function add(name: string): Travel {
  const item: Travel = { id: ++seq, name }
  items.push(item)
  return item
}
