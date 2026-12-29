import { useAuth } from '../lib/AuthContext';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const { user, supabase } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      // Redirect to login if not authenticated
      window.location.href = '/admin/login';
    }
  }, [user]);

  const loadAppointments = async () => {
    setLoading(true);
    setError('');
    try {
      const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .eq('professional_id', user.user_id) // assuming professional_id links to user
        .order('date', { ascending: true });

      if (error) throw error;
      setAppointments(data || []);
    } catch (err) {
      setError('Erro ao carregar agendamentos');
    } finally {
      setLoading(false);
    }
  }, [user, supabase]);

  if (!user) return null; // will redirect above

  return (
    <div className="admin-dashboard">
      <nav className="admin-nav container">
        <Link to="/admin" className="admin-logo">Studio Maria Admin</Link>
        <div className="user-info">
          <span>Bem-vinda, {user.email}</span>
          <button onClick={() => supabase.auth.signOut()}>Sair</button>
        </div>
      </nav>

      <main className="admin-main container">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

        {error && <p className="text-red-600 mb-4">{error}</p>}

        {loading && <p className="text-yellow-600 mb-4">Carregando...</p>}

        {!loading && !error && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4">Agenda de Hoje</h2>
                {loading ? (
                  <p>Carregando...</p>
                ) : (
                  <div className="space-y-4">
                    {appointments.map((appt) => (
                      <div key={appt.id} className="border-b pb-2">
                        <p className="font-medium">{appt.date} {appt.time}</p>
                        <span className="text-sm">{appt.service}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4">Resumo</h2>
                <p className="text-gray-600">
                  <span className="font-semibold">Total de agendamentos:</span> {appointments.length}
                </p>
                <p className="mt-2">
                  <span className="font-semibold">Hoje:</span> {new Date().toLocaleDateString('pt-BR')}
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">Gerenciamento Rápido</h2>
              <div className="grid grid-cols-2 gap-4">
                <Link to="/admin/services" className="btn btn-primary">
                  Gerenciar Serviços
                </Link>
                <Link to="/admin/professionals" className="btn btn-primary">
                  Gerenciar Profissionais
                </Link>
                <Link to="/admin/schedule" className="btn btn-primary">
                  Configurar Horários
                </Link>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}