const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

export const api = {
  login: async (username, password) => {
    const res = await fetch(`${API_URL}/auth/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    if (!res.ok) throw new Error('Login falhou');
    return res.json();
  },

  logout: async (token) => {
    const res = await fetch(`${API_URL}/auth/logout/`, {
      method: 'POST',
      headers: { 'Authorization': `Token ${token}` }
    });
    if (!res.ok) throw new Error('Logout falhou');
  },

  questoes: async (token) => {
    const res = await fetch(`${API_URL}/questoes/`, {
      headers: { 'Authorization': `Token ${token}` }
    });
    if (!res.ok) throw new Error('Erro ao buscar questões');
    return res.json();
  },

  submeter_respostas: async (token, respostas) => {
    const res = await fetch(`${API_URL}/respostas/submeter/`, {
      method: 'POST',
      headers: {
        'Authorization': `Token ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ respostas })
    });
    if (!res.ok) throw new Error('Erro ao submeter respostas');
    return res.json();
  },

  resultado: async (token) => {
    const res = await fetch(`${API_URL}/respostas/resultado/`, {
      headers: { 'Authorization': `Token ${token}` }
    });
    if (!res.ok) throw new Error('Erro ao buscar resultado');
    return res.json();
  },

  turmas: async (token) => {
    const res = await fetch(`${API_URL}/turmas/`, {
      headers: { 'Authorization': `Token ${token}` }
    });
    if (!res.ok) throw new Error('Erro ao buscar turmas');
    return res.json();
  },

  desempenho_turma: async (token, turmaId) => {
    const res = await fetch(`${API_URL}/turmas/${turmaId}/desempenho/`, {
      headers: { 'Authorization': `Token ${token}` }
    });
    if (!res.ok) throw new Error('Erro ao buscar desempenho');
    return res.json();
  }
};
