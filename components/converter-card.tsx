"use client"

import type React from "react"
import { useState, useCallback } from "react"
import { Card } from "@/components/ui/card"
import { ArrowRightLeft } from "lucide-react"
import { addToHistory } from "@/lib/storage"

interface Unit {
  name: string
  symbol: string
}

interface ConverterCardProps {
  title: string
  description?: string
  units: { [key: string]: Unit }
  onConvert: (value: number, from: string, to: string) => number
  categoryKey: string
  isSpecial?: boolean
}

export function ConverterCard({ title, description, units, onConvert, categoryKey, isSpecial }: ConverterCardProps) {
  const unitKeys = Object.keys(units)
  const [fromUnit, setFromUnit] = useState(unitKeys[0])
  const [toUnit, setToUnit] = useState(unitKeys[1] || unitKeys[0])
  const [inputValue, setInputValue] = useState("1")
  const [result, setResult] = useState(() => onConvert(1, unitKeys[0], unitKeys[1] || unitKeys[0]))

  const performConversion = useCallback(
    (value: string, from: string, to: string) => {
      const num = Number.parseFloat(value) || 0
      const convertedResult = onConvert(num, from, to)
      setResult(convertedResult)

      if (num !== 0 && from !== to) {
        addToHistory({
          category: categoryKey,
          fromValue: num,
          fromUnit: from,
          fromSymbol: units[from].symbol,
          toValue: convertedResult,
          toUnit: to,
          toSymbol: units[to].symbol,
        })
      }
      return convertedResult
    },
    [onConvert, categoryKey, units],
  )

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    performConversion(value, fromUnit, toUnit)
  }

  const handleFromUnitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newFrom = e.target.value
    setFromUnit(newFrom)
    performConversion(inputValue, newFrom, toUnit)
  }

  const handleToUnitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newTo = e.target.value
    setToUnit(newTo)
    performConversion(inputValue, fromUnit, newTo)
  }

  const handleSwap = () => {
    const temp = fromUnit
    setFromUnit(toUnit)
    setToUnit(temp)
    performConversion(inputValue, toUnit, temp)
  }

  const formatResult = (num: number): string => {
    if (num === 0) return "0"
    if (isNaN(num) || !isFinite(num)) return "Invalid"
    if (Math.abs(num) < 0.0001 || Math.abs(num) > 1e10) {
      return num.toExponential(6)
    }
    return num.toPrecision(10).replace(/\.?0+$/, "")
  }

  return (
    <Card className="p-4 sm:p-6 space-y-4 hover:shadow-lg transition-shadow">
      {/* Header - Mobile optimized */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base sm:text-lg text-foreground truncate">{title}</h3>
          {description && <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 line-clamp-2">{description}</p>}
        </div>
        {isSpecial && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-accent/40 blue w-fit">
            Special
          </span>
        )}
      </div>

      {/* Converter Layout - Mobile-first stacked, desktop horizontal */}
      <div className="space-y-3">
        {/* From Unit */}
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
            <select
              value={fromUnit}
              onChange={handleFromUnitChange}
              className="flex-1 px-3 py-2.5 sm:py-2 text-base sm:text-sm rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 transition-shadow appearance-none cursor-pointer min-h-[44px] sm:min-h-[40px]"
            >
              {unitKeys.map((key) => (
                <option key={key} value={key}>
                  {units[key].symbol}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Swap Button - Larger touch target on mobile */}
        <div className="flex justify-center">
          <button
            onClick={handleSwap}
            className="p-3 sm:p-2 rounded-full hover:bg-secondary transition-colors touch-manipulation min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] flex items-center justify-center"
            aria-label="Swap units"
          >
            <ArrowRightLeft className="h-5 w-5 sm:h-4 sm:w-4 text-muted-foreground" />
          </button>
        </div>

        {/* To Unit */}
        <div className="space-y-2">
          <label className="text-xs sm:text-sm font-medium text-muted-foreground">To</label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={formatResult(result)}
              readOnly
              className="flex-1 px-3 py-2.5 sm:py-2 text-base sm:text-sm rounded-lg border border-input bg-muted/50 text-foreground min-h-[44px] sm:min-h-[40px]"
            />
            <select
              value={toUnit}
              onChange={handleToUnitChange}
              className="flex-1 px-3 py-2.5 sm:py-2 text-base sm:text-sm rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 transition-shadow appearance-none cursor-pointer min-h-[44px] sm:min-h-[40px]"
            >
              {unitKeys.map((key) => (
                <option key={key} value={key}>
                  {units[key].symbol}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Result Summary - Better mobile formatting */}
      <div className="pt-3 border-t border-border/50">
        <p className="text-xs sm:text-sm text-muted-foreground text-center break-words">
          <span className="font-medium text-foreground">{inputValue || "0"}</span> {units[fromUnit].symbol} ={" "}
          <span className="font-medium text-foreground">{formatResult(result)}</span> {units[toUnit].symbol}
        </p>
      </div>
    </Card>
  )
}
