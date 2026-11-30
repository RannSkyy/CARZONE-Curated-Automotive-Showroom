import { FaqItem, Testimonial } from '../types';

export interface AboutPillar {
  index: string;
  title: string;
  metric: string;
  description: string;
}

export const SHOWROOM_METRICS = [
  { value: '180-Point', label: 'Diagnostic & Paint Depth Inspection' },
  { value: '48 Hours', label: 'Doorstep Enclosed Delivery Window' },
  { value: '14 Days', label: 'Exchange & Return Guarantee' },
  { value: '4.9 / 5.0', label: 'Verified Buyer Satisfaction Score' },
] as const;

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    index: '01.',
    title: 'Telemetry-Verified Provenance',
    metric: '100% Full Service History',
    description:
      'Every vehicle undergoes ultrasonic paint-thickness mapping, battery State-of-Health certification, and mechanical chassis telemetry before entering stock.',
  },
  {
    index: '02.',
    title: 'Direct Transparent Pricing',
    metric: 'Zero Hidden Showroom Fees',
    description:
      'Displayed prices include pre-delivery preparation, 12-month comprehensive powertrain warranty, and instant digital registration paperwork.',
  },
  {
    index: '03.',
    title: 'Concierge Test Drives',
    metric: 'Studio or Home Appointments',
    description:
      'Reserve any in-stock car online for a private 45-minute route from our flagship showroom or have a specialist bring it directly to your driveway.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Henrik Lindqvist',
    role: 'Principal Architect',
    city: 'Zurich',
    vehicle: 'BMW X5 M Competition',
    rating: 5,
    before: 'Spent three weeks chasing conflicting dealer spec sheets.',
    outcome: 'Locked financing and took delivery in 36 hours.',
    quote:
      'CARZONE listed exact torque curves, paint readings, and transparent pricing upfront. My BMW X5 M Competition arrived spotless on an enclosed carrier two days later.',
  },
  {
    id: 'test-2',
    name: 'Clara Vermeulen',
    role: 'Product Director',
    city: 'Amsterdam',
    vehicle: 'BMW M235i xDrive Gran Coupé',
    rating: 5,
    before: 'Unsure whether to switch from diesel to an all-wheel Gran Coupé.',
    outcome: 'Booked back-to-back test drives and traded in seamlessly.',
    quote:
      'Comparing the X2 and M235i Gran Coupé side by side in the saved garage made the decision effortless. The trade-in valuation matched the online quote to the euro.',
  },
  {
    id: 'test-3',
    name: 'Mateo Alvarez',
    role: 'Aerospace Engineer',
    city: 'Munich',
    vehicle: 'Mercedes-AMG GT 43 4-Door',
    rating: 5,
    before: 'Needed documented cold-start and suspension telemetry.',
    outcome: 'Received full 180-point inspection dossier before visiting.',
    quote:
      'No sales pressure, no hidden admin add-ons—just crisp technical data and a spotless grand tourer ready for my test route at 9:00 AM sharp.',
  },
  {
    id: 'test-4',
    name: 'Nadia Kusuma',
    role: 'Creative Producer',
    city: 'Singapore',
    vehicle: 'Hyundai IONIQ 5 AWD',
    rating: 5,
    before: 'Hesitant about pre-owned EV battery degradation.',
    outcome: 'Verified 98.4% SOH certificate and home wallbox setup.',
    quote:
      'Their battery health report gave me complete confidence. The price histogram filter helped me spot the exact trim within my monthly budget.',
  },
  {
    id: 'test-5',
    name: 'Daniel Vance',
    role: 'Venture Partner',
    city: 'London',
    vehicle: 'Range Rover Velar D300',
    rating: 5,
    before: 'Previously waited months on traditional showroom allocations.',
    outcome: 'Drove off in an in-stock British Racing Green Velar same week.',
    quote:
      'Every car shown as In Stock is genuinely parked in their studio bay. The concierge team handled insurance, plates, and handover in under 40 minutes.',
  },
  {
    id: 'test-6',
    name: 'Sora Takahashi',
    role: 'Industrial Designer',
    city: 'Tokyo',
    vehicle: 'BMW M2 Competition',
    rating: 5,
    before: 'Looking for a Hockenheim Grey M2 with verified track-free history.',
    outcome: 'Secured certified low-mileage unit with 24-month coverage.',
    quote:
      'The online specification breakdown and instant monthly payment simulator matched the final contract down to the decimal. Truly refreshing experience.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Are all vehicles displayed in "In Stock" immediately available?',
    answer:
      'Yes. Every vehicle visible in our showroom catalog has passed our 180-point technical inspection and is physically staged in our climate-controlled studio, ready for same-day test drives or 48-hour enclosed delivery.',
  },
  {
    id: 'faq-2',
    question: 'How does the 14-day exchange and warranty coverage work?',
    answer:
      'Every CARZONE purchase includes a 12-month comprehensive powertrain and electronics warranty plus a 14-day / 500 km money-back or exchange guarantee if the vehicle does not fit your daily driving needs.',
  },
  {
    id: 'faq-3',
    question: 'Can I book a test drive or reserve a vehicle online?',
    answer:
      'Click any vehicle card or its arrow button to open full telemetry specs, calculate monthly financing, save it to your Garage shortlist, or pre-fill the test drive booking form below with your preferred appointment date.',
  },
  {
    id: 'faq-4',
    question: 'Do you accept trade-ins and provide financing quotes?',
    answer:
      'Yes. We offer instant trade-in appraisals that apply directly toward your down payment, alongside flexible 24-to-72 month financing plans starting from 4.9% APR for qualified buyers.',
  },
  {
    id: 'faq-5',
    question: 'What inspection reports come with Hybrid, Electric, and Hydrogen models?',
    answer:
      'Electrified vehicles include a certified Battery State-of-Health (SOH) diagnostic readout, high-voltage inverter check, and verified DC fast-charging curve test alongside standard chassis and paint-depth documentation.',
  },
];
