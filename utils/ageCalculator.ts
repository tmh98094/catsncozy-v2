// Calculate age from date of birth and return formatted string
export const calculateAge = (dateOfBirth?: string, fallbackAge?: string): string => {
  if (!dateOfBirth) {
    return fallbackAge || 'Age TBA';
  }

  const dob = new Date(dateOfBirth);
  if (isNaN(dob.getTime())) {
    return fallbackAge || 'Age TBA';
  }

  const today = new Date();

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();

  if (months < 0) {
    years--;
    months += 12;
  }

  if (today.getDate() < dob.getDate()) {
    months--;
    if (months < 0) {
      years--;
      months += 12;
    }
  }

  if (years < 0) {
    return fallbackAge || 'Kitten';
  }

  if (years >= 1) {
    return years === 1 ? '1 Year' : `${years} Years`;
  } else {
    return months <= 1 ? '1 Month' : `${months} Months`;
  }
};
