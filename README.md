# Site Circuito Chefs Contra o Câncer 2025

## Sobre o Projeto

Este é o site oficial do **Circuito Chefs Contra o Câncer 2025**, uma iniciativa solidária que acontece durante todo o mês de setembro (Setembro Dourado) em Belo Horizonte. O projeto une gastronomia e solidariedade para apoiar a Casa de Acolhida Padre Eustáquio (CAPE).

## Características do Site

### ✨ Design e Identidade Visual
- **Cores da CAPE**: Aplicação fiel da identidade visual da Casa de Acolhida Padre Eustáquio
- **Laranja Principal**: #F5A623 (cor principal da CAPE)
- **Verde**: #8BC34A (cor secundária da CAPE)
- **Roxo**: #9C27B0 (cor de destaque da CAPE)
- **Tipografia**: Inter (títulos) e fontes do sistema
- **Animações**: Efeitos hover suaves e transições elegantes

### 🏠 Estrutura do Site

#### 1. **Header**
- Logo com coração animado
- Menu de navegação responsivo
- Botão de call-to-action "Participar"

#### 2. **Seção Hero**
- Título impactante: "Escolha um prato e ajude a salvar vidas"
- Descrição do projeto
- Botões para "Ver Restaurantes" e "Sobre a CAPE"
- Badge "Setembro Dourado 2025"

#### 3. **Seção de Estatísticas**
- 10+ Estabelecimentos Participantes
- 1.300+ Famílias Acolhidas pela CAPE
- 11 Anos de Chefs Contra o Câncer

#### 4. **Sobre a CAPE**
- Descrição da organização
- Cards com: Acolhimento Integral, Cuidado Multidisciplinar, Impacto Real

#### 5. **Como Funciona**
- Processo em 3 passos simples
- Ícones numerados com explicações claras

#### 6. **Restaurantes Participantes** ⭐
- **Lista completa** dos 10 estabelecimentos participantes
- **Filtros funcionais** por categoria e bairro
- **Busca em tempo real** por nome do restaurante ou prato
- **Cards informativos** com:
  - Nome do restaurante e categoria
  - Localização (bairro)
  - Chef responsável (quando disponível)
  - Prato participante com descrição
  - Valor do prato
  - Tipo (Prato Especial ou Cardápio Fixo)
  - Contatos (telefone, Instagram)
  - Horário de funcionamento
- **Modal de detalhes** com informações completas
- **Cálculo automático** do valor da doação (40% do preço)

#### 7. **Jantar de Encerramento**
- Data: 30 de setembro de 2025
- Local: Complexo CentoeQuatro
- Lista dos chefs participantes
- Informações do evento

#### 8. **Contato**
- Informações da CAPE
- Contatos do projeto
- Links para redes sociais

#### 9. **Footer**
- Links úteis organizados
- Informações sobre o Setembro Dourado
- Copyright

### 🛠 Tecnologias Utilizadas

- **React 18** - Framework principal
- **Vite** - Build tool e desenvolvimento
- **Tailwind CSS** - Estilização
- **Shadcn/UI** - Componentes de interface
- **Lucide React** - Ícones
- **JavaScript ES6+** - Lógica da aplicação

### 📱 Funcionalidades

#### Busca e Filtros
- **Busca em tempo real**: Digite o nome do restaurante ou prato
- **Filtro por categoria**: Restaurante, Bar/Choperia, Pizzaria, etc.
- **Filtro por bairro**: Lourdes, Savassi, Belvedere, etc.
- **Contador dinâmico**: Mostra quantos estabelecimentos foram encontrados

#### Modal de Detalhes
- **Informações completas** do estabelecimento
- **Endereço completo**
- **Contatos** (telefone, Instagram, e-mail)
- **Horário de funcionamento**
- **Detalhes do prato** participante
- **Cálculo da doação** (40% do valor)
- **Seção "Seu Impacto"** destacando a contribuição

#### Responsividade
- **Design mobile-first**
- **Layout adaptativo** para tablets e desktops
- **Navegação otimizada** para touch
- **Imagens responsivas**

### 📊 Dados dos Restaurantes

O site inclui **10 estabelecimentos participantes** com dados reais:

1. **68 La Pizzeria** (Lourdes e Vila da Serra)
2. **AVRA** (Lourdes)
3. **Bar da Lora Savassi** (Savassi)
4. **Belves Bistrô** (Belvedere)
5. **Dona Lucinha Matriz** (São Pedro)
6. **Lagar Tragaluz** (Lourdes)
7. **La Vera por Leonardo Fontanelli** (Vale do Sereno)
8. **Minas Demais** (Anchieta)
9. **Ninetto Trattoria** (Belvedere)

Cada restaurante possui:
- **Prato especial** ou do cardápio fixo
- **Preços** variando de R$ 45,00 a R$ 102,00
- **Descrições detalhadas** dos pratos
- **Informações de contato** completas

### 🎨 Elementos Visuais Especiais

- **Coração animado** no header (batimento cardíaco)
- **Gradientes suaves** nas seções
- **Cards com bordas coloridas** da identidade CAPE
- **Efeitos hover** com elevação e sombras
- **Badges coloridos** para categorias
- **Ícones temáticos** (garfo/faca, coração, calendário, etc.)

### 🚀 Como Executar Localmente

```bash
# Instalar dependências
pnpm install

# Executar em modo desenvolvimento
pnpm run dev

# Build para produção
pnpm run build

# Preview do build
pnpm run preview
```

### 📁 Estrutura de Arquivos

```
circuito-chefs-site/
├── src/
│   ├── components/
│   │   ├── ui/           # Componentes base (shadcn/ui)
│   │   ├── RestaurantCard.jsx
│   │   └── RestaurantModal.jsx
│   ├── data/
│   │   └── restaurantes.js
│   ├── App.jsx           # Componente principal
│   ├── App.css          # Estilos personalizados
│   └── main.jsx         # Entry point
├── public/
├── dist/                # Build de produção
└── package.json
```

### 🎯 Objetivos Alcançados

✅ **Site completo e funcional** com todas as seções necessárias  
✅ **Design fiel à identidade visual** da CAPE  
✅ **Lista completa** dos restaurantes participantes  
✅ **Funcionalidades de busca e filtro** avançadas  
✅ **Modal informativo** com detalhes dos estabelecimentos  
✅ **Cálculo automático** das doações  
✅ **Design responsivo** para todos os dispositivos  
✅ **Performance otimizada** com build de produção  
✅ **Código limpo e bem estruturado**  

### 📞 Contatos do Projeto

**Casa de Acolhida Padre Eustáquio (CAPE)**
- 📍 Alameda Ipê Branco, 28 - São Luiz, Belo Horizonte - MG
- 📞 (31) 3401-8000
- 📱 (31) 98896-5593 (WhatsApp)
- 📧 cape@cape-mg.org.br
- 📱 @capebh

**Projeto Chefs Contra o Câncer**
- 📧 chefscontraocancer@romanocomunicacao.com
- 👥 Curadores: João H. Eugênio e Thiago Romano

---

**Desenvolvido com ❤️ para apoiar a causa do câncer infantojuvenil**

*"Escolha um prato e ajude a salvar vidas"*

