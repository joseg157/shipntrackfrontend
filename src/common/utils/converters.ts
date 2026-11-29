export const toInt = (value: unknown): number => {
  if (typeof value !== 'string') return NaN;

  const INT_REGEX = /^-?\d+$/;
  const trimmedValue = value.trim();

  return INT_REGEX.test(trimmedValue) ? Number(trimmedValue) : NaN;
};

const convertDateToCurrentTimeZone = (date: Date): string =>
  date.toLocaleString('en-US', {
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    timeZoneName: 'short',
  });

export const formatDateTimeOffset = (value: unknown): string => {
  if (value instanceof Date) {
    return convertDateToCurrentTimeZone(value);
  }

  if (typeof value === 'string' && !isNaN(new Date(value).getTime())) {
    const date = new Date(value);
    return convertDateToCurrentTimeZone(date);
  }

  return ''; // Do nothing
};
