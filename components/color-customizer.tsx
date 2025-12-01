"use client"

import { useState, useEffect } from "react"
import { Palette, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const presetColors = [
  { name: "Azul Profundo", primary: "oklch(0.3 0.08 240)", accent: "oklch(0.5 0.15 25)" },
  { name: "Verde Esmeralda", primary: "oklch(0.35 0.12 160)", accent: "oklch(0.55 0.18 45)" },
  { name: "Rojo Carmesí", primary: "oklch(0.4 0.18 20)", accent: "oklch(0.6 0.15 65)" },
  { name: "Morado Real", primary: "oklch(0.35 0.15 280)", accent: "oklch(0.55 0.18 50)" },
  { name: "Naranja Cálido", primary: "oklch(0.45 0.16 40)", accent: "oklch(0.35 0.12 240)" },
  { name: "Turquesa", primary: "oklch(0.4 0.12 200)", accent: "oklch(0.5 0.16 35)" },
]

export function ColorCustomizer() {
  const [isOpen, setIsOpen] = useState(false)
  const [primaryColor, setPrimaryColor] = useState("")
  const [accentColor, setAccentColor] = useState("")

  useEffect(() => {
    // Load saved colors from localStorage
    const savedPrimary = localStorage.getItem("andina-primary-color")
    const savedAccent = localStorage.getItem("andina-accent-color")

    if (savedPrimary) {
      setPrimaryColor(savedPrimary)
      document.documentElement.style.setProperty("--primary", savedPrimary)
    }
    if (savedAccent) {
      setAccentColor(savedAccent)
      document.documentElement.style.setProperty("--accent", savedAccent)
    }
  }, [])

  const applyPreset = (preset: (typeof presetColors)[0]) => {
    setPrimaryColor(preset.primary)
    setAccentColor(preset.accent)

    document.documentElement.style.setProperty("--primary", preset.primary)
    document.documentElement.style.setProperty("--accent", preset.accent)

    localStorage.setItem("andina-primary-color", preset.primary)
    localStorage.setItem("andina-accent-color", preset.accent)
  }

  const resetColors = () => {
    const defaultPrimary = "oklch(0.3 0.08 240)"
    const defaultAccent = "oklch(0.5 0.15 25)"

    setPrimaryColor(defaultPrimary)
    setAccentColor(defaultAccent)

    document.documentElement.style.setProperty("--primary", defaultPrimary)
    document.documentElement.style.setProperty("--accent", defaultAccent)

    localStorage.removeItem("andina-primary-color")
    localStorage.removeItem("andina-accent-color")
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-110"
        aria-label="Abrir personalizador de colores"
      >
        <Palette className="h-6 w-6" />
      </button>

      {/* Customizer panel */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-card p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">Personalizar Colores</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-2 transition-colors hover:bg-muted"
                aria-label="Cerrar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Preset colors */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-foreground">Temas Predefinidos</h3>
                <div className="grid grid-cols-2 gap-3">
                  {presetColors.map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() => applyPreset(preset)}
                      className="flex flex-col items-start gap-2 rounded-lg border border-border p-3 text-left transition-all hover:border-primary hover:shadow-md"
                    >
                      <div className="flex gap-2">
                        <div
                          className="h-8 w-8 rounded-md border border-border"
                          style={{ backgroundColor: preset.primary }}
                        />
                        <div
                          className="h-8 w-8 rounded-md border border-border"
                          style={{ backgroundColor: preset.accent }}
                        />
                      </div>
                      <span className="text-sm font-medium text-foreground">{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Current colors display */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-foreground">Colores Actuales</h3>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <p className="mb-2 text-xs text-muted-foreground">Color Primario</p>
                    <div
                      className="h-12 rounded-lg border border-border"
                      style={{ backgroundColor: primaryColor || "oklch(0.3 0.08 240)" }}
                    />
                  </div>
                  <div className="flex-1">
                    <p className="mb-2 text-xs text-muted-foreground">Color Acento</p>
                    <div
                      className="h-12 rounded-lg border border-border"
                      style={{ backgroundColor: accentColor || "oklch(0.5 0.15 25)" }}
                    />
                  </div>
                </div>
              </div>

              {/* Reset button */}
              <Button onClick={resetColors} variant="outline" className="w-full bg-transparent">
                Restaurar Colores Predeterminados
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
