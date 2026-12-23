import models from './india-models/redmi-note14.json';

// The shop confirmed these models on this date. The India SKU catalogue describes
// manufacturer options and does not represent the shop's per-colour inventory.
export const redmiStock = {
  checkedOn: '2026-12-23',
  models,
};

export const redmiStockDate = new Intl.DateTimeFormat('hi-IN', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata',
}).format(new Date(redmiStock.checkedOn + 'T12:00:00+05:30'));
