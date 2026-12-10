import { type ShelfLabelProps } from '@scalewing/react';

/*
 * A bird-food counter's shelf labels, every figure made up. The barcodes
 * are GS1's example numbers with their check digits, owned by no product.
 */

export const seedMix: ShelfLabelProps = {
  name: 'Meadow Wild Bird Seed Mix',
  detail: '32 oz',
  price: { currency: '$', amount: '6.49' },
  unitPrice: { value: '20.3¢', unit: 'per oz' },
  barcode: '012345678905',
  department: 'Bird food',
  date: 'Dec 8',
};

export const seedMixBox: ShelfLabelProps = {
  box: 'Box of 12',
  name: 'Meadow Wild Bird Seed Mix, box',
  detail: '32 oz',
  price: { currency: '$', amount: '71.99' },
  lines: ['Each 6.49'],
  unitPrice: { value: '18.7¢', unit: 'per oz' },
  barcode: '10012345678919',
  department: 'Bird food',
  date: 'Dec 8',
};

/** A box with its own 12-digit code, a name on two lines, its size, department and day. */
export const seedMixCaseUpc: ShelfLabelProps = {
  box: 'Box of 6',
  name: 'Meadow Wild Bird Seed Mix Value Pack, box',
  detail: '80 oz',
  price: { currency: '$', amount: '84.99' },
  lines: ['Each 14.99'],
  unitPrice: { value: '17.7¢', unit: 'per oz' },
  barcode: '012345678929',
  department: 'Bird food',
  date: 'Dec 8',
};

export const suetBox: ShelfLabelProps = {
  box: 'Box of 10',
  name: 'Hedgerow Suet Cakes, box',
  detail: '11 oz',
  price: { currency: '$', amount: '17.49' },
  lines: ['Each 1.89'],
  unitPrice: { value: '15.9¢', unit: 'per oz' },
  department: 'Bird food',
  date: 'Dec 8',
};

export const sunflowerSale: ShelfLabelProps = {
  flag: 'SALE',
  name: 'Golden Sunflower Hearts',
  detail: '5 lb',
  price: { currency: '$', amount: '12.99' },
  lines: ['Reg. 15.49 · Save 2.50', 'Ends Wed, Dec 16 · Limit 4'],
  unitPrice: { value: '16.2¢', unit: 'per oz' },
  barcode: '012345678912',
  department: 'Bird food',
  date: 'Dec 9',
};

export const nyjerDeal: ShelfLabelProps = {
  name: 'Finch Nyjer Seed',
  detail: '3 lb',
  deal: '2 for $15.00',
  lines: ['Reg. 8.29 each · Limit 4'],
  unitPrice: { value: '15.6¢', unit: 'per oz' },
  barcode: '5901234123006',
  department: 'Bird food',
  date: 'From Mon, Dec 14',
};

export const mealworms: ShelfLabelProps = {
  name: 'Dried Mealworms',
  price: { currency: '$', amount: '9.80', per: '/lb' },
  plu: 'PLU 4821',
  department: 'Live food',
  date: 'Dec 8',
};

export const sunflowerSaleSpanish: ShelfLabelProps = {
  ...sunflowerSale,
  flag: 'OFERTA',
  name: 'Corazones de Girasol Golden',
  lines: ['Antes 15.49 · Ahorras 2.50', 'Termina mié, 16 dic · Límite 4'],
  unitPrice: { value: '16.2¢', unit: 'por oz' },
  department: 'Comida de aves',
  date: '9 dic',
};

export const sunflowerSign: ShelfLabelProps = {
  ...sunflowerSale,
  department: 'Bird food · Weekly flyer Dec 10',
  date: 'Printed Dec 9',
};
