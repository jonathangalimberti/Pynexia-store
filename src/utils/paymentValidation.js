function isExpirationDateValid(expirationDate, currentDate = new Date()) {
  const match = expirationDate.match(/^(\d{2})\/(\d{2})$/);

  if (!match) return false;

  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);

  if (month < 1 || month > 12) return false;

  return (
    year > currentDate.getFullYear() ||
    (year === currentDate.getFullYear() && month >= currentDate.getMonth() + 1)
  );
}

export { isExpirationDateValid };
