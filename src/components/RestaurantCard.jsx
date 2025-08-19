import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { MapPin, Phone, Instagram, ChefHat, Clock } from 'lucide-react'

const RestaurantCard = ({ restaurante, onViewDetails }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  return (
    <Card className="h-full hover:shadow-lg transition-all duration-300 cape-border-orange hover:border-orange-400 hover-lift cape-card">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start mb-2">
          <CardTitle className="text-lg font-bold text-gray-800 line-clamp-2 cape-subtitle">
            {restaurante.nome}
          </CardTitle>
          <Badge variant="outline" className="text-xs bg-green-50 cape-text-green cape-border-green">
            {restaurante.categoria}
          </Badge>
        </div>
        
        <div className="space-y-1 text-sm text-gray-600">
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-2 cape-text-orange flex-shrink-0" />
            <span className="line-clamp-1">{restaurante.bairro}</span>
          </div>
          
          {restaurante.chef && (
            <div className="flex items-center">
              <ChefHat className="h-4 w-4 mr-2 cape-text-purple flex-shrink-0" />
              <span className="line-clamp-1">Chef {restaurante.chef}</span>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="mb-4">
          <h4 className="font-semibold text-gray-800 mb-1 cape-subtitle">{restaurante.prato.nome}</h4>
          <CardDescription className="text-sm line-clamp-2 mb-2">
            {restaurante.prato.descricao}
          </CardDescription>
          
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold cape-text-orange cape-title">
              {formatPrice(restaurante.prato.valor)}
            </div>
            <Badge 
              variant={restaurante.prato.tipo === 'especial' ? 'default' : 'secondary'}
              className={restaurante.prato.tipo === 'especial' ? 'cape-bg-orange text-white' : 'bg-gray-100'}
            >
              {restaurante.prato.tipo === 'especial' ? 'Prato Especial' : 'Cardápio Fixo'}
            </Badge>
          </div>
        </div>

        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center">
            <Phone className="h-4 w-4 mr-2 cape-text-orange flex-shrink-0" />
            <span>{restaurante.telefone}</span>
          </div>
          
          <div className="flex items-center">
            <Instagram className="h-4 w-4 mr-2 cape-text-purple flex-shrink-0" />
            <span>{restaurante.instagram}</span>
          </div>
          
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-2 cape-text-green flex-shrink-0" />
            <span className="line-clamp-1">{restaurante.horario}</span>
          </div>
        </div>

        <Button 
          onClick={() => onViewDetails(restaurante)}
          className="w-full btn-cape-primary hover-lift"
        >
          Ver Detalhes
        </Button>
      </CardContent>
    </Card>
  )
}

export default RestaurantCard

