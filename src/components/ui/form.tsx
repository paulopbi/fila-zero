const elementsStyles =
  "bg-surface w-full p-2 rounded-md outline-none border border-border-subtitle focus-within:border-primary placeholder:text-commentary";

export function FormContainer({ children }: React.ComponentProps<"div">) {
  return (
    <div className="flex gap-2 flex-col items-start justify-start w-full mb-4">
      {children}
    </div>
  );
}

export function FormLabel({
  children,
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label className="text-foreground font-medium" {...props}>
      {children}
    </label>
  );
}

export function FormInput({ ...props }: React.ComponentProps<"input">) {
  return <input className={`${elementsStyles} text-sm`} {...props} />;
}

export function FormTextarea({ ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea className={`${elementsStyles} text-sm resize-none`} {...props} />
  );
}

export function FormSelect({
  children,
  ...props
}: React.ComponentProps<"select">) {
  return (
    <select
      className={`${elementsStyles} text-sm cursor-pointer appearance-none text-commentary`}
      {...props}
    >
      {children}
    </select>
  );
}

export function FormOption({
  children,
  ...props
}: React.ComponentProps<"option">) {
  return <option {...props}>{children}</option>;
}
