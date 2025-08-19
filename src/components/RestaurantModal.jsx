import React from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { MapPin, Phone, Instagram, Mail, ChefHat, Clock, Heart, ExternalLink } from 'lucide-react'

const RestaurantModal = ({ restaurante, isOpen, onClose }) => {
  if (!restaurante) return null

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  const donationAmount = (restaurante.prato.valor * 0.4).toFixed(2)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex justify-between items-start mb-2">
            <DialogTitle className="text-2xl font-bold text-gray-800 pr-4">
              {restaurante.nome}
            </DialogTitle>
            <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">
              {restaurante.categoria}
            </Badge>
          </div>
          
          <DialogDescription className="text-base text-gray-600">
            {restaurante.descricao}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Informações do Estabelecimento */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Informações do Estabelecimento</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 mr-3 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-800">Endereço</p>
                    <p className="text-gray-600">{restaurante.endereco}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Phone className="h-5 w-5 mr-3 text-yellow-600 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-800">Telefone</p>
                    <p className="text-gray-600">{restaurante.telefone}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center">
                  <Instagram className="h-5 w-5 mr-3 text-yellow-600 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-800">Instagram</p>
                    <p className="text-gray-600">{restaurante.instagram}</p>
                  </div>
                </div>
                
                {restaurante.email && (
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 mr-3 text-yellow-600 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-800">E-mail</p>
                      <p className="text-gray-600">{restaurante.email}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {restaurante.chef && (
              <div className="flex items-center mt-4 p-3 bg-yellow-50 rounded-lg">
                <ChefHat className="h-5 w-5 mr-3 text-yellow-600" />
                <div>
                  <p className="font-medium text-gray-800">Chef Responsável</p>
                  <p className="text-gray-600">{restaurante.chef}</p>
                </div>
              </div>
            )}

            <div className="flex items-start mt-4">
              <Clock className="h-5 w-5 mr-3 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-800">Horário de Funcionamento</p>
                <p className="text-gray-600">{restaurante.horario}</p>
              </div>
            </div>
          </div>

          {/* Prato Participante */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Prato Participante</h3>
            <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-4 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-xl font-bold text-gray-800">{restaurante.prato.nome}</h4>
                <Badge 
                  variant={restaurante.prato.tipo === 'especial' ? 'default' : 'secondary'}
                  className={restaurante.prato.tipo === 'especial' ? 'bg-yellow-600 text-white' : ''}
                >
                  {restaurante.prato.tipo === 'especial' ? 'Prato Especial' : 'Cardápio Fixo'}
                </Badge>
              </div>
              
              <p className="text-gray-700 mb-4">{restaurante.prato.descricao}</p>
              
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-yellow-600">
                  {formatPrice(restaurante.prato.valor)}
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Doação para a CAPE:</p>
                  <p className="text-lg font-semibold text-green-600">
                    {formatPrice(donationAmount)} (40%)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Impacto da Doação */}
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <div className="flex items-center mb-2">
              <Heart className="h-5 w-5 mr-2 text-green-600" />
              <h4 className="font-semibold text-green-800">Seu Impacto</h4>
            </div>
            <p className="text-green-700 text-sm">
              Ao pedir este prato, você estará doando <strong>{formatPrice(donationAmount)}</strong> para 
              a Casa de Acolhida Padre Eustáquio, ajudando crianças e adolescentes em tratamento contra o câncer.
            </p>
          </div>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button 
              className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white"
              onClick={() => {
                // Aqui poderia abrir o Google Maps ou WhatsApp
                window.open(`https://www.google.com/maps/search/${encodeURIComponent(restaurante.endereco)}`, '_blank')
              }}
            >
              <MapPin className="h-4 w-4 mr-2" />
              Ver no Mapa
            </Button>
            
            <Button 
              variant="outline" 
              className="flex-1 border-yellow-600 text-yellow-600 hover:bg-yellow-50"
              onClick={() => {
                const phone = restaurante.telefone.replace(/\D/g, '')
                const message = `Olá! Gostaria de saber mais sobre o prato "${restaurante.prato.nome}" do Circuito Chefs Contra o Câncer.`
                window.open(`https://wa.me/55${phone}?text=${encodeURIComponent(message)}`, '_blank')
              }}
            >
              <Phone className="h-4 w-4 mr-2" />
              Entrar em Contato
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default RestaurantModal

