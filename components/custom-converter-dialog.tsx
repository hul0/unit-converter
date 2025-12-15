"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus } from "lucide-react"
import { saveCustomConversion, type CustomConversion } from "@/lib/storage"

interface CustomConverterDialogProps {
  onSave: (conversion: CustomConversion) => void
}

export function CustomConverterDialog({ onSave }: CustomConverterDialogProps) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [fromUnit, setFromUnit] = useState("")
  const [fromSymbol, setFromSymbol] = useState("")
  const [toUnit, setToUnit] = useState("")
  const [toSymbol, setToSymbol] = useState("")
  const [factor, setFactor] = useState("")

  const handleSave = () => {
    if (!name || !fromUnit || !fromSymbol || !toUnit || !toSymbol || !factor) return

    const conversion = saveCustomConversion({
      name,
      fromUnit,
      fromSymbol,
      toUnit,
      toSymbol,
      factor: Number.parseFloat(factor),
    })

    onSave(conversion)
    setOpen(false)
    resetForm()
  }

  const resetForm = () => {
    setName("")
    setFromUnit("")
    setFromSymbol("")
    setToUnit("")
    setToSymbol("")
    setFactor("")
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className="gap-1.5 sm:gap-2 h-9 sm:h-8 px-3 sm:px-2 text-xs sm:text-sm touch-manipulation"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden xs:inline">Create</span>
          <span className="hidden sm:inline">Custom</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[calc(100%-2rem)] sm:w-full max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create Custom Conversion</DialogTitle>
          <DialogDescription>
            Define your own conversion factor between two units.
          </DialogDescription>
        </DialogHeader>
        
        {/* Form - Mobile optimized */}
        <div className="space-y-4 py-4">
          {/* Conversion Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium">Conversion Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., USD to EUR"
              className="h-11 sm:h-10 text-base sm:text-sm"
            />
          </div>

          {/* From Unit */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">From Unit</Label>
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_100px] gap-2">
              <Input
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                placeholder="e.g., US Dollar"
                className="h-11 sm:h-10 text-base sm:text-sm"
              />
              <Input
                value={fromSymbol}
                onChange={(e) => setFromSymbol(e.target.value)}
                placeholder="e.g., $"
                className="h-11 sm:h-10 text-base sm:text-sm"
              />
            </div>
          </div>

          {/* To Unit */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">To Unit</Label>
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_100px] gap-2">
              <Input
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                placeholder="e.g., Euro"
                className="h-11 sm:h-10 text-base sm:text-sm"
              />
              <Input
                value={toSymbol}
                onChange={(e) => setToSymbol(e.target.value)}
                placeholder="e.g., €"
                className="h-11 sm:h-10 text-base sm:text-sm"
              />
            </div>
          </div>

          {/* Conversion Factor */}
          <div className="space-y-2">
            <Label htmlFor="factor" className="text-sm font-medium">Conversion Factor</Label>
            <Input
              id="factor"
              type="number"
              step="any"
              value={factor}
              onChange={(e) => setFactor(e.target.value)}
              placeholder="1 From = ? To (e.g., 0.92)"
              className="h-11 sm:h-10 text-base sm:text-sm"
            />
            <p className="text-xs text-muted-foreground">
              Enter how many "To" units equal 1 "From" unit
            </p>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2 sm:gap-0">
          <Button 
            variant="outline" 
            onClick={() => setOpen(false)}
            className="w-full sm:w-auto h-11 sm:h-10 touch-manipulation order-2 sm:order-1"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSave}
            className="w-full sm:w-auto h-11 sm:h-10 touch-manipulation order-1 sm:order-2"
          >
            Save Conversion
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
