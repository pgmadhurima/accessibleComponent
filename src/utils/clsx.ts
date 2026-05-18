type ClassValue = string | undefined | null | false | ClassValue[];

/**
 * Tiny utility for conditionally joining class names.
 */
export function clsx(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  for (const input of inputs) {
    if (!input) continue;

    if (typeof input === 'string') {
      classes.push(input);
    } else if (Array.isArray(input)) {
      const nested = clsx(...input);
      if (nested) classes.push(nested);
    }
  }

  return classes.join(' ');
}
