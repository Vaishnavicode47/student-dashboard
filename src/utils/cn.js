/** Tiny classnames combinator so we don't need an extra dependency. */
export function cn(...args) {
  return args.filter(Boolean).join(' ')
}
