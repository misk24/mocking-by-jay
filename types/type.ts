export type SocialId = "ig" | "x" | "spot" | "yt";

export interface ButtonProps {
  label: string;
  href: string;
}

export interface SocialProps {
  id: SocialId;
  icon: string;
  label: string;
  href: string;
}

// Form fields read their form from <Form>, so they only need a field name.
interface FieldProps {
  name: string;
  label: string;
}

export interface TextFieldProps extends FieldProps {
  placeholder?: string;
  type?: string;
}

export interface TextareaFieldProps extends FieldProps {
  placeholder?: string;
}

export interface DateFieldProps extends FieldProps {
  placeholder?: string;
}

export interface SelectFieldProps extends FieldProps {
  options: { label: string; value: string }[];
  placeholder?: string;
  disabled?: boolean;
}

export interface CheckboxFieldProps extends FieldProps {
  options: { id: string; label: string; rate: string }[];
}
