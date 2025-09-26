import { useState } from "react";

interface CalendarFilterProps {
  onDateSelect: (date: string) => void; // explicitly saying it accepts a string date
}

export default function CalendarFilter({ onDateSelect }: CalendarFilterProps) {
  const [selectedDate, setSelectedDate] = useState("");

  return (
    <div className="flex flex-col gap-2">
      <input
        type="date"
        value={selectedDate}
        onChange={(e) => {
          setSelectedDate(e.target.value);
          onDateSelect(e.target.value); // passes selected date back to parent
        }}
        className="border p-2 rounded"
      />
    </div>
  );
}
