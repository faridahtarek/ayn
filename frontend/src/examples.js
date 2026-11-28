// Ayn: example farms, shown on the company's pages while they have no real data yet,
// so a new company can see how Ayn works. Always labelled "Example".
// They live only here: never saved in MongoDB, never counted in any total.
// The photos are free stock photos (credits in public/images/company/CREDITS.md):
// the people in them are not Ayn farmers, so the examples use invented names

// Farms waiting for a company (Fund a farm, and Waiting for a kit on the home page)
export const exampleOpenFarms = [
  { _id: "example-open-1", farmerName: "Ahmed Kamel", village: "Tamiya", governorate: "Faiyum", feddans: 1.6, crop: "Wheat", kitCost: 26500, photoUrl: "/images/company/rice-seedlings.jpg", status: "open" },
  { _id: "example-open-2", farmerName: "Fatma Hassan", village: "Edfu", governorate: "Aswan", feddans: 0.9, crop: "Vegetables", kitCost: 15500, photoUrl: "/images/company/nile-feluccas.jpg", status: "open" },
  { _id: "example-open-3", farmerName: "Mostafa Zaki", village: "Shebin", governorate: "Menoufia", feddans: 2.2, crop: "Maize", kitCost: 34000, photoUrl: "/images/company/palms-mist.jpg", status: "open" },
];

// The farms each example funding paid for. photoUrl: the farm before its kit
const farms = {
  done: { _id: "example-farm-1", farmerName: "Mahmoud Abdelrahman", village: "Mallawi", governorate: "Minya", feddans: 3.4, crop: "Wheat", installer: "Upper Egypt Drip", kitCost: 47500, photoUrl: "/images/company/ploughed-field.jpg", status: "confirmed" },
  sent: { _id: "example-farm-2", farmerName: "Ibrahim Saad", village: "Biyala", governorate: "Kafr El-Sheikh", feddans: 1.8, crop: "Rice", installer: "Delta Drip Systems", kitCost: 29000, photoUrl: "/images/company/mudbrick-field.jpg", status: "installed" },
  sent2: { _id: "example-farm-3", farmerName: "Saber Ali", village: "Desouk", governorate: "Kafr El-Sheikh", feddans: 2.5, crop: "Cotton", installer: "Delta Drip Systems", kitCost: 38500, photoUrl: "/images/company/field-by-water.jpg", status: "installed" },
  waiting: { _id: "example-farm-4", farmerName: "Hoda Mahmoud", village: "Abu Hummus", governorate: "Beheira", feddans: 0.8, crop: "Vegetables", installer: "Nile Irrigation Co.", kitCost: 14000, photoUrl: "/images/company/palms-field.jpg", status: "funded" },
};

// Example fundings, shaped like the real ones (each with its whole farm inside)
export const exampleFundings = [
  { _id: "example-funding-1", kitCost: 47500, reward: 2500, rewardStatus: "released", farm: farms.done },
  { _id: "example-funding-2", kitCost: 29000, reward: 1500, rewardStatus: "held", farm: farms.sent },
  { _id: "example-funding-3", kitCost: 38500, reward: 2000, rewardStatus: "held", farm: farms.sent2 },
  { _id: "example-funding-4", kitCost: 14000, reward: 900, rewardStatus: "held", farm: farms.waiting },
];

// Example proofs, shaped like the real ones (farm: the farm's _id)
export const exampleReviews = [
  { _id: "example-proof-1", farm: "example-farm-2", photoUrl: "/images/company/proof-farmer-harvest.jpg", installedOn: "2026-11-20T00:00:00.000Z", note: "Drip lines on all 12 beds", status: "pending" },
  { _id: "example-proof-2", farm: "example-farm-3", photoUrl: "/images/company/proof-farmer-palms.jpg", installedOn: "2026-11-22T00:00:00.000Z", note: "Kit in, farmer trained on the valves", status: "pending" },
  { _id: "example-proof-3", farm: "example-farm-1", photoUrl: "/images/company/proof-farmer-field.jpg", installedOn: "2026-11-12T00:00:00.000Z", note: "Main line laid along the canal", status: "confirmed", reviewNote: "Clear photo of the lines, confirmed." },
];

// Is this an example's _id? (they all start with "example-")
export function isExample(id) {
  return String(id).startsWith("example-");
}
