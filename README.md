# Lions Basketball Team - Site Oficial

Site completo para gestão do time de basquete Lions, desenvolvido com React, Vite, Tailwind CSS e Supabase.

## Funcionalidades

### 🏀 Para Atletas
- **Dashboard Personalizado**: Visão geral dos treinos, estatísticas e lembretes
- **Sistema de Treinamentos**: Treinos customizáveis com métricas específicas
- **Evolução Individual**: Gráficos de progresso e análise de performance
- **Galeria Multimídia**: Upload e visualização de fotos e vídeos
- **Calendário de Eventos**: Jogos, treinos e reuniões

### 👑 Para Administradores
- **Gestão Completa de Atletas**: Criar, editar e gerenciar perfis
- **Criação de Treinos**: Sistema flexível com métricas customizáveis
- **Melhor da Semana**: Destaque para atletas em evidência
- **Lives de Jogos**: Integração com YouTube para transmissões
- **Analytics Avançadas**: Relatórios e análises de performance

### 🎨 Design e UX
- **Modo Claro/Escuro**: Alternância suave entre temas
- **Design Responsivo**: Otimizado para todos os dispositivos
- **Paleta Lions**: Dourado (#FFD700), Preto, Branco e cinzas
- **Micro-interações**: Animações e transições suaves
- **Acessibilidade**: Interface inclusiva e intuitiva

## Stack Tecnológica

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Backend**: Supabase (Auth, Database, Storage)
- **State Management**: Context API
- **Routing**: React Router DOM
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animations**: Framer Motion

## Instalação e Configuração

### Pré-requisitos
- Node.js (versão 18 ou superior)
- Conta no Supabase

### 1. Clone o repositório
```bash
git clone <repository-url>
cd lions-basketball
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure o Supabase
1. Crie um novo projeto no [Supabase](https://supabase.com)
2. Copie `.env.example` para `.env`
3. Adicione suas credenciais do Supabase no arquivo `.env`:

```env
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase
```

### 4. Execute as migrações do banco
Execute os scripts SQL na pasta `/supabase/migrations` no editor SQL do Supabase.

### 5. Execute o projeto
```bash
npm run dev
```

## Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
├── contexts/           # Context API para estado global
├── lib/                # Configurações e utilitários
├── pages/              # Páginas da aplicação
├── types/              # Definições de tipos TypeScript
└── main.tsx           # Ponto de entrada da aplicação
```

## Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## Suporte

Para suporte, entre em contato através do email: admin@lionsbasketball.com

---

Desenvolvido com ❤️ para o Lions Basketball Team