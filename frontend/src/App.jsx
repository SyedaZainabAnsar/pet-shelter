import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Stats from './components/Stats.jsx';
import FilterBar from './components/FilterBar.jsx';
import PetForm from './components/PetForm.jsx';
import PetList from './components/PetList.jsx';
import { addPet, deletePet, getPets, getStats, updatePet } from './api/pets.js';
import './App.css';

const emptyStats = { total: 0, available: 0, adopted: 0 };

export default function App() {
  const [pets, setPets] = useState([]);
  const [stats, setStats] = useState(emptyStats);
  const [filter, setFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [editingPet, setEditingPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function refreshData() {
    const [petData, statsData] = await Promise.all([getPets(), getStats()]);
    setPets(petData);
    setStats(statsData);
  }

  useEffect(() => {
    refreshData()
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const visiblePets = useMemo(
    () => filter === 'All' ? pets : pets.filter((pet) => pet.species === filter),
    [pets, filter]
  );

  function openAddForm() {
    setEditingPet(null);
    setShowForm(true);
    setError('');
  }

  function openEditForm(pet) {
    setEditingPet(pet);
    setShowForm(true);
    setError('');
  }

  async function savePet(payload) {
    setSaving(true);
    setError('');
    try {
      if (editingPet) {
        await updatePet(editingPet.id, payload);
      } else {
        await addPet(payload);
      }
      await refreshData();
      setShowForm(false);
      setEditingPet(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function adoptPet(pet) {
    if (!window.confirm(`Mark ${pet.name} as adopted?`)) return;
    setError('');
    try {
      await updatePet(pet.id, { status: 'Adopted' });
      await refreshData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function removePet(pet) {
    if (!window.confirm(`Are you sure you want to delete ${pet.name}?`)) return;
    setError('');
    try {
      await deletePet(pet.id);
      await refreshData();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page-shell">
      <Header />

      <section className="welcome-row">
        <div>
          <p className="eyebrow">OUR SHELTER FAMILY</p>
          <h2>Every pet deserves a loving home.</h2>
          <p className="welcome-copy">Browse our lovely pets and help them find their people.</p>
        </div>
        <button className="button button-primary add-button" onClick={openAddForm}>
          <span>＋</span> Add a pet
        </button>
      </section>

      <Stats stats={stats} />

      {error && (
        <div className="error-message" role="alert">
          <strong>Something went wrong:</strong> {error}
          <button type="button" onClick={() => setError('')} aria-label="Dismiss error">×</button>
        </div>
      )}

      {showForm && (
        <PetForm
          pet={editingPet}
          onSave={savePet}
          onCancel={() => { setShowForm(false); setEditingPet(null); }}
          saving={saving}
        />
      )}

      <section className="pets-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">GET TO KNOW THEM</p>
            <h2>Meet the pets</h2>
          </div>
          <span className="pet-count">{visiblePets.length} {visiblePets.length === 1 ? 'pet' : 'pets'}</span>
        </div>

        <FilterBar selected={filter} onChange={setFilter} />

        {loading ? (
          <div className="loading-state">Loading our pets...</div>
        ) : error && pets.length === 0 ? (
          <div className="empty-state">
            <span>🐾</span>
            <h3>We couldn't load the pets</h3>
            <p>Check that your backend server is running, then refresh the page.</p>
            <button className="button button-primary" onClick={() => {
              setLoading(true);
              refreshData().catch((err) => setError(err.message)).finally(() => setLoading(false));
            }}>Try again</button>
          </div>
        ) : (
          <PetList pets={visiblePets} onEdit={openEditForm} onDelete={removePet} onAdopt={adoptPet} />
        )}
      </section>

      <footer className="site-footer">Made with care for every paw, feather and fluffy tail. 🐾</footer>
    </main>
  );
}
