import { FaLeaf, FaMoneyBillWave } from "react-icons/fa";
import { FaShieldAlt } from "react-icons/fa";
import { MdLocalShipping } from "react-icons/md";

const options = [
  {
    icon: <MdLocalShipping />,
    title: "Fast Delivery",
    description: "Same day delivery",
    bgColor: "bg-blue-100",
  },
  {
    icon: <FaLeaf />,
    title: "Fresh Products",
    description: "Daily fresh products",
    bgColor: "bg-green-100",
  },
  {
    icon: <FaMoneyBillWave />,
    title: "Affordable Prices",
    description: "Do not miss companies",
    bgColor: "bg-yellow-100",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure Shopping",
    description: "Right address",
    bgColor: "bg-red-100",
  },
];

export { options };