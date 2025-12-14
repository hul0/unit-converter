"use client"

import { useMemo } from "react"
import { ConverterCard } from "./converter-card"
import { convertUnits, convertTemperature, convertFuelEconomy, convertShoeSize, ALL_CONVERTERS } from "@/lib/converters"

interface ConverterGridProps {
  visibleConverters?: string[]
}

export function ConverterGrid({ visibleConverters }: ConverterGridProps) {
  const converters = useMemo(() => {
    const getConvertFunction = (key: string, category: (typeof ALL_CONVERTERS)[0]["category"]) => {
      switch (key) {
        case "temperature":
          return (value: number, from: string, to: string) => convertTemperature(value, from, to)
        case "fuel":
          return (value: number, from: string, to: string) => convertFuelEconomy(value, from, to)
        case "shoe":
          return (value: number, from: string, to: string) => convertShoeSize(value, from, to)
        default:
          return (value: number, from: string, to: string) =>
            convertUnits(value, category.units[from], category.units[to])
      }
    }

    const converterMap = ALL_CONVERTERS.map((c) => ({
      key: c.key,
      title: c.category.name,
      description: c.category.description,
      units: c.category.units,
      convert: getConvertFunction(c.key, c.category),
      isSpecial: ["temperature", "fuel", "shoe", "numberbase"].includes(c.key),
    }))

    if (visibleConverters && visibleConverters.length > 0) {
      return converterMap.filter((c) => visibleConverters.includes(c.key))
    }
    return converterMap
  }, [visibleConverters])

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {converters.map((converter) => (
        <ConverterCard
          key={converter.key}
          title={converter.title}
          description={converter.description}
          units={converter.units}
          onConvert={converter.convert}
          categoryKey={converter.key}
          isSpecial={converter.isSpecial}
        />
      ))}
    </div>
  )
}
