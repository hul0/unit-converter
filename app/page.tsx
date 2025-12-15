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
    <div className="min-h-screen bg-background">
      {/* Header - Mobile optimized with better spacing */}
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex h-16 sm:h-14 items-center justify-between gap-4">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <Sparkles className="h-6 w-6 sm:h-5 sm:w-5 text-primary shrink-0" />
              <h1 className="text-lg sm:text-xl font-bold text-foreground truncate">
                Unit<span className="hidden xs:inline"> </span>Converter
              </h1>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <CustomConverterDialog onSave={handleCustomSave} />
              <HistoryPanel />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-6 sm:py-8">
        {/* Search Section - Mobile optimized spacing */}
        <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
          <SearchBar
            onSelect={handleSearch}
            selectedConverter={selectedConverters[0]}
            onClearFilter={handleClearFilter}
          />

          {/* Category Toggle - Better touch target */}
          <div className="flex justify-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2 text-muted-foreground hover:text-foreground h-10 sm:h-9 px-4 text-sm sm:text-xs touch-manipulation"
            >
              {showFilters ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              {showFilters ? "Hide" : "Show"} categories
            </Button>
          </div>

          {/* Category Filter - Collapsible */}
          {showFilters && (
            <div className="animate-in slide-in-from-top-2 duration-300">
              <CategoryFilter
                selectedCategories={selectedConverters}
                onToggle={handleToggleCategory}
                onClear={handleClearFilter}
              />
            </div>
          )}
        </div>

        {/* Custom Conversions Section - Mobile grid */}
        {customConversions.length > 0 && (
          <section className="mb-6 sm:mb-8">
            <h2 className="text-base sm:text-lg font-semibold text-foreground mb-4">
              Your Custom Conversions ({customConversions.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
              {customConversions.map((conversion) => (
                <CustomConverterCard
                  key={conversion.id}
                  conversion={conversion}
                  onDelete={handleCustomDelete}
                />
              ))}
            </div>
          </section>
        )}

        {/* Filter Status - Mobile friendly */}
        {selectedConverters.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 sm:mb-6 p-3 sm:p-4 bg-secondary/30 rounded-lg">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-medium text-foreground">{selectedConverters.length}</span> of{" "}
              <span className="font-medium text-foreground">{ALL_CONVERTERS.length}</span> converters
            </p>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleClearFilter}
              className="w-full sm:w-auto h-9 text-sm touch-manipulation"
            >
              Show all
            </Button>
          </div>
        )}

        {/* Converter Grid - Mobile optimized */}
        <ConverterGrid visibleConverters={selectedConverters.length > 0 ? selectedConverters : undefined} />
      </main>

      {/* Footer - Mobile friendly */}
      <footer className="mt-12 sm:mt-16 border-t border-border/40 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-6 sm:py-8">
          <p className="text-center text-xs sm:text-sm text-muted-foreground">
            Convert between 30+ unit categories with precision
          </p>
        </div>
      </footer>
    </div>
  )
}
