"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp, Clock, MapPin, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

type Frecuencia = {
  id: string
  lugarSalida: string
  destino: string
  horaSalida: string
}

type Cooperativa = {
  id: string
  nombre: string
  descripcion: string
  frecuencias: Frecuencia[]
}

// Datos de ejemplo - puedes reemplazar esto con datos de una API o base de datos
export const cooperativas: Cooperativa[] = [
  {
    id: "1",
    nombre: "Trans Valle Express",
    descripcion: "Servicio de transporte interprovincial",
    frecuencias: [
      { id: "1-1", lugarSalida: "Terminal Norte", destino: "Quito", horaSalida: "06:00" },
      { id: "1-2", lugarSalida: "Terminal Norte", destino: "Guayaquil", horaSalida: "08:30" },
      { id: "1-3", lugarSalida: "Terminal Sur", destino: "Cuenca", horaSalida: "10:00" },
      { id: "1-4", lugarSalida: "Terminal Norte", destino: "Quito", horaSalida: "14:00" },
      { id: "1-5", lugarSalida: "Terminal Sur", destino: "Loja", horaSalida: "16:30" },
    ],
  },
  {
    id: "2",
    nombre: "Transportes Andinos",
    descripcion: "Rutas de montaña y costa",
    frecuencias: [
      { id: "2-1", lugarSalida: "Terminal Central", destino: "Riobamba", horaSalida: "05:30" },
      { id: "2-2", lugarSalida: "Terminal Central", destino: "Ambato", horaSalida: "07:00" },
      { id: "2-3", lugarSalida: "Terminal Central", destino: "Latacunga", horaSalida: "09:15" },
      { id: "2-4", lugarSalida: "Terminal Central", destino: "Riobamba", horaSalida: "13:00" },
    ],
  },
  {
    id: "3",
    nombre: "Costa Azul",
    descripcion: "Especialistas en rutas costeras",
    frecuencias: [
      { id: "3-1", lugarSalida: "Terminal Terrestre", destino: "Manta", horaSalida: "06:30" },
      { id: "3-2", lugarSalida: "Terminal Terrestre", destino: "Esmeraldas", horaSalida: "07:45" },
      { id: "3-3", lugarSalida: "Terminal Terrestre", destino: "Portoviejo", horaSalida: "11:00" },
      { id: "3-4", lugarSalida: "Terminal Terrestre", destino: "Manta", horaSalida: "15:30" },
      { id: "3-5", lugarSalida: "Terminal Terrestre", destino: "Salinas", horaSalida: "17:00" },
    ],
  },
  {
    id: "4",
    nombre: "Rutas del Sur",
    descripcion: "Conectando el sur del país",
    frecuencias: [
      { id: "4-1", lugarSalida: "Terminal Sur", destino: "Machala", horaSalida: "05:00" },
      { id: "4-2", lugarSalida: "Terminal Sur", destino: "Zamora", horaSalida: "08:00" },
      { id: "4-3", lugarSalida: "Terminal Sur", destino: "Loja", horaSalida: "10:30" },
    ],
  },
]

export default function BusOperatorsPage() {
  const [cooperativaSeleccionada, setCooperativaSeleccionada] = useState<string | null>(null)

  const toggleCooperativa = (id: string) => {
    if (cooperativaSeleccionada === id) {
      setCooperativaSeleccionada(null)
    } else {
      setCooperativaSeleccionada(id)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-balance mb-3 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Cooperativas de Buses
          </h1>
          <p className="text-muted-foreground text-lg">
            Selecciona una cooperativa para ver sus frecuencias y horarios
          </p>
        </div>

        {/* Lista de Cooperativas */}
        <div className="space-y-4">
          {cooperativas.map((cooperativa) => {
            const isSelected = cooperativaSeleccionada === cooperativa.id

            return (
              <Card
                key={cooperativa.id}
                className={cn(
                  "transition-all duration-300 hover:shadow-lg",
                  isSelected && "ring-2 ring-blue-500 shadow-xl",
                )}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-1">{cooperativa.nombre}</CardTitle>
                      <CardDescription>{cooperativa.descripcion}</CardDescription>
                    </div>
                    <Button
                      variant={isSelected ? "default" : "outline"}
                      size="sm"
                      onClick={() => toggleCooperativa(cooperativa.id)}
                      className="ml-4"
                    >
                      {isSelected ? (
                        <>
                          <ChevronUp className="h-4 w-4 mr-1" />
                          Ocultar
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-4 w-4 mr-1" />
                          Ver Frecuencias
                        </>
                      )}
                    </Button>
                  </div>
                </CardHeader>

                {/* Frecuencias expandibles */}
                {isSelected && (
                  <CardContent className="pt-0">
                    <div className="border-t pt-4">
                      <h3 className="font-semibold text-sm text-muted-foreground mb-3 flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        Frecuencias Disponibles ({cooperativa.frecuencias.length})
                      </h3>
                      <div className="space-y-2">
                        {cooperativa.frecuencias.map((frecuencia) => (
                          <div
                            key={frecuencia.id}
                            className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                          >
                            {/* Hora de Salida */}
                            <div className="flex items-center gap-2 min-w-[80px]">
                              <Clock className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                              <span className="font-bold text-sm">{frecuencia.horaSalida}</span>
                            </div>

                            {/* Lugar de Salida */}
                            <div className="flex items-center gap-2 flex-1">
                              <MapPin className="h-4 w-4 text-green-600 dark:text-green-400" />
                              <span className="text-sm">{frecuencia.lugarSalida}</span>
                            </div>

                            {/* Flecha */}
                            <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />

                            {/* Destino */}
                            <div className="flex items-center gap-2 flex-1">
                              <MapPin className="h-4 w-4 text-red-600 dark:text-red-400" />
                              <span className="text-sm font-medium">{frecuencia.destino}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            )
          })}
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>💡 Haz clic en "Ver Frecuencias" para mostrar los horarios de cada cooperativa</p>
        </div>
      </div>
    </div>
  )
}