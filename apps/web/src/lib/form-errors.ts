// SPDX-License-Identifier: AGPL-3.0-only
/**
 * Field errors appear when a form is submitted and then follow what the user types: `live` is the form validated
 * now, `shown` the fields the last submit flagged. A fixed field loses its error right away, emptying it again
 * brings the error back, and fields the submit did not flag stay quiet until the next submit.
 */
export function shownErrors<K extends string>(
  live: Partial<Record<K, string>>,
  shown: ReadonlySet<K>,
): Partial<Record<K, string>> {
  const errors: Partial<Record<K, string>> = {};
  for (const key of shown) {
    const message = live[key];
    if (message !== undefined) errors[key] = message;
  }
  return errors;
}

/** The fields to flag after a submit: every field with an error. */
export function flagged<K extends string>(errors: Partial<Record<K, string>>): ReadonlySet<K> {
  return new Set(Object.keys(errors) as K[]);
}
