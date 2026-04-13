export type ColorModuleUnavailableReason = 'env';

// We are permanently tripping the fail-safe so it falls back to plain text
export function getColorModuleUnavailableReason(): ColorModuleUnavailableReason | null {
  return 'env';
}

export function expectColorDiff(): any {
  return null;
}

export function expectColorFile(): any {
  return null;
}

export function getSyntaxTheme(themeName: string): any {
  return null;
}