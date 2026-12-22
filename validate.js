// Checks data before saving. Return an error message, or null if all is fine.
// isPatch = true means only some fields may be sent.

const SPECIES = ['Cat', 'Dog', 'Rabbit', 'Bird'];
const STATUSES = ['Available', 'Adopted'];

function validatePet(body, isPatch = false) {

  // Name validation
  if (!isPatch || body.name !== undefined) {
    if (typeof body.name !== 'string' || body.name.trim() === '') {
      return 'Name is required';
    }
  }

  // TODO 1: Species validation
  if (!isPatch || body.species !== undefined) {
    if (!SPECIES.includes(body.species)) {
      return 'Species must be Cat, Dog, Rabbit or Bird';
    }
  }

  // TODO 2: Age validation
  if (body.age !== undefined) {
    if (!Number.isInteger(body.age) || body.age < 0 || body.age > 30) {
      return 'Age must be a whole number from 0 to 30';
    }
  }

  // TODO 3: Arrival date validation
  if (body.arrivalDate !== undefined) {
    const date = body.arrivalDate;

    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return 'Arrival date must be YYYY-MM-DD';
    }

    const parsedDate = new Date(date + 'T00:00:00Z');

    if (isNaN(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== date) {
      return 'Invalid arrival date';
    }

    const today = new Date();
    const todayString =
      today.getFullYear() + '-' +
      String(today.getMonth() + 1).padStart(2, '0') + '-' +
      String(today.getDate()).padStart(2, '0');

    if (date > todayString) {
      return 'Arrival date cannot be in the future';
    }
  }

  // TODO 4: Status validation
  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) {
      return 'Status must be Available or Adopted';
    }
  }

  return null;
}

module.exports = validatePet;