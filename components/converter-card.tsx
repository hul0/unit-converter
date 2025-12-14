"use client"

import type React from "react"
import { useState, useCallback } from "react"
import { Card } from "@/components/ui/card"
import { ArrowRightLeft, History } from "lucide-react"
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

      // Add to history if it's a meaningful conversion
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

  // Format result with appropriate precision
  const formatResult = (num: number): string => {
    if (num === 0) return "0"
    if (isNaN(num) || !isFinite(num)) return "Invalid"
    if (Math.abs(num) < 0.0001 || Math.abs(num) > 1e10) {
      return num.toExponential(6)
    }
    return num.toPrecision(10).replace(/\.?0+$/, "")
  }

  return (
    <Card className="p-5 bg-card hover:shadow-md transition-all duration-200 border-border/50">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-base font-semibold text-card-foreground">{title}</h3>
          {description && <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{description}</p>}
        </div>
        {isSpecial && (
          <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-medium">Special</span>
        )}
      </div>

      <div className="space-y-3">
        {/* From Unit */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-muted-foreground">From</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="Enter value"
              className="flex-1 px-3 py-2 text-sm border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 transition-shadow"
            />
            <select
              value={fromUnit}
              onChange={handleFromUnitChange}
              className="px-2 py-2 text-sm border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 min-w-[100px] transition-shadow"
            >
              {unitKeys.map((key) => (
                <option key={key} value={key}>
                  {units[key].symbol}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <button
            onClick={handleSwap}
            className="p-1.5 rounded-full hover:bg-secondary transition-colors text-primary"
            aria-label="Swap units"
          >
            <ArrowRightLeft size={16} />
          </button>
        </div>

        {/* To Unit */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-muted-foreground">To</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={formatResult(result)}
              readOnly
              className="flex-1 px-3 py-2 text-sm border border-input rounded-md bg-muted/30 text-foreground font-mono"
            />
            <select
              value={toUnit}
              onChange={handleToUnitChange}
              className="px-2 py-2 text-sm border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 min-w-[100px] transition-shadow"
            >
              {unitKeys.map((key) => (
                <option key={key} value={key}>
                  {units[key].symbol}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Conversion Summary */}
        <div className="pt-2 text-xs text-muted-foreground bg-secondary/30 p-2 rounded flex items-center justify-center gap-1.5">
          <History size={12} />
          <span className="font-mono">
            {inputValue || "0"} {units[fromUnit].symbol} = {formatResult(result)} {units[toUnit].symbol}
          </span>
        </div>
      </div>
    </Card>
  )
}
