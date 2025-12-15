"use client"

import { Button } from "@/components/ui/button"
import { ALL_CONVERTERS } from "@/lib/converters"
import { Badge } from "@/components/ui/badge"

interface CategoryFilterProps {
  selectedCategories: string[]
  onToggle: (category: string) => void
  onClear: () => void
}

const CATEGORY_GROUPS = {
  Common: ["length", "temperature", "weight", "volume", "area", "speed", "time"],
  "Energy & Power": ["energy", "power", "fuel"],
  "Data & Digital": ["data", "datarate", "numberbase", "typography"],
  Physics: ["pressure", "force", "torque", "density", "angle", "frequency"],
  Electrical: ["current", "voltage", "resistance", "capacitance", "inductance"],
  "Light & Sound": ["luminance", "illuminance", "sound"],
  Other: ["cooking", "shoe", "magnetic", "radioactivity"],
}

export function CategoryFilter({ selectedCategories, onToggle, onClear }: CategoryFilterProps) {
  return (
    <div className="space-y-4 sm:space-y-6 py-4">
      {/* Clear Button - Mobile optimized */}
      {selectedCategories.length > 0 && (
        <div className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">
            {selectedCategories.length} selected
          </p>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onClear}
            className="h-9 px-4 text-sm touch-manipulation"
          >
            Clear all
          </Button>
        </div>
      )}

      {/* Category Groups - Mobile-first horizontal scroll */}
      <div className="space-y-4 sm:space-y-5">
        {Object.entries(CATEGORY_GROUPS).map(([groupName, categories]) => (
          <div key={groupName} className="space-y-2 sm:space-y-3">
            <h3 className="text-xs sm:text-sm font-medium text-muted-foreground px-1">
              {groupName}
            </h3>
            
            {/* Mobile: Horizontal scroll, Desktop: Wrap */}
            <div className="overflow-x-auto -mx-1 px-1 pb-2 sm:pb-0 sm:overflow-visible">
              <div className="flex sm:flex-wrap gap-2 min-w-max sm:min-w-0">
                {categories.map((category) => {
                  const converter = ALL_CONVERTERS.find((c) => c.key === category)
                  if (!converter) return null

                  const isSelected = selectedCategories.includes(category)
                  return (
                    <Badge
                      key={category}
                      variant={isSelected ? "default" : "outline"}
                      className={`cursor-pointer transition-all text-xs sm:text-sm px-3 py-1.5 sm:px-2.5 sm:py-1 whitespace-nowrap touch-manipulation min-h-[36px] sm:min-h-[28px] flex items-center justify-center ${
                        isSelected
                          ? "bg-primary text-primary-foreground hover:bg-primary/90"
                          : "hover:bg-secondary"
                      }`}
                      onClick={() => onToggle(category)}
                    >
                      {converter.category.name}
                    </Badge>
                  )
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Scroll hint for mobile */}
      <p className="text-xs text-muted-foreground text-center sm:hidden">
        ← Swipe to see more categories →
      </p>
    </div>
  )
}
