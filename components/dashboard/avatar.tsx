export function Avatar({ name }: { name?: string }) {
  return (
    <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-secondary font-semibold text-secondary-foreground">
      {name?.trim().charAt(0) || "?"}
    </span>
  );
}
