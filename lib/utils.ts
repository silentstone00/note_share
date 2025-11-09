/**
 * Validates if a link slug is valid (alphanumeric, hyphens, underscores only)
 */
export function validateLink(link: string): boolean {
  if (!link || link.length < 3 || link.length > 50) {
    return false;
  }
  return /^[a-zA-Z0-9_-]+$/.test(link);
}

/**
 * Generates alternative link suggestions if the desired link is taken
 */
export function generateLinkSuggestions(baseLink: string): string[] {
  const suggestions: string[] = [];
  
  // Add numbered variations
  for (let i = 1; i <= 5; i++) {
    suggestions.push(`${baseLink}-${i}`);
  }
  
  // Add random suffix variations
  const randomChars = Math.random().toString(36).substring(2, 6);
  suggestions.push(`${baseLink}-${randomChars}`);
  
  return suggestions;
}

/**
 * Generates a random link if user doesn't specify one
 */
export function generateRandomLink(): string {
  return Math.random().toString(36).substring(2, 15);
}

/**
 * Sanitizes HTML content to prevent XSS attacks
 */
export function sanitizeHtml(html: string): string {
  // Basic sanitization - in production, consider using a library like DOMPurify
  const div = document.createElement('div');
  div.textContent = html;
  return div.innerHTML;
}

/**
 * Debounce function for auto-save
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };
    
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}

