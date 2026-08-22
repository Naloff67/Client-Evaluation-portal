/**
 * Public surface of the `auth` domain's data-access layer.
 *
 * Other layers/domains import from `@auth/data-access` only — never from the
 * individual files behind this barrel.
 */
export * from './auth.model';
export * from './auth.service';
