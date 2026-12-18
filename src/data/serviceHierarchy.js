/**
 * Canonical Service Line -> Sub-Services hierarchy matching the Services navigation menu.
 * Used by the Next.js server-rendered page schemas.
 */
export const SERVICE_LINES = [
  {
    path: "/services/air-conditioning-repair/",
    name: "Air Conditioning",
    serviceType: "Air conditioner repair and maintenance",
    subServices: [
      { path: "/services/air-conditioning-repair/ac-service/", name: "AC Service" },
      {
        path: "/services/air-conditioning-repair/ac-annual-maintenance-contract/",
        name: "AMC (Maintenance Contract)",
      },
    ],
  },
  {
    path: "/services/coffee-machine/",
    name: "Coffee Machine",
    serviceType: "Coffee machine repair and service",
    subServices: [
      { path: "/services/coffee-machine/coffee-machine-service-center/", name: "Coffee Machine Services" },
      {
        path: "/services/coffee-machine/coffee-machine-repairs/",
        name: "Commercial Coffee Machine Repair",
      },
    ],
  },
  {
    path: "/services/home-appliances-repair/",
    name: "Home Appliances",
    serviceType: "Home appliance repair and maintenance",
    subServices: [
      { path: "/services/home-appliances-repair/hob-repair-service/", name: "Hob Repair" },
      { path: "/services/home-appliances-repair/oven-repair-service/", name: "Oven Repair" },
      { path: "/services/home-appliances-repair/gas-cooker-repair-service/", name: "Gas Range Repair" },
      { path: "/services/home-appliances-repair/dishwasher-repair-service/", name: "Dishwasher Repair" },
      { path: "/services/home-appliances-repair/refrigerator-repair-service/", name: "Refrigerator Repair" },
      {
        path: "/services/home-appliances-repair/barbeque-repair-in-dubai-barbeque-maintenance-in-dubai-bbq-service-in-dubai/",
        name: "BBQ Repair Service",
      },
      { path: "/services/home-appliances-repair/cigar-humidor-repair/", name: "Cigar Humidor Repair" },
      { path: "/services/home-appliances-repair/robot-vacuum-cleaner-repair/", name: "Vacuum Cleaner Repair" },
      {
        path: "/services/home-appliances-repair/small-home-appliances-service-center-in-dubai/",
        name: "Small Appliances Repair",
      },
      {
        path: "/services/home-appliances-repair/air-purifier-and-humidifier/",
        name: "Air Purifier & Humidifier Repair",
      },
      {
        path: "/services/home-appliances-repair/washing-machine-repair-service-dubai/",
        name: "Washing Machine Repair",
      },
      {
        path: "/services/home-appliances-repair/built-in-appliances-repair-service/",
        name: "Integrated Appliance Repair",
      },
      {
        path: "/services/home-appliances-repair/appliances-repair-service/",
        name: "Free Standing Appliance Repair",
      },
      {
        path: "/services/home-appliances-repair/appliances-amc-service/",
        name: "Appliances Maintenance Contract",
      },
    ],
  },
  {
    path: "/services/pcb-repair-services/",
    name: "PCB Repair Services",
    serviceType: "Electronic PCB repair",
    subServices: [],
  },
  {
    path: "/services/refrigeration-equipment/",
    name: "Refrigeration Equipment",
    serviceType: "Commercial refrigeration maintenance",
    subServices: [
      { path: "/services/refrigeration-equipment/ice-maker-repair/", name: "Ice Maker Repair" },
      {
        path: "/services/refrigeration-equipment/commercial-refrigeration-maintenance-contract-services/",
        name: "Refrigeration AMC Services",
      },
      {
        path: "/services/refrigeration-equipment/commercial-refrigeration-maintenance/",
        name: "Commercial Refrigeration Maintenance",
      },
    ],
  },
  {
    path: "/services/commercial-dishwasher-repair/",
    name: "Commercial Dishwasher",
    serviceType: "Commercial dishwasher repair",
    subServices: [],
  },
  {
    path: "/services/laundry-equipment-repair/",
    name: "Laundry Equipment",
    serviceType: "Commercial laundry equipment repair",
    subServices: [],
  },
  {
    path: "/services/kitchen-equipment-maintenance/",
    name: "Kitchen Equipment",
    serviceType: "Commercial kitchen equipment maintenance",
    subServices: [
      { path: "/services/kitchen-equipment-maintenance/oven-repair/", name: "Oven Repair" },
      { path: "/services/kitchen-equipment-maintenance/meat-grinder-repair/", name: "Meat Grinder Repair" },
      {
        path: "/services/kitchen-equipment-maintenance/commercial-kitchen-equipment-amc/",
        name: "Kitchen Equipment AMC",
      },
      {
        path: "/services/kitchen-equipment-maintenance/commercial-kitchen-equipment-maintenance-services/",
        name: "Kitchen Equipment Repair",
      },
      {
        path: "/services/kitchen-equipment-maintenance/commercial-cooking-appliances-repair-service/",
        name: "Cooking Equipment Service",
      },
    ],
  },
];

export const SERVICE_LINE_BY_PATH = Object.fromEntries(
  SERVICE_LINES.map((line) => [line.path, line])
);
