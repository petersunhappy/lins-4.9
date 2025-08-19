import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Navigate } from 'react-router-dom';
import { 
  Users, 
  Calendar, 
  Trophy, 
  Settings, 
  BarChart3, 
  UserPlus, 
  Plus,
  Star,
  Video,
  Image
} from 'lucide-react';

export const Admin: React.FC = () => {
  const { user } = useApp();

  if (!user || user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  const adminStats = [
    { label: 'Total de Atletas', value: '24', icon: Users, color: 'text-blue-500' },
    { label: 'Treinos Ativos', value: '8', icon: Calendar, color: 'text-green-500' },
    { label: 'Eventos do Mês', value: '12', icon: Trophy, color: 'text-purple-500' },
    { label: 'Taxa de Participação', value: '87%', icon: BarChart3, color: 'text-orange-500' }
  ];

  const quickActions = [
    { title: 'Adicionar Atleta', icon: UserPlus, color: 'bg-blue-500', description: 'Cadastrar novo membro' },
    { title: 'Criar Treino', icon: Plus, color: 'bg-green-500', description: 'Novo treinamento' },
    { title: 'Definir MVP', icon: Star, color: 'bg-yellow-500', description: 'Melhor da semana' },
    { title: 'Iniciar Live', icon: Video, color: 'bg-red-500', description: 'Transmissão ao vivo' },
    { title: 'Upload Mídia', icon: Image, color: 'bg-purple-500', description: 'Adicionar fotos/vídeos' },
    { title: 'Configurações', icon: Settings, color: 'bg-gray-500', description: 'Ajustes do sistema' }
  ];

  const recentActivity = [
    { action: 'Novo atleta cadastrado', user: 'João Silva', time: '2 horas atrás' },
    { action: 'Treino completado', user: 'Maria Santos', time: '4 horas atrás' },
    { action: 'Evento criado', user: 'Admin', time: '1 dia atrás' },
    { action: 'MVP da semana definido', user: 'Admin', time: '2 dias atrás' }
  ];
  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Painel Administrativo
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gerencie atletas, treinos e eventos do Lions
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {adminStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  </div>
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Ações Rápidas
                </h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {quickActions.map((action, index) => {
                    const Icon = action.icon;
                    return (
                      <button
                        key={index}
                        className="flex flex-col items-center p-6 bg-gray-50 dark:bg-gray-700 rounded-xl hover:shadow-md transition-all duration-200 group"
                      >
                        <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="font-medium text-gray-900 dark:text-white mb-1">
                          {action.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                          {action.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Atividade Recente
              </h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {activity.action}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {activity.user} • {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Management Sections */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Athletes Management */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
                <Users className="h-5 w-5 mr-2 text-yellow-500" />
                Gestão de Atletas
              </h2>
            </div>
            <div className="p-6">
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Sistema de gestão de atletas em desenvolvimento
                </p>
                <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-yellow-600 transition-colors duration-200">
                  Gerenciar Atletas
                </button>
              </div>
            </div>
          </div>

          {/* Training Management */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-yellow-500" />
                Gestão de Treinos
              </h2>
            </div>
            <div className="p-6">
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Sistema de criação de treinos em desenvolvimento
                </p>
                <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-yellow-600 transition-colors duration-200">
                  Criar Treino
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Live Streaming Section */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
              <Video className="h-5 w-5 mr-2 text-yellow-500" />
              Transmissões ao Vivo
            </h2>
          </div>
          <div className="p-6">
            <div className="text-center py-8">
              <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Sistema de transmissão ao vivo em desenvolvimento
              </p>
              <div className="space-x-4">
                <button className="bg-red-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-600 transition-colors duration-200">
                  Iniciar Live Lions
                </button>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors duration-200">
                  Live NBB/NBA
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};