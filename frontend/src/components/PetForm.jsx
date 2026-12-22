import { useEffect, useState } from 'react';

const emptyForm = {
  name: '',
  species: 'Cat',
  age: '',
  arrivalDate: '',
  status: 'Available',
  notes: ''
};

export default function PetForm({ pet, onSave, onCancel, saving }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (pet) {
      setForm({
        name: pet.name || '',
        species: pet.species || 'Cat',
        age: pet.age ?? '',
        arrivalDate: pet.arrivalDate || '',
        status: pet.status || 'Available',
        notes: pet.notes || ''
      });
    } else {
      setForm(emptyForm);
    }
  }, [pet]);

  function change(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function submit(event) {
    event.preventDefault();
    const payload = {
      name: form.name.trim(),
      species: form.species,
      status: form.status,
      notes: form.notes.trim()
    };
    if (form.age !== '') payload.age = Number(form.age);
    if (form.arrivalDate) payload.arrivalDate = form.arrivalDate;
    onSave(payload);
  }

  return (
    <form className="pet-form" onSubmit={submit}>
      <div className="form-heading">
        <div>
          <p className="eyebrow">{pet ? 'UPDATE DETAILS' : 'NEW ARRIVAL'}</p>
          <h3>{pet ? 'Edit pet' : 'Add a pet'}</h3>
        </div>
        <button className="icon-button" type="button" onClick={onCancel} aria-label="Close form">×</button>
      </div>

      <label>
        Pet name *
        <input name="name" value={form.name} onChange={change} required maxLength="80" placeholder="e.g. Milo" />
      </label>

      <div className="form-two-columns">
        <label>
          Species *
          <select name="species" value={form.species} onChange={change}>
            <option>Cat</option>
            <option>Dog</option>
            <option>Rabbit</option>
            <option>Bird</option>
          </select>
        </label>
        <label>
          Age
          <input name="age" type="number" min="0" max="30" step="1" value={form.age} onChange={change} placeholder="Age" />
        </label>
      </div>

      <div className="form-two-columns">
        <label>
          Arrival date
          <input name="arrivalDate" type="date" value={form.arrivalDate} onChange={change} max={new Date().toISOString().slice(0, 10)} />
        </label>
        <label>
          Status
          <select name="status" value={form.status} onChange={change}>
            <option>Available</option>
            <option>Adopted</option>
          </select>
        </label>
      </div>

      <label>
        Notes
        <textarea name="notes" value={form.notes} onChange={change} rows="3" placeholder="A little about this pet..." />
      </label>

      <div className="form-actions">
        <button className="button button-light" type="button" onClick={onCancel}>Cancel</button>
        <button className="button button-primary" type="submit" disabled={saving}>
          {saving ? 'Saving...' : pet ? 'Save changes' : 'Add pet'}
        </button>
      </div>
    </form>
  );
}
