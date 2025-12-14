"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { History, Trash2, X } from "lucide-react"
import { getHistory, clearHistory, deleteHistoryEntry, type HistoryEntry } from "@/lib/storage"

export function HistoryPanel() {
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (open) {
      setHistory(getHistory())
    }
  }, [open])

  const handleClearAll = () => {
    clearHistory()
    setHistory([])
  }

  const handleDeleteEntry = (id: string) => {
    deleteHistoryEntry(id)
    setHistory(history.filter((h) => h.id !== id))
  }

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now.getTime() - date.getTime()

    if (diff < 60000) return "Just now"
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
    return date.toLocaleDateString()
  }

  const formatNumber = (num: number): string => {
    if (Math.abs(num) < 0.0001 || Math.abs(num) > 1e10) {
      return num.toExponential(4)
    }
    return num.toPrecision(6).replace(/\.?0+$/, "")
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <History size={16} />
          <span className="hidden sm:inline">History</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <div className="flex items-center justify-between">
            <SheetTitle>Conversion History</SheetTitle>
            {history.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearAll}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 size={14} className="mr-1" />
                Clear
              </Button>
            )}
          </div>
          <SheetDescription>Your recent conversions are stored locally.</SheetDescription>
        </SheetHeader>
        <div className="mt-6 space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto pr-2">
          {history.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <History className="mx-auto mb-3 opacity-50" size={32} />
              <p className="text-sm">No conversion history yet</p>
              <p className="text-xs mt-1">Start converting to see your history here</p>
            </div>
          ) : (
            history.map((entry) => (
              <div
                key={entry.id}
                className="group flex items-center justify-between p-3 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted-foreground mb-1 capitalize">
                    {entry.category} • {formatTime(entry.timestamp)}
                  </div>
                  <div className="text-sm font-mono truncate">
                    <span className="text-foreground">
                      {formatNumber(entry.fromValue)} {entry.fromSymbol}
                    </span>
                    <span className="text-muted-foreground mx-2">=</span>
                    <span className="text-primary font-medium">
                      {formatNumber(entry.toValue)} {entry.toSymbol}
                    </span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => handleDeleteEntry(entry.id)}
                >
                  <X size={14} />
                </Button>
              </div>
            ))
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
