// Philippine phone number validation utilities
// These are safe to import in client components

export function validatePhilippinePhone(phone: string | null | undefined): boolean {
  // Handle null, undefined, or empty strings
  if (!phone || typeof phone !== 'string') {
    return false
  }
  
  // Remove spaces, dashes, and plus signs
  const cleaned = phone.replace(/[\s\-+]/g, '')
  
  // Check if it starts with 63 (country code) or 0 (local format)
  if (cleaned.startsWith('63') && cleaned.length === 12) {
    return true
  }
  if (cleaned.startsWith('0') && cleaned.length === 11) {
    return true
  }
  
  return false
}

export function normalizePhilippinePhone(phone: string | null | undefined): string {
  // Handle null, undefined, or empty strings
  if (!phone || typeof phone !== 'string') {
    throw new Error('Phone number is required and must be a string')
  }
  
  const cleaned = phone.replace(/[\s\-+]/g, '')
  
  if (cleaned.startsWith('0')) {
    return '+63' + cleaned.substring(1)
  }
  if (cleaned.startsWith('63')) {
    return '+' + cleaned
  }
  
  return '+63' + cleaned
}
