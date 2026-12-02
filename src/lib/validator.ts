export function isNumberArray(value: unknown): value is number[] {
  const isArray = Array.isArray(value);
  if (isArray) {
    const isValid = value.every((x) => Number.isInteger(x) && x > 0);
    return isValid;
  }
  // when isArray is not valid, return false
  return false;
}
