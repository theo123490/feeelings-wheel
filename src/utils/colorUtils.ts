/**
 * Utility function to darken a hexadecimal color
 * @param hex - The hexadecimal color value (with or without #)
 * @param factor - The darkening factor (0-1, where 0.2 = 20% darker)
 * @returns The darkened color in hexadecimal format
 */
export function darkenColor(hex: string, factor: number = 0.2): string {
  // Remove # if present
  hex = hex.replace('#', '');
  
  // Convert 3-digit hex to 6-digit
  if (hex.length === 3) {
    hex = hex.split('').map(char => char + char).join('');
  }
  
  // Validate hex format
  if (!/^[0-9A-Fa-f]{6}$/.test(hex)) {
    throw new Error('Invalid hex color format');
  }
  
  // Parse RGB values
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  // Darken each component
  const darkenedR = Math.round(r * (1 - factor));
  const darkenedG = Math.round(g * (1 - factor));
  const darkenedB = Math.round(b * (1 - factor));
  
  // Convert back to hex
  const toHex = (value: number): string => {
    const hex = value.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  
  return `#${toHex(darkenedR)}${toHex(darkenedG)}${toHex(darkenedB)}`;
}

/**
 * Utility function to lighten a hexadecimal color
 * @param hex - The hexadecimal color value (with or without #)
 * @param factor - The lightening factor (0-1, where 0.2 = 20% lighter)
 * @returns The lightened color in hexadecimal format
 */
export function lightenColor(hex: string, factor: number = 0.2): string {
  // Remove # if present
  hex = hex.replace('#', '');
  
  // Convert 3-digit hex to 6-digit
  if (hex.length === 3) {
    hex = hex.split('').map(char => char + char).join('');
  }
  
  // Validate hex format
  if (!/^[0-9A-Fa-f]{6}$/.test(hex)) {
    throw new Error('Invalid hex color format');
  }
  
  // Parse RGB values
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  // Lighten each component
  const lightenedR = Math.round(r + (255 - r) * factor);
  const lightenedG = Math.round(g + (255 - g) * factor);
  const lightenedB = Math.round(b + (255 - b) * factor);
  
  // Convert back to hex
  const toHex = (value: number): string => {
    const hex = value.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  
  return `#${toHex(lightenedR)}${toHex(lightenedG)}${toHex(lightenedB)}`;
}