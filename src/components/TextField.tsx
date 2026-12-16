import { useId } from "react";

type TextFieldProps = React.ComponentProps<"input"> & {
  label: string;
  hideLabel?: boolean;
};

export function TextField({ ref, label, hideLabel, ...rest }: TextFieldProps) {
  const id = useId();
  return (
    <>
      <label htmlFor={id} className={hideLabel ? "sr-only" : undefined}>
        {label}
      </label>
      <input {...rest} ref={ref} id={id}/>
    </>
  );
}
