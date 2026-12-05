import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { DateFieldProps } from "@/types/type";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

export function DateField({
  name,
  label,
  placeholder = "Pick a date",
}: DateFieldProps) {
  return (
    <FormField
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <Popover>
            <PopoverTrigger asChild>
              <FormControl>
                {/* type="button": a default submit button here would submit the form when the picker opens */}
                <Button
                  type="button"
                  variant="outline"
                  className={cn(
                    "w-full justify-between font-normal hover:bg-transparent",
                    field.value
                      ? "text-foreground hover:text-foreground"
                      : "text-muted-foreground hover:text-muted-foreground",
                  )}
                >
                  {field.value ? format(field.value, "PPP") : placeholder}
                  <CalendarIcon className="h-4 w-4 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={field.value}
                onSelect={field.onChange}
                disabled={(date) => date <= new Date()}
                autoFocus
                className="p-3 pointer-events-auto"
              />
            </PopoverContent>
          </Popover>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
