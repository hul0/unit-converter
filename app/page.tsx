"use client"

import { useState, useEffect } from "react"
import { SearchBar } from "@/components/search-bar"
import { ConverterGrid } from "@/components/converter-grid"
import { ThemeToggle } from "@/components/theme-toggle"
import { HistoryPanel } from "@/components/history-panel"
import { CustomConverterDialog } from "@/components/custom-converter-dialog"
import { CustomConverterCard } from "@/components/custom-converter-card"
import { CategoryFilter } from "@/components/category-filter"
import { getCustomConversions, type CustomConversion } from "@/lib/storage"
import { ALL_CONVERTERS } from "@/lib/converters"
import { ChevronDown, ChevronUp, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  const [selectedConverters, setSelectedConverters] = useState<string[]>([])
  const [customConversions, setCustomConversions] = useState<CustomConversion[]>([])
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    setCustomConversions(getCustomConversions())
  }, [])

  const handleSearch = (converterKey: string) => {
    setSelectedConverters([converterKey])
  }

  const handleClearFilter = () => {
    setSelectedConverters([])
  }

  const handleToggleCategory = (category: string) => {
    setSelectedConverters((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    )
  }

  const handleCustomSave = (conversion: CustomConversion) => {
    setCustomConversions((prev) => [...prev, conversion])
  }

  const handleCustomDelete = (id: string) => {
    setCustomConversions((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-foreground">Unit Converter</h1>
                <p className="text-xs text-muted-foreground hidden sm:block">30+ conversion tools</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <HistoryPanel />
              <CustomConverterDialog onSave={handleCustomSave} />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <section className="border-b border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col items-center gap-4">
            <SearchBar
              onSelect={handleSearch}
              selectedConverter={selectedConverters[0]}
              onClearFilter={handleClearFilter}
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-1 text-muted-foreground"
            >
              {showFilters ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              {showFilters ? "Hide" : "Show"} categories
            </Button>
          </div>

          {showFilters && (
            <div className="mt-4 p-4 bg-card rounded-lg border border-border">
              <CategoryFilter
                selectedCategories={selectedConverters}
                onToggle={handleToggleCategory}
                onClear={handleClearFilter}
              />
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Custom Conversions Section */}
        {customConversions.length > 0 && (
          <section className="mb-8">
            <h2 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
              Your Custom Conversions ({customConversions.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {customConversions.map((conversion) => (
                <CustomConverterCard key={conversion.id} conversion={conversion} onDelete={handleCustomDelete} />
              ))}
            </div>
          </section>
        )}

        {/* Filter Status */}
        {selectedConverters.length > 0 && (
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {selectedConverters.length} of {ALL_CONVERTERS.length} converters
            </p>
            <Button variant="ghost" size="sm" onClick={handleClearFilter}>
              Show all
            </Button>
          </div>
        )}

        {/* Converter Grid */}
        <ConverterGrid visibleConverters={selectedConverters.length > 0 ? selectedConverters : undefined} />
      </div>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>Unit Converter provides accurate conversions. Always verify critical measurements.</p>
            <p className="text-xs">{ALL_CONVERTERS.length} categories • 200+ units</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
