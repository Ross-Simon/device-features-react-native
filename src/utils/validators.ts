export const isValidImageUri = (uri: string | null | undefined): boolean => {
  return typeof uri === 'string' && uri.trim().length > 0;
};

export const isValidAddress = (address: string | null | undefined): boolean => {
  return typeof address === 'string' && address.trim().length > 0;
};

export const isValidTravelEntry = (entry: {
  imageUri?: string | null;
  address?: string | null;
}): boolean => {
  return isValidImageUri(entry.imageUri) && isValidAddress(entry.address);
};
