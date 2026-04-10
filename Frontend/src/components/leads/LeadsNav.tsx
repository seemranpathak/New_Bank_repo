import { motion } from "framer-motion";

export interface LeadNavProps {
  active: string;
  setActive: (tab: string) => void;
}

export default function LeadsNav({ active, setActive }: LeadNavProps) {
  const tabs = [
    { id: "lead", label: "Lead Details" },
    { id: "upload", label: "Upload Documents" },
    { id: "tasks", label: "Tasks" },
    { id: "legal", label: "Legal Info" },
    { id: "report", label: "Reports" },
  ];

  return (
    <div className="w-[100%]  flex justify-center items-center mt-5  mx-auto border-b">
        <nav className="w-[100%] h-[50px] flex   mx-auto ">
        {tabs.map((tab) => (
            <motion.button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative border px-8 text-[15px] rounded-t-lg transition-all duration-300  ${
                active === tab.id
                ? "bg-indigo-600 text-white"
                : "card-theme text-gray-700 hover:bg-indigo-600 hover:text-white"
                }`}
            >
            {tab.label}

            {/* Animated underline indicator */}
            {active === tab.id && (
                <motion.div
                layoutId="underline"
                className="absolute bottom-3 left-0 right-0 h-[1px] w-[30%] card-theme rounded-full mx-auto"
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
                )}
            </motion.button>
        ))}
        </nav>
    </div>
  );
}
