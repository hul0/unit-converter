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
    <Card className="p-5 bg-card hover:shadow-md transition-all duration-200 border-primary/20">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-base font-semibold text-card-foreground">{conversion.name}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Custom conversion</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-muted-foreground hover:text-destructive"
          onClick={handleDelete}
        >
          <Trash2 size={14} />
        </Button>
      </div>

      <div className="space-y-3">
        {/* From */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-muted-foreground">From</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="Enter value"
              className="flex-1 px-3 py-2 text-sm border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/50"
            />
            <div className="px-3 py-2 text-sm border border-input rounded-md bg-muted/50 text-foreground min-w-[80px] text-center font-medium">
              {fromSymbol}
            </div>
          </div>
        </div>

        {/* Swap */}
        <div className="flex justify-center">
          <button
            onClick={handleSwap}
            className="p-1.5 rounded-full hover:bg-secondary transition-colors text-primary"
            aria-label="Swap units"
          >
            <ArrowRightLeft size={16} />
          </button>
        </div>

        {/* To */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-muted-foreground">To</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={formatResult(calculateResult())}
              readOnly
              className="flex-1 px-3 py-2 text-sm border border-input rounded-md bg-muted/30 text-foreground font-mono"
            />
            <div className="px-3 py-2 text-sm border border-input rounded-md bg-muted/50 text-foreground min-w-[80px] text-center font-medium">
              {toSymbol}
            </div>
          </div>
        </div>

        {/* Factor info */}
        <div className="pt-2 text-xs text-muted-foreground bg-primary/5 p-2 rounded text-center">
          Factor: 1 {conversion.fromSymbol} = {conversion.factor} {conversion.toSymbol}
        </div>
      </div>
    </Card>
  )
}
