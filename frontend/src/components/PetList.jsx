import PetCard from './PetCard.jsx';

export default function PetList({ pets, onEdit, onDelete, onAdopt }) {
  if (pets.length === 0) {
    return (
      <div className="empty-state">
        <span>🐾</span>
        <h3>No pets found</h3>
        <p>Try another filter or add a new pet.</p>
      </div>
    );
  }

  return (
    <div className="pet-grid">
      {pets.map((pet) => (
        <PetCard
          key={pet.id}
          pet={pet}
          onEdit={onEdit}
          onDelete={onDelete}
          onAdopt={onAdopt}
        />
      ))}
    </div>
  );
}
