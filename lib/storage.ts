// Local storage utilities for custom conversions and history

export interface CustomConversion {
  id: string
  name: string
  fromUnit: string
  fromSymbol: string
  toUnit: string
  toSymbol: string
  factor: number
  createdAt: number
}

export interface HistoryEntry {
  id: string
  category: string
  fromValue: number
  fromUnit: string
  fromSymbol: string
  toValue: number
  toUnit: string
  toSymbol: string
  timestamp: number
}

const CUSTOM_CONVERSIONS_KEY = "unit-converter-custom"
const HISTORY_KEY = "unit-converter-history"
const MAX_HISTORY_ITEMS = 50

// Custom Conversions
export function getCustomConversions(): CustomConversion[] {
  if (typeof window === "undefined") return []
  try {
    const stored = localStorage.getItem(CUSTOM_CONVERSIONS_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export function saveCustomConversion(conversion: Omit<CustomConversion, "id" | "createdAt">): CustomConversion {
  const conversions = getCustomConversions()
  const newConversion: CustomConversion = {
    ...conversion,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
  }
  conversions.push(newConversion)
  localStorage.setItem(CUSTOM_CONVERSIONS_KEY, JSON.stringify(conversions))
  return newConversion
}

export function deleteCustomConversion(id: string): void {
  const conversions = getCustomConversions()
  const filtered = conversions.filter((c) => c.id !== id)
  localStorage.setItem(CUSTOM_CONVERSIONS_KEY, JSON.stringify(filtered))
}

export function updateCustomConversion(id: string, updates: Partial<Omit<CustomConversion, "id" | "createdAt">>): void {
  const conversions = getCustomConversions()
  const index = conversions.findIndex((c) => c.id === id)
  if (index !== -1) {
    conversions[index] = { ...conversions[index], ...updates }
    localStorage.setItem(CUSTOM_CONVERSIONS_KEY, JSON.stringify(conversions))
  }
}

// History
export function getHistory(): HistoryEntry[] {
  if (typeof window === "undefined") return []
  try {
    const stored = localStorage.getItem(HISTORY_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export function addToHistory(entry: Omit<HistoryEntry, "id" | "timestamp">): void {
  const history = getHistory()
  const newEntry: HistoryEntry = {
    ...entry,
    id: crypto.randomUUID(),
    timestamp: Date.now(),
  }

  // Add to beginning and limit size
  history.unshift(newEntry)
  if (history.length > MAX_HISTORY_ITEMS) {
    history.pop()
  }

  localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
}

export function clearHistory(): void {
  localStorage.setItem(HISTORY_KEY, JSON.stringify([]))
}

export function deleteHistoryEntry(id: string): void {
  const history = getHistory()
  const filtered = history.filter((h) => h.id !== id)
  localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered))
}
