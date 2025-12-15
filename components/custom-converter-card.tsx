"use client"

import type React from "react"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { ArrowRightLeft, Trash2 } from "lucide-react"
import { type CustomConversion, deleteCustomConversion } from "@/lib/storage"
import { Button } from "@/components/ui/button"

interface CustomConverterCardProps {
  conversion: CustomConversion
  onDelete: (id: string) => void
}

export function CustomConverterCard({ conversion, onDelete }: CustomConverterCardProps) {
  const [inputValue, setInputValue] = useState("1")
  const [isReversed, setIsReversed] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
  }

  const handleSwap = () => {
    setIsReversed(!isReversed)
  }

  const handleDelete = () => {
    deleteCustomConversion(conversion.id)
    onDelete(conversion.id)
  }

  const calculateResult = () => {
    const num = Number.parseFloat(inputValue) || 0
    if (isReversed) {
      return num / conversion.factor
    }
    return num * conversion.factor
  }

  const formatResult = (num: number): string => {
    if (num === 0) return "0"
    if (Math.abs(num) < 0.0001 || Math.abs(num) > 1e10) {
      return num.toExponential(6)
    }
    return num.toPrecision(10).replace(/\.?0+$/, "")
  }

  const fromSymbol = isReversed ? conversion.toSymbol : conversion.fromSymbol
  const toSymbol = isReversed ? conversion.fromSymbol : conversion.toSymbol

  return (
    <Card className="p-4 sm:p-6 space-y-4 hover:shadow-lg transition-shadow relative">
      {/* Header with Delete - Mobile optimized */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base sm:text-lg text-foreground truncate">{conversion.name}</h3>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">Custom conversion</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          className="text-destructive hover:text-destructive hover:bg-destructive/10 shrink-0 h-9 w-9 sm:h-8 sm:w-8 touch-manipulation"
          aria-label="Delete conversion"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      {/* Converter Layout - Mobile-first stacked */}
      <div className="space-y-3">
        {/* From */}
        <div className="space-y-2">
          <label className="text-xs sm:text-sm font-medium text-muted-foreground">From</label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="number"
              value={inputValue}
              onChange={handleInputChange}
              className="flex-1 px-3 py-2.5 sm:py-2 text-base sm:text-sm rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 transition-shadow min-h-[44px] sm:min-h-[40px]"
              placeholder="Enter value"
            />
            <div className="flex-1 px-3 py-2.5 sm:py-2 text-base sm:text-sm rounded-lg border border-input bg-muted/50 text-foreground flex items-center min-h-[44px] sm:min-h-[40px]">
              {fromSymbol}
            </div>
          </div>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <button
            onClick={handleSwap}
            className="p-3 sm:p-2 rounded-full hover:bg-secondary transition-colors touch-manipulation min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] flex items-center justify-center"
            aria-label="Swap units"
          >
            <ArrowRightLeft className="h-5 w-5 sm:h-4 sm:w-4 text-muted-foreground" />
          </button>
        </div>

        {/* To */}
        <div className="space-y-2">
          <label className="text-xs sm:text-sm font-medium text-muted-foreground">To</label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={formatResult(calculateResult())}
              readOnly
              className="flex-1 px-3 py-2.5 sm:py-2 text-base sm:text-sm rounded-lg border border-input bg-muted/50 text-foreground min-h-[44px] sm:min-h-[40px]"
            />
            <div className="flex-1 px-3 py-2.5 sm:py-2 text-base sm:text-sm rounded-lg border border-input bg-muted/50 text-foreground flex items-center min-h-[44px] sm:min-h-[40px]">
              {toSymbol}
            </div>
          </div>
        </div>
      </div>

      {/* Factor info - Mobile friendly */}
      <div className="pt-3 border-t border-border/50">
        <p className="text-xs sm:text-sm text-muted-foreground text-center break-words">
          Factor: 1 {conversion.fromSymbol} = {conversion.factor} {conversion.toSymbol}
        </p>
      </div>
    </Card>
  )
}
