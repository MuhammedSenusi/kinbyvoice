type Props = { className?: string; tone?: "light" | "dark" };

/** Text-only wordmark. Placeholder until the official logo is supplied. */
export function Wordmark({ className = "", tone = "dark" }: Props) {
  return (
    <span
      className={`text-xl font-bold tracking-tight lowercase ${tone === "light" ? "text-paper" : "text-ink"} ${className}`}
    >
      kinbyvoice
    </span>
  );
}
