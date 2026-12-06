import type { QuotaScopeDto } from '@bosco/domain';

/** Portées du quota : les sessions que les seuils retiennent. */
export const SCOPES: { label: string; value: QuotaScopeDto }[] = [
  { value: 'sandbox', label: 'Sessions en bac à sable' },
  { value: 'all', label: 'Sessions en bac à sable et pilotées sur le poste' },
];
