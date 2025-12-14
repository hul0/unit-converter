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
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <Plus size={16} />
          <span className="hidden sm:inline">Create Custom</span>
          <span className="sm:hidden">Custom</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Custom Conversion</DialogTitle>
          <DialogDescription>Define your own conversion factor between two units.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Conversion Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., USD to EUR" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="fromUnit">From Unit</Label>
              <Input
                id="fromUnit"
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                placeholder="e.g., US Dollar"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="fromSymbol">Symbol</Label>
              <Input
                id="fromSymbol"
                value={fromSymbol}
                onChange={(e) => setFromSymbol(e.target.value)}
                placeholder="e.g., $"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="toUnit">To Unit</Label>
              <Input id="toUnit" value={toUnit} onChange={(e) => setToUnit(e.target.value)} placeholder="e.g., Euro" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="toSymbol">Symbol</Label>
              <Input
                id="toSymbol"
                value={toSymbol}
                onChange={(e) => setToSymbol(e.target.value)}
                placeholder="e.g., €"
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="factor">Conversion Factor</Label>
            <Input
              id="factor"
              type="number"
              step="any"
              value={factor}
              onChange={(e) => setFactor(e.target.value)}
              placeholder="1 From = ? To (e.g., 0.92)"
            />
            <p className="text-xs text-muted-foreground">Enter how many "To" units equal 1 "From" unit</p>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Conversion</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
