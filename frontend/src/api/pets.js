const API_URL = 'https://pet-shelter-vercel.vercel.app';

async function request(path = '', options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers
      }
    });
  } catch {
    throw new Error('Cannot connect to the backend. Make sure your backend server is running on port 3000.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }
  return data;
}

export const getPets = () => request();
export const getStats = () => request('/stats');
export const addPet = (pet) => request('', {
  method: 'POST',
  body: JSON.stringify(pet)
});
export const updatePet = (id, updates) => request(`/${id}`, {
  method: 'PATCH',
  body: JSON.stringify(updates)
});
export const deletePet = (id) => request(`/${id}`, {
  method: 'DELETE'
});
