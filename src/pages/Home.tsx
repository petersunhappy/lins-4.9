import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Crown, Calendar, Users, Trophy, ArrowRight, Star, Play } from 'lucide-react';

export const Home: React.FC = () => {
  const { user } = useApp();

  const features = [
    {
      icon: Calendar,
      title: 'Treinos Personalizados',
      description: 'Sistema completo de treinamentos com métricas customizáveis'
    },
    {
      icon: Users,
      title: 'Gestão de Atletas',
      description: 'Controle total sobre o desenvolvimento dos jogadores'
    },
    {
      icon: Trophy,
      title: 'Estatísticas Avançadas',
      description: 'Acompanhe a evolução e performance de cada atleta'
    },
    {
      icon: Star,
      title: 'Melhor da Semana',
      description: 'Reconhecimento aos atletas que mais se destacaram'
    }
  ];

  const upcomingEvents = [
    {
      type: 'game',
      title: 'Lions vs Thunder',
      date: '2025-01-25',
      time: '19:00',
      location: 'Arena Lions'
    },
    {
      type: 'training',
      title: 'Treino Técnico',
      date: '2025-01-22',
      time: '18:30',
      location: 'Quadra Principal'
    },
    {
      type: 'training',
      title: 'Condicionamento Físico',
      date: '2025-01-23',
      time: '17:00',
      location: 'Academia Lions'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <Crown className="h-20 w-20 text-white" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              Lions Basketball
            </h1>
            <p className="text-xl lg:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              Excelência em formação de atletas. Tradição, disciplina e paixão pelo basquete.
            </p>
            
            {user ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center space-x-2 bg-white text-yellow-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
              >
                <span>Acessar Dashboard</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            ) : (
              <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
                <Link
                  to="/login"
                  className="inline-flex items-center space-x-2 bg-white text-yellow-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                >
                  <span>Fazer Login</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <button className="inline-flex items-center space-x-2 border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-yellow-600 transition-all duration-300">
                  <span>Saber Mais</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Nossa Plataforma
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Sistema completo para gestão de atletas, treinamentos e desenvolvimento esportivo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="bg-yellow-500 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Próximos Eventos
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Fique por dentro da agenda do time
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    event.type === 'game' 
                      ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                      : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                  }`}>
                    {event.type === 'game' ? 'Jogo' : 'Treino'}
                  </span>
                  {event.type === 'game' && <Play className="h-5 w-5 text-yellow-500" />}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {event.title}
                </h3>
                <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                  <p>{new Date(event.date).toLocaleDateString('pt-BR')} - {event.time}</p>
                  <p>{event.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">
            Junte-se aos Lions
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Faça parte do nosso time e desenvolva seu potencial no basquete
          </p>
          {!user && (
            <Link
              to="/login"
              className="inline-flex items-center space-x-2 bg-white text-yellow-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              <span>Começar Agora</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};