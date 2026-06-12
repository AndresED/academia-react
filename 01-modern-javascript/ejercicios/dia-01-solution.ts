// Ejercicio Día 1 — referencia (intentar sin mirar)
interface InvoiceLine {
  sku: string;
  qty: number;
  price: number;
}

interface Invoice {
  lines: InvoiceLine[];
}

export function calculateTotal(invoice: Invoice): number {
  return invoice.lines.reduce((sum, l) => sum + l.qty * l.price, 0);
}

export function getUniqueSkus(invoice: Invoice): string[] {
  return [...new Set(invoice.lines.map(l => l.sku))];
}

export function applyDiscount(invoice: Invoice, percent: number): Invoice {
  const factor = 1 - percent / 100;
  return {
    lines: invoice.lines.map(l => ({ ...l, price: l.price * factor })),
  };
}

// Tests manuales
const sample: Invoice = {
  lines: [
    { sku: 'A', qty: 2, price: 10 },
    { sku: 'B', qty: 1, price: 5 },
    { sku: 'A', qty: 1, price: 10 },
  ],
};

console.assert(calculateTotal(sample) === 35);
console.assert(getUniqueSkus(sample).length === 2);
console.assert(calculateTotal(applyDiscount(sample, 10)) === 31.5);
