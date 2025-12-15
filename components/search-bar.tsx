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
    <div ref={searchRef} className="relative w-full max-w-full sm:max-w-2xl mx-auto">
      {/* Search Input - Mobile optimized */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 sm:h-4 sm:w-4 text-muted-foreground pointer-events-none" />
        <input
          type="text"
          placeholder="Search converters..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setIsOpen(true)
          }}
          onFocus={() => setIsOpen(true)}
          className="w-full pl-10 pr-10 py-3 sm:py-2.5 text-base sm:text-sm rounded-lg border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 transition-shadow min-h-[48px] sm:min-h-[44px]"
        />
        {(query || selectedConverter) && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors touch-manipulation p-1"
            aria-label="Clear search"
          >
            <X className="h-5 w-5 sm:h-4 sm:w-4" />
          </button>
        )}
      </div>

      {/* Results Dropdown - Mobile responsive */}
      {isOpen && results.length > 0 && (
        <div className="absolute z-50 w-full mt-2 bg-popover border border-border rounded-lg shadow-lg max-h-[60vh] sm:max-h-96 overflow-y-auto">
          {results.map((converter) => (
            <button
              key={converter.key}
              onClick={() => handleSelect(converter.key)}
              className={`w-full text-left px-4 py-3 sm:py-2.5 hover:bg-secondary/50 transition-colors border-b border-border/50 last:border-b-0 touch-manipulation ${
                selectedConverter === converter.key ? "bg-secondary" : ""
              }`}
            >
              <div className="font-medium text-sm sm:text-base text-foreground">
                {converter.category.name}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground mt-0.5 line-clamp-2">
                {converter.category.description}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* No Results - Mobile friendly */}
      {isOpen && query && results.length === 0 && (
        <div className="absolute z-50 w-full mt-2 bg-popover border border-border rounded-lg shadow-lg p-4 text-center">
          <p className="text-sm text-muted-foreground">
            No converters found for "<span className="font-medium text-foreground">{query}</span>"
          </p>
        </div>
      )}
    </div>
  )
}
