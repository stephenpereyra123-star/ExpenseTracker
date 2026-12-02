import { LuHouse } from "react-icons/lu";
import { MdOutlineFastfood, MdMiscellaneousServices } from "react-icons/md";
import { SlBriefcase } from "react-icons/sl";
import { IoCarOutline } from "react-icons/io5";

export default function AddIcon({ tAction }) {
  const icons = {
    paycheck: SlBriefcase,
    housing: LuHouse,
    food: MdOutlineFastfood,
    transportation: IoCarOutline,
    miscellaneous: MdMiscellaneousServices,
  };

  const Icon = icons[tAction];

  return <Icon className="text-3xl mr-2 bg-green-200 w-15 h-10 p-1 rounded-lg" />;
}
