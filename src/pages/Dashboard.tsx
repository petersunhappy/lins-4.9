import React, { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import { 
  Calendar, 
  Clock, 
  Trophy, 
  Target, 
  TrendingUp, 
  Star,
  MapPin,
  Users,
  Award,
  Activity,
  Bell,
  ChevronRight
} from 'lucide-react';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { supabase } from '../lib/supabase';
import { Training, Event, PlayerOfWeek, TrainingRecord } from '../types';

export const Dashboard: React.FC = () => {
  const { user } = useApp();
  const [loading, setLoading] = useState(true);
  const [playerOfWeek, setPlayerOfWeek] = useState<PlayerOfWeek | null>(null);
  const [todayTrainings, setTodayTrainings] = useState<Training[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [weeklyStats, setWeeklyStats] = useState({
    completedTrainings: 0,
    totalTrainings: 0,
    avgSleep: 0,
    streak: 0
  });
  const [reminders, setReminders] = useState<string[]>([]);

  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    try {
      await Promise.all([
        loadPlayerOfWeek(),
        loadTodayTrainings(),
        loadUpcomingEvents(),
        loadWeeklyStats()
      ]);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadPlayerOfWeek = async () => {
    const startOfWeek = new Date();
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
    
    try {
      const { data, error } = await supabase
        .from('players_of_week')
        .select(`
          *,
          profiles:athlete_id (full_name, avatar_url)
        `)
        .gte('week_start', startOfWeek.toISOString())
        .order('week_start', { ascending: false })
        .limit(1);

      if (!error && data && data.length > 0) {
        setPlayerOfWeek(data[0]);
      }
    } catch (error) {
      console.error('Error loading player of week:', error);
    }
  };

  const loadTodayTrainings = async () => {
    const today = new Date().toISOString().split('T')[0];
    
    try {
      const { data, error } = await supabase
        .from('trainings')
        .select('*')
        .eq('date', today)
        .contains('assigned_athletes', [user?.id])
        .order('created_at', { ascending: true });

      if (!error && data) {
        setTodayTrainings(data);
      }
    } catch (error) {
      console.error('Error loading today trainings:', error);
    }
  };

  const loadUpcomingEvents = async () => {
    const now = new Date().toISOString();
    
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .gte('date', now)
        .or(`participants.cs.{${user?.id}},type.eq.game`)
        .order('date', { ascending: true })
        .limit(5);

      if (!error && data) {
        setUpcomingEvents(data);
      }
    } catch (error) {
      console.error('Error loading upcoming events:', error);
    }
  };

  const loadWeeklyStats = async () => {
    if (!user?.id) return;
    
    const startOfWeek = new Date();
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
    
    try {
      const { data: records, error } = await supabase
        .from('training_records')
        .select('*')
        .eq('athlete_id', user.id)
        .gte('date', startOfWeek.toISOString());

      if (!error && records) {
        const completed = records.filter(r => r.completed).length;
        const total = records.length;
        const avgSleep = records.length > 0 
          ? records.reduce((sum, r) => sum + (r.sleep_hours || 0), 0) / records.length 
          : 0;
        
        setWeeklyStats({
          completedTrainings: completed,
          totalTrainings: total,
          avgSleep: Math.round(avgSleep * 10) / 10,
          streak: calculateStreak(records)
        });
        
        // Generate reminders
        const pendingToday = todayTrainings.filter(t => 
          !records.some(r => r.training_id === t.id && r.completed)
        );
        
        const reminderMessages = [];
        if (pendingToday.length > 0) {
          reminderMessages.push(`Você tem ${pendingToday.length} treino(s) pendente(s) hoje`);
        }
        if (avgSleep > 0 && avgSleep < 7) {
          reminderMessages.push('Tente dormir mais - sono é fundamental para performance');
        }
        
        setReminders(reminderMessages);
      }
    } catch (error) {
      console.error('Error loading weekly stats:', error);
    }
  };

  const calculateStreak = (records: TrainingRecord[]) => {
    if (!records.length) return 0;
    
    const sortedRecords = records
      .filter(r => r.completed)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < sortedRecords.length; i++) {
      const recordDate = new Date(sortedRecords[i].date);
      const diffDays = Math.floor((today.getTime() - recordDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (diffDays === streak) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  };

  if (loading) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Olá, {user?.profile.full_name}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Aqui está um resumo do seu progresso hoje
          </p>
        </div>

        {/* Reminders */}
        {reminders.length > 0 && (
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4 mb-8">
            <div className="flex items-start space-x-3">
              <Bell className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
              <div>
                <h3 className="font-medium text-yellow-800 dark:text-yellow-300 mb-2">
                  Lembretes
                </h3>
                <ul className="space-y-1">
                  {reminders.map((reminder, index) => (
                    <li key={index} className="text-sm text-yellow-700 dark:text-yellow-400">
                      • {reminder}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Weekly Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Treinos Completos</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {weeklyStats.completedTrainings}/{weeklyStats.totalTrainings}
                    </p>
                  </div>
                  <Target className="h-8 w-8 text-green-500" />
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Média de Sono</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {weeklyStats.avgSleep}h
                    </p>
                  </div>
                  <Clock className="h-8 w-8 text-blue-500" />
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Sequência</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {weeklyStats.streak} dias
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-orange-500" />
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Performance</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {weeklyStats.totalTrainings > 0 
                        ? Math.round((weeklyStats.completedTrainings / weeklyStats.totalTrainings) * 100)
                        : 0}%
                    </p>
                  </div>
                  <Activity className="h-8 w-8 text-purple-500" />
                </div>
              </div>
            </div>

            {/* Today's Trainings */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-yellow-500" />
                  Treinos de Hoje
                </h2>
              </div>
              <div className="p-6">
                {todayTrainings.length > 0 ? (
                  <div className="space-y-4">
                    {todayTrainings.map(training => (
                      <div key={training.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`w-3 h-3 rounded-full ${
                            training.type === 'basketball' ? 'bg-orange-500' :
                            training.type === 'aerobic' ? 'bg-blue-500' : 'bg-green-500'
                          }`}></div>
                          <div>
                            <h3 className="font-medium text-gray-900 dark:text-white">
                              {training.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {training.duration} min • Dificuldade {training.difficulty}/5
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">Nenhum treino agendado para hoje</p>
                  </div>
                )}
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
                  <Trophy className="h-5 w-5 mr-2 text-yellow-500" />
                  Próximos Eventos
                </h2>
              </div>
              <div className="p-6">
                {upcomingEvents.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingEvents.map(event => (
                      <div key={event.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            event.type === 'game' ? 'bg-red-100 dark:bg-red-900/30' :
                            event.type === 'training' ? 'bg-blue-100 dark:bg-blue-900/30' :
                            'bg-green-100 dark:bg-green-900/30'
                          }`}>
                            {event.type === 'game' ? <Trophy className="h-5 w-5 text-red-600 dark:text-red-400" /> :
                             event.type === 'training' ? <Activity className="h-5 w-5 text-blue-600 dark:text-blue-400" /> :
                             <Users className="h-5 w-5 text-green-600 dark:text-green-400" />}
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900 dark:text-white">
                              {event.title}
                            </h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                              <span>{new Date(event.date).toLocaleDateString('pt-BR')}</span>
                              <span className="flex items-center">
                                <MapPin className="h-4 w-4 mr-1" />
                                {event.location}
                              </span>
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">Nenhum evento programado</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Player of the Week */}
          <div className="space-y-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
                  <Star className="h-5 w-5 mr-2 text-yellow-500" />
                  Melhor da Semana
                </h2>
              </div>
              <div className="p-6">
                {playerOfWeek ? (
                  <div className="text-center">
                    <div className="relative mb-6">
                      <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 p-1">
                        <img
                          src={playerOfWeek.image_url || `https://images.pexels.com/photos/2834917/pexels-photo-2834917.jpeg`}
                          alt="Player of the Week"
                          className="w-full h-full rounded-full object-cover"
                        />
                      </div>
                      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                        MVP
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {(playerOfWeek as any)?.profiles?.full_name || 'Atleta em Destaque'}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                      {playerOfWeek.description}
                    </p>
                    
                    {/* Stats */}
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-3">Estatísticas</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        {Object.entries(playerOfWeek.stats || {}).map(([key, value]) => (
                          <div key={key} className="text-center">
                            <p className="text-gray-600 dark:text-gray-400 capitalize">{key}</p>
                            <p className="font-semibold text-gray-900 dark:text-white">{value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">Nenhum atleta em destaque esta semana</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};