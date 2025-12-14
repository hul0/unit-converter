"use client"

import { Button } from "@/components/ui/button"
import { ALL_CONVERTERS } from "@/lib/converters"
import { Badge } from "@/components/ui/badge"

interface CategoryFilterProps {
  selectedCategories: string[]
  onToggle: (category: string) => void
  onClear: () => void
}

// Group converters by type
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
    <div className="space-y-4">
      {selectedCategories.length > 0 && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {selectedCategories.map((cat) => {
              const converter = ALL_CONVERTERS.find((c) => c.key === cat)
              return (
                <Badge
                  key={cat}
                  variant="secondary"
                  className="cursor-pointer hover:bg-secondary/80"
                  onClick={() => onToggle(cat)}
                >
                  {converter?.category.name}
                  <span className="ml-1 opacity-60">×</span>
                </Badge>
              )
            })}
          </div>
          <Button variant="ghost" size="sm" onClick={onClear} className="text-xs">
            Clear all
          </Button>
        </div>
      )}

      <div className="space-y-3">
        {Object.entries(CATEGORY_GROUPS).map(([group, keys]) => (
          <div key={group}>
            <h4 className="text-xs font-medium text-muted-foreground mb-2">{group}</h4>
            <div className="flex flex-wrap gap-1.5">
              {keys.map((key) => {
                const converter = ALL_CONVERTERS.find((c) => c.key === key)
                if (!converter) return null
                const isSelected = selectedCategories.includes(key)
                return (
                  <Button
                    key={key}
                    variant={isSelected ? "default" : "outline"}
                    size="sm"
                    className="h-7 text-xs"
                    onClick={() => onToggle(key)}
                  >
                    {converter.category.name}
                  </Button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
