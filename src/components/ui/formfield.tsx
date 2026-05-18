const elementsStyles =
  "bg-foreground p-2 rounded-md text-sm font-normal outline-none border border-transparent focus-within:border-primary placeholder:text-neutral-300";

export function FormField({ children }: React.ComponentProps<"div">) {
  return (
    <div className="flex gap-2 flex-col items-start justify-start w-full mb-4">
      {children}
    </div>
  );
}

export function FormFieldLabel({
  children,
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label className="text-primary text-sm font-medium" {...props}>
      {children}
    </label>
  );
}

export function FormFieldInput({ ...props }: React.ComponentProps<"input">) {
  return <input className={`${elementsStyles} pl-2 w-full`} {...props} />;
}

export function FormFieldTextarea({
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={`${elementsStyles} w-full resize-none p-2`}
      {...props}
    />
  );
}

export function FormFieldSelect({
  children,
  ...props
}: React.ComponentProps<"select">) {
  return (
    <select
      className={`${elementsStyles} w-full cursor-pointer appearance-none text-neutral-300`}
      {...props}
    >
      {children}
    </select>
  );
}

export function FormFieldOption({
  children,
  ...props
}: React.ComponentProps<"option">) {
  return <option {...props}>{children}</option>;
}
