import IconArcade from "../assets/icon-arcade.svg";
import IconAdvanced from "../assets/icon-advanced.svg";
import IconPro from "../assets/icon-pro.svg";

export const PlanList = [
  {
    id: 1,
    name: "Arcade",
    icon: IconArcade,
    pricePerYear: 90,
    pricePerMonth: 9,
    desc: "2 months free",
  },
  {
    id: 2,
    name: "Advanced",
    icon: IconAdvanced,
    pricePerYear: 120,
    pricePerMonth: 12,
    desc: "2 months free",
  },
  {
    id: 3,
    name: "Pro",
    icon: IconPro,
    pricePerYear: 150,
    pricePerMonth: 15,
    desc: "2 months free",
  },
];

export const addOnsOptions = [
  {
    id: 1,
    name: "Online Service",
    desc: "Access to multiplayer games",
    pricePerMonth: 1,
    pricePerYear: 10,
  },
  {
    id: 2,
    name: "Larger Storage",
    desc: "Extra 1TB of cloud save",
    pricePerMonth: 2,
    pricePerYear: 20,
  },
  {
    id: 3,
    name: "Customizable profile",
    desc: "Custom theme on your profile",
    pricePerMonth: 2,
    pricePerYear: 20,
  },
];
