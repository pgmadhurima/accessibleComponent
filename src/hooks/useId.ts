import { useId as useReactId } from 'react';

/**
 * Generates a stable unique ID for accessibility attributes.
 * Wraps React's useId with an optional prefix for readability.
 */
export function useId(prefix?: string): string {
  const id = useReactId();
  return prefix ? `${prefix}-${id}` : id;
}
