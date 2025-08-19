import React, { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Heart, MapPin, Clock, Phone, Mail, Instagram, Calendar, Users, Target, Search, Filter } from 'lucide-react'
import RestaurantCard from './components/RestaurantCard.jsx'
import RestaurantModal from './components/RestaurantModal.jsx'
import { restaurantes, categorias, bairros } from './data/restaurantes.js'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todas')
  const [selectedBairro, setSelectedBairro] = useState('Todos')
  const [selectedRestaurant, setSelectedRestaurant] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Filtrar restaurantes baseado nos critérios de busca
  const filteredRestaurants = useMemo(() => {
    return restaurantes.filter(restaurante => {
      const matchesSearch = restaurante.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           restaurante.prato.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           restaurante.descricao.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesCategory = selectedCategory === 'Todas' || restaurante.categoria === selectedCategory
      const matchesBairro = selectedBairro === 'Todos' || restaurante.bairro === selectedBairro
      
      return matchesSearch && matchesCategory && matchesBairro
    })
  }, [searchTerm, selectedCategory, selectedBairro])

  const handleViewDetails = (restaurante) => {
    setSelectedRestaurant(restaurante)
    setIsModalOpen(true)
  }

  const scrollToRestaurants = () => {
    document.getElementById('restaurantes')?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-2 cape-border-orange">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Heart className="h-8 w-8 cape-text-orange cape-heart" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800 cape-title">Circuito Chefs Contra o Câncer</h1>
                <p className="text-sm cape-text-green font-medium">Setembro Dourado 2025</p>
              </div>
            </div>
            <div className="hidden md:flex space-x-6">
              <a href="#sobre" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">Sobre</a>
              <a href="#restaurantes" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">Restaurantes</a>
              <a href="#jantar" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">Jantar de Encerramento</a>
              <a href="#contato" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">Contato</a>
            </div>
            <Button className="btn-cape-primary hover-lift">
              Participar
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 cape-gradient opacity-5"></div>
        <div className="container mx-auto text-center relative z-10">
          <Badge className="mb-4 cape-bg-orange text-white border-orange-300 hover-lift">
            Setembro Dourado 2025
          </Badge>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 cape-title">
            Escolha um prato e<br />
            <span className="cape-text-orange">ajude a salvar vidas</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Durante todo o mês de setembro, restaurantes, bares, cafés e confeitarias de Belo Horizonte 
            oferecem pratos especiais com parte da renda revertida para a Casa de Acolhida Padre Eustáquio (CAPE).
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="btn-cape-primary hover-lift" onClick={scrollToRestaurants}>
              <MapPin className="mr-2 h-5 w-5" />
              Ver Restaurantes
            </Button>
            <Button size="lg" variant="outline" className="border-2 cape-border-green cape-text-green hover:bg-green-50 hover-lift">
              <Heart className="mr-2 h-5 w-5" />
              Sobre a CAPE
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 section-orange">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="hover-lift">
              <div className="text-4xl font-bold mb-2 cape-title">{restaurantes.length}+</div>
              <div className="text-orange-100">Estabelecimentos Participantes</div>
            </div>
            <div className="hover-lift">
              <div className="text-4xl font-bold mb-2 cape-title">1.300+</div>
              <div className="text-orange-100">Famílias Acolhidas pela CAPE</div>
            </div>
            <div className="hover-lift">
              <div className="text-4xl font-bold mb-2 cape-title">11</div>
              <div className="text-orange-100">Anos de Chefs Contra o Câncer</div>
            </div>
          </div>
        </div>
      </section>

      {/* About CAPE Section */}
      <section id="sobre" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-800 mb-4">Sobre a CAPE</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A Casa de Acolhida Padre Eustáquio é uma organização sem fins lucrativos que, desde 2013, 
              transforma um dos momentos mais difíceis na vida de muitas famílias em uma jornada de 
              acolhimento, dignidade e esperança.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-yellow-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-12 w-12 text-yellow-600 mb-4" />
                <CardTitle className="text-gray-800">Acolhimento Integral</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  Oferece hospedagem gratuita e segura para crianças e adolescentes em tratamento 
                  contra o câncer, junto com seus acompanhantes.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-yellow-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Heart className="h-12 w-12 text-yellow-600 mb-4" />
                <CardTitle className="text-gray-800">Cuidado Multidisciplinar</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  Equipe formada por psicólogos, assistentes sociais, nutricionistas e professores 
                  oferece apoio completo às famílias.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-yellow-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Target className="h-12 w-12 text-yellow-600 mb-4" />
                <CardTitle className="text-gray-800">Impacto Real</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  Capacidade para até 120 pessoas simultaneamente, já acolheu quase 1.300 famílias 
                  desde sua fundação.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 bg-gray-50 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-800 mb-4">Como Funciona</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Participe do Circuito Chefs Contra o Câncer de forma simples e faça a diferença
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-yellow-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h4 className="text-xl font-semibold text-gray-800 mb-2">Escolha um Restaurante</h4>
              <p className="text-gray-600">Navegue pela lista de estabelecimentos participantes e escolha onde deseja comer.</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h4 className="text-xl font-semibold text-gray-800 mb-2">Peça o Prato Especial</h4>
              <p className="text-gray-600">Solicite o prato especial do Circuito Chefs Contra o Câncer no estabelecimento.</p>
            </div>
            <div className="text-center">
              <div className="cape-bg-orange text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4 hover-lift">3</div>
              <h4 className="text-xl font-semibold text-gray-800 mb-2 cape-subtitle">Ajude a Salvar Vidas</h4>
              <p className="text-gray-600">40% do valor do prato é automaticamente doado para a CAPE, ajudando crianças em tratamento.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurantes Participantes */}
      <section id="restaurantes" className="py-20 px-4 bg-gradient-to-b from-green-50 to-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-800 mb-4 cape-title">Restaurantes Participantes</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conheça os estabelecimentos que fazem parte do Circuito Chefs Contra o Câncer 2025
            </p>
          </div>

          {/* Filtros */}
          <div className="mb-8 space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Buscar por restaurante ou prato..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 cape-border-orange focus:border-orange-400 hover-lift"
                  />
                </div>
              </div>
              
              <div className="flex gap-4">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48 cape-border-orange focus:border-orange-400 hover-lift">
                    <Filter className="h-4 w-4 mr-2 cape-text-orange" />
                    <SelectValue placeholder="Categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    {categorias.map(categoria => (
                      <SelectItem key={categoria} value={categoria}>
                        {categoria}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedBairro} onValueChange={setSelectedBairro}>
                  <SelectTrigger className="w-48 cape-border-green focus:border-green-400 hover-lift">
                    <MapPin className="h-4 w-4 mr-2 cape-text-green" />
                    <SelectValue placeholder="Bairro" />
                  </SelectTrigger>
                  <SelectContent>
                    {bairros.map(bairro => (
                      <SelectItem key={bairro} value={bairro}>
                        {bairro}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="text-center text-gray-600">
              <Badge variant="outline" className="cape-border-orange cape-text-orange">
                {filteredRestaurants.length} {filteredRestaurants.length === 1 ? 'estabelecimento encontrado' : 'estabelecimentos encontrados'}
              </Badge>
            </div>
          </div>

          {/* Grid de Restaurantes */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map(restaurante => (
              <RestaurantCard
                key={restaurante.id}
                restaurante={restaurante}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>

          {filteredRestaurants.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-16 w-16 mx-auto" />
              </div>
              <h4 className="text-xl font-semibold text-gray-600 mb-2">Nenhum restaurante encontrado</h4>
              <p className="text-gray-500">Tente ajustar os filtros ou termo de busca</p>
            </div>
          )}
        </div>
      </section>

      {/* Jantar de Encerramento */}
      <section id="jantar" className="py-20 px-4 bg-gradient-to-r from-yellow-600 to-yellow-700 text-white">
        <div className="container mx-auto text-center">
          <Calendar className="h-16 w-16 mx-auto mb-6" />
          <h3 className="text-4xl font-bold mb-4">Jantar de Encerramento</h3>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            No dia 30 de setembro de 2025, no Complexo CentoeQuatro, acontece o jantar de gala 
            com menu degustação preparado por chefs renomados de todo o Brasil.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="text-2xl font-semibold mb-4">Chefs Participantes</h4>
              <div className="text-left space-y-2">
                <p>• Onildo Rocha (Notiê)</p>
                <p>• Morena Leite (Capim Santo)</p>
                <p>• Marco Renzetti (Fame Osteria)</p>
                <p>• Rodrigo Fonseca (Taste-Vin)</p>
                <p>• Victor Zulliani (Terraço Niê)</p>
              </div>
            </div>
            <div>
              <h4 className="text-2xl font-semibold mb-4">Informações do Evento</h4>
              <div className="text-left space-y-2">
                <p><Calendar className="inline h-4 w-4 mr-2" />30 de setembro de 2025</p>
                <p><MapPin className="inline h-4 w-4 mr-2" />Complexo CentoeQuatro</p>
                <p><Users className="inline h-4 w-4 mr-2" />300 pessoas</p>
                <p><Heart className="inline h-4 w-4 mr-2" />100% da renda para a CAPE</p>
              </div>
            </div>
          </div>
          <Button size="lg" className="bg-white text-yellow-600 hover:bg-gray-100">
            Garantir Ingresso
          </Button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-800 mb-4">Contato</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Entre em contato conosco para mais informações sobre o projeto
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-2xl font-semibold text-gray-800 mb-6">Casa de Acolhida Padre Eustáquio</h4>
              <div className="space-y-4">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-yellow-600 mr-3" />
                  <span className="text-gray-600">Alameda Ipê Branco, 28 - São Luiz, Belo Horizonte - MG</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-yellow-600 mr-3" />
                  <span className="text-gray-600">(31) 3401-8000</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-yellow-600 mr-3" />
                  <span className="text-gray-600">(31) 98896-5593 (WhatsApp)</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-yellow-600 mr-3" />
                  <span className="text-gray-600">cape@cape-mg.org.br</span>
                </div>
                <div className="flex items-center">
                  <Instagram className="h-5 w-5 text-yellow-600 mr-3" />
                  <span className="text-gray-600">@capebh</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-2xl font-semibold text-gray-800 mb-6">Projeto Chefs Contra o Câncer</h4>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-yellow-600 mr-3" />
                  <span className="text-gray-600">chefscontraocancer@romanocomunicacao.com</span>
                </div>
                <div className="mt-6">
                  <p className="text-gray-600 mb-4">Curadores:</p>
                  <p className="text-gray-800 font-medium">João H. Eugênio e Thiago Romano</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="h-6 w-6 text-yellow-400" />
                <h5 className="text-xl font-bold">Circuito Chefs Contra o Câncer</h5>
              </div>
              <p className="text-gray-300">
                Unindo gastronomia e solidariedade para apoiar crianças e adolescentes em tratamento contra o câncer.
              </p>
            </div>
            
            <div>
              <h5 className="text-lg font-semibold mb-4">Links Úteis</h5>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#sobre" className="hover:text-yellow-400 transition-colors">Sobre o Projeto</a></li>
                <li><a href="#restaurantes" className="hover:text-yellow-400 transition-colors">Restaurantes</a></li>
                <li><a href="#jantar" className="hover:text-yellow-400 transition-colors">Jantar de Encerramento</a></li>
                <li><a href="https://cape-mg.org.br" className="hover:text-yellow-400 transition-colors">Site da CAPE</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="text-lg font-semibold mb-4">Setembro Dourado</h5>
              <p className="text-gray-300 mb-4">
                Mês de conscientização pelo câncer infantojuvenil. Toda infância merece um futuro.
              </p>
              <p className="text-sm text-gray-400">
                Com cuidado e diagnóstico precoce, o câncer infantojuvenil pode ter até 80% de cura.
              </p>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Circuito Chefs Contra o Câncer. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Modal de Restaurante */}
      <RestaurantModal
        restaurante={selectedRestaurant}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}

export default App

