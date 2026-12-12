import { useId } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { audiences, siteText } from "@/lib/site-content";

/** Drop-down that changes the welcome message for each kind of visitor. */
export function AudiencePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  // Shown directly so the choice is visible before the page becomes interactive.
  const label = audiences.find((item) => item.value === value)?.label;
  return (
    <div className="flex flex-wrap items-center gap-3">
      <label htmlFor={id} className="eyebrow">
        {siteText.visiting}
      </label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          id={id}
          className="h-11 w-60 max-w-full rounded-md border-input bg-card px-5 text-base"
        >
          <SelectValue>{label}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          {audiences.map((item) => (
            <SelectItem key={item.value} value={item.value} className="min-h-10 text-base">
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
