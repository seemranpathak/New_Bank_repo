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
    <div className="w-[98%] shadow border rounded-full flex justify-center items-center mt-5 p-2 mx-auto">
        <nav className="w-[100%] h-[50px] flex justify-around  mx-auto">
        {tabs.map((tab) => (
            <motion.button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative border w-[19%] text-[17px] rounded-full transition-all duration-300 ${
                active === tab.id
                ? "bg-indigo-600 text-white"
                : "bg-white text-gray-700 hover:bg-indigo-600 hover:text-white"
                }`}
            >
            {tab.label}

            {/* Animated underline indicator */}
            {active === tab.id && (
                <motion.div
                layoutId="underline"
                className="absolute bottom-3 left-0 right-0 h-[1px] w-[30%] bg-white rounded-full mx-auto"
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
                )}
            </motion.button>
        ))}
        </nav>
    </div>
  );
}
