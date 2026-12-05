import { Checkbox } from "@/components/ui/checkbox";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import type { CheckboxFieldProps } from "@/types/type";

export function CheckboxField({ name, label, options }: CheckboxFieldProps) {
  return (
    <FormField
      name={name}
      render={() => (
        <FormItem>
          <FormLabel className="text-base">{label}</FormLabel>

          <div className="space-y-3">
            {options.map((opt) => (
              <FormField
                key={opt.id}
                name={name}
                render={({ field }) => {
                  const selected: string[] = field.value ?? [];

                  return (
                    <FormItem className="flex items-start gap-3 space-y-0 rounded-md border border-border p-4 transition-colors hover:border-primary">
                      <FormControl>
                        <Checkbox
                          checked={selected.includes(opt.id)}
                          onCheckedChange={(checked) =>
                            field.onChange(
                              checked
                                ? [...selected, opt.id]
                                : selected.filter((id) => id !== opt.id),
                            )
                          }
                        />
                      </FormControl>

                      <div className="flex-1">
                        <FormLabel className="cursor-pointer text-sm font-normal">
                          {opt.label}
                        </FormLabel>
                        <p className="text-xs text-primary">{opt.rate}</p>
                      </div>
                    </FormItem>
                  );
                }}
              />
            ))}
          </div>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}
