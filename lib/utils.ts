import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE_COUPONS = [
  {
    id: 1,
    name: 'LONGSTAY',
    discount: '₹1,500',
    description:
      '15% off when you book for 5 days or more and 20% off when you book for 30 days or more.',
    bgColor: 'bg-[#C86F47]',
    textColor: 'text-white',
    layout: 'vertical',
  },
  {
    id: 2,
    name: 'EARLYBIRD',
    discount: '₹3,000',
    description:
      '15% off when you book for 5 days or more and 20% off when you book for 30 days or more.',
    bgColor: 'bg-[#C86F47]',
    textColor: 'text-white',
    layout: 'vertical',
  },
  {
    id: 3,
    name: 'RUSHDEAL',
    discount: 'Flat 10%',
    description:
      '15% off when you book for 5 days or more and 20% off when you book for 30 days or more.',
    bgColor: 'bg-[#C86F47]',
    textColor: 'text-white',
    layout: 'horizontal',
  },
];

export const GIFT_CARDS = [
  {
    id: 1,
    brand: 'MYNTRA',
    amount: '₹1,500',
    description: 'Get this gift voucher on booking above ₹5000',
    bgColor: 'bg-[#C2287C]',
    textColor: 'text-white',
    logo: '/m.png',
  },
  {
    id: 2,
    brand: 'HAMMER',
    amount: '₹1000',
    description: 'Get this gift voucher on booking above ₹1000',
    bgColor: 'bg-black',
    textColor: 'text-white',
    logo: '/hdfc.png',
  },
];

export const PAYMENT_OFFERS = [
  {
    id: 1,
    bank: 'HDFC BANK',
    discount: '10% OFF',
    description: 'Get 10% off on booking above ₹1500',
    bgColor: 'bg-[#004C8F]',
    textColor: 'text-white',
  },
];
