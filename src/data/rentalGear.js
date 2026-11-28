// Rental gear page data. Edit prices / add rows here — the page updates itself.
// `rent` is a plain number (₹ per day); the page adds the ₹ sign.

export const rentalGear = [
  { equipment: "Backpack", spec: "50–60 L", rent: 80 },
  { equipment: "Daypack", spec: "20–30 L", rent: 50 },
  { equipment: "Trekking Pole", spec: "Single", rent: 50 },
  { equipment: "Trekking Poles", spec: "Pair", rent: 70 },
  { equipment: "Sleeping Bag", spec: "-5°C", rent: 180 },
  { equipment: "Sleeping Bag", spec: "-10°C", rent: 250 },
  { equipment: "Sleeping Mat", spec: "Foam", rent: 50 },
  { equipment: "Trekking Shoes", spec: "Pair", rent: 100 },
  { equipment: "Gaiters", spec: "Pair", rent: 50 },
  { equipment: "Headlamp", spec: "—", rent: 50 },
  { equipment: "Rain Poncho", spec: "—", rent: 50 },
  { equipment: "Rain Jacket", spec: "—", rent: 100 },
  { equipment: "Down Jacket", spec: "—", rent: 100 },
  { equipment: "Gloves", spec: "Insulated, Pair", rent: 70 },
  { equipment: "Microspikes", spec: "Pair", rent: 100 },
  { equipment: "Thermos Flask", spec: "1 Litre", rent: 60 },
  { equipment: "Tent", spec: "2-Person", rent: 200 },
  { equipment: "Tent", spec: "3-Person", rent: 300 },
];

export const securityDeposits = [
  { category: "Small accessories", deposit: "₹200–500" },
  { category: "Clothing", deposit: "₹500–700" },
  { category: "Backpack / Sleeping Bag", deposit: "₹1,000–2,000" },
  { category: "Trekking Shoes", deposit: "₹2,000" },
  { category: "Tent", deposit: "₹3,000–4,000" },
];

export const rentalTerms = [
  "Rental charges are calculated per day.",
  "Security deposit is refundable after equipment inspection.",
  "Any damage or loss will be charged separately.",
  "Equipment must be returned in proper condition.",
];

// "Things to bring" checklist. You didn't send this list, so it's left empty
// and the section stays hidden. Add rows like { item: "Warm layers", note: "..." }
// and it appears automatically.
export const packingList = [];