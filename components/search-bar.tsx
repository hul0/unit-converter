"use client"

import { useState, useRef, useEffect } from "react"
import { Search, X } from "lucide-react"
import { searchConverters, ALL_CONVERTERS } from "@/lib/converters"

interface SearchBarProps {
  onSelect: (converterKey: string) => void
  selectedConverter?: string
  onClearFilter?: () => void
}

export function SearchBar({ onSelect, selectedConverter, onClearFilter }: SearchBarProps) {
  const [query, setQuery] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [results, setResults] = useState(ALL_CONVERTERS)
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const results = searchConverters(query)
    setResults(results)
  }, [query])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSelect = (converterKey: string) => {
    onSelect(converterKey)
    setQuery("")
    setIsOpen(false)
  }

  const handleClear = () => {
    setQuery("")
    setIsOpen(false)
    onClearFilter?.()
  }

  return (
    <div ref={searchRef} className="relative w-full max-w-2xl">
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
        <input
          type="text"
          placeholder="Search 30+ converters... (e.g., 'length', 'pressure', 'data')"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setIsOpen(true)
          }}
          onFocus={() => setIsOpen(true)}
          className="w-full pl-10 pr-10 py-3 rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 transition-shadow text-sm"
        />
        {(query || selectedConverter) && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-card border border-border rounded-lg shadow-lg z-50 overflow-hidden">
          <div className="max-h-80 overflow-y-auto">
            {results.map((converter) => (
              <button
                key={converter.key}
                onClick={() => handleSelect(converter.key)}
                className={`w-full text-left px-4 py-2.5 hover:bg-secondary/50 transition-colors border-b border-border/50 last:border-b-0 ${
                  selectedConverter === converter.key ? "bg-secondary" : ""
                }`}
              >
                <div className="font-medium text-sm text-card-foreground">{converter.category.name}</div>
                <div className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                  {converter.category.description}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {isOpen && query && results.length === 0 && (
        <div className="absolute top-full mt-2 w-full bg-card border border-border rounded-lg shadow-lg p-4 text-center text-muted-foreground text-sm">
          No converters found for "{query}"
        </div>
      )}
    </div>
  )
}
