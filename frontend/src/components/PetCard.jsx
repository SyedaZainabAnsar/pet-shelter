const animalEmoji = {
  Cat: '🐱',
  Dog: '🐶',
  Rabbit: '🐰',
  Bird: '🐦'
};

export default function PetCard({ pet, onEdit, onDelete, onAdopt }) {
  return (
    <article className="pet-card">
      <div className={`pet-illustration ${pet.species.toLowerCase()}`}>
        <span>{animalEmoji[pet.species] || '🐾'}</span>
      </div>
      <div className="pet-card-content">
        <div className="pet-title-row">
          <div>
            <h3>{pet.name}</h3>
            <p className="pet-meta">{pet.species}{pet.age !== null && pet.age !== undefined ? ` · ${pet.age} ${pet.age === 1 ? 'year' : 'years'} old` : ''}</p>
          </div>
          <span className={`status-pill ${pet.status === 'Adopted' ? 'adopted' : 'available'}`}>
            {pet.status}
          </span>
        </div>
        {pet.notes && <p className="pet-notes">{pet.notes}</p>}
        <p className="pet-date">
          {pet.arrivalDate ? `Arrived ${pet.arrivalDate}` : 'Arrival date not provided'}
        </p>
        <div className="pet-actions">
          <button className="button button-light button-small" onClick={() => onEdit(pet)}>Edit</button>
          {pet.status === 'Available' && (
            <button className="button button-primary button-small" onClick={() => onAdopt(pet)}>Adopt</button>
          )}
          <button className="button button-danger button-small" onClick={() => onDelete(pet)}>Delete</button>
        </div>
      </div>
    </article>
  );
}
