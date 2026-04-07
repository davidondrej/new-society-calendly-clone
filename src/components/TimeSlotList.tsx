interface Props {
  duration: number;
  selectedTime: string | null;
  onSelectTime: (time: string) => void;
}

function generateSlots(duration: number): string[] {
  const slots: string[] = [];
  const startHour = 9;
  const endHour = 17;

  let minutes = startHour * 60;
  const endMinutes = endHour * 60;

  while (minutes + duration <= endMinutes) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    slots.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    minutes += duration;
  }

  return slots;
}

function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 || 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${ampm}`;
}

export default function TimeSlotList({ duration, selectedTime, onSelectTime }: Props) {
  const slots = generateSlots(duration);

  return (
    <div className="fade-in">
      <h3 className="text-sm font-medium text-text-muted mb-3 uppercase tracking-wider">
        Available Times
      </h3>
      <div className="flex flex-col gap-2 max-h-[320px] overflow-y-auto pr-1">
        {slots.map((slot) => (
          <button
            key={slot}
            onClick={() => onSelectTime(slot)}
            className={`
              w-full py-3 px-4 rounded-xl text-sm font-medium transition-all duration-200
              ${selectedTime === slot
                ? "gradient-btn text-white"
                : "glass text-text-secondary hover:text-text-primary"
              }
            `}
          >
            {formatTime(slot)}
          </button>
        ))}
      </div>
    </div>
  );
}
