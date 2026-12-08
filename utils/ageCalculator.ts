function parseLocalDate(dateStr?: string): Date | null {
  if (!dateStr) return null;
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr.trim());
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]) - 1;
    const day = Number(isoMatch[3]);
    const parsed = new Date(year, month, day);
    return isNaN(parsed.getTime()) ? null : parsed;
  }
  const fallback = new Date(dateStr);
  return isNaN(fallback.getTime()) ? null : fallback;
}

export const getAgeParts = (dateOfBirth?: string): { years: number; months: number } | null => {
  const dob = parseLocalDate(dateOfBirth);
  if (!dob) return null;

  const today = new Date();
  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();

  if (today.getDate() < dob.getDate()) {
    months--;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  if (years < 0) {
    return null;
  }

  return { years, months };
};

export const estimateDobFromAge = (years: number, months: number): string => {
  const safeYears = Math.max(0, Math.floor(Number(years) || 0));
  const safeMonths = Math.min(11, Math.max(0, Math.floor(Number(months) || 0)));

  const today = new Date();
  const targetMonthIndex = today.getFullYear() * 12 + today.getMonth() - (safeYears * 12 + safeMonths);
  const targetYear = Math.floor(targetMonthIndex / 12);
  const targetMonth = ((targetMonthIndex % 12) + 12) % 12;

  // Clamp day so months like Feb 29/30/31 never roll over into the next month
  const maxDayInMonth = new Date(targetYear, targetMonth + 1, 0).getDate();
  const safeDay = Math.min(today.getDate(), maxDayInMonth);

  const yyyy = String(targetYear).padStart(4, '0');
  const mm = String(targetMonth + 1).padStart(2, '0');
  const dd = String(safeDay).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

export const formatAgeParts = (years: number, months: number): string => {
  const safeYears = Math.max(0, Math.floor(years));
  const safeMonths = Math.max(0, Math.floor(months));

  if (safeYears === 0 && safeMonths === 0) {
    return '< 1 Month';
  }
  if (safeYears === 0) {
    return safeMonths === 1 ? '1 Month' : `${safeMonths} Months`;
  }
  if (safeMonths === 0) {
    return safeYears === 1 ? '1 Year' : `${safeYears} Years`;
  }

  const yLabel = safeYears === 1 ? 'Yr' : 'Yrs';
  const mLabel = safeMonths === 1 ? 'Mo' : 'Mos';
  return `${safeYears} ${yLabel} ${safeMonths} ${mLabel}`;
};

// Calculate age from date of birth and return formatted string
export const calculateAge = (dateOfBirth?: string, fallbackAge?: string): string => {
  const parts = getAgeParts(dateOfBirth);
  if (!parts) {
    return fallbackAge || 'Age TBA';
  }
  return formatAgeParts(parts.years, parts.months);
};
