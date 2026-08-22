/**
 * App-wide data-access singletons — HTTP client wrappers, interceptors,
 * anything a domain would otherwise duplicate.
 *
 * `core` holds what is genuinely global. Domain-specific services belong in
 * that domain's own `data-access` layer, not here.
 */
export * from './api.service';
