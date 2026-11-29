import { StarIcon } from "@/components/icons";

export function Stars({
  rating,
  size = 11,
  className = "",
  showValue = false,
  count,
}: {
  rating: number;
  size?: number;
  className?: string;
  showValue?: boolean;
  count?: number;
}) {
  const rounded = Math.round(rating);
  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      <span className="inline-flex items-center gap-0.5 text-brass">
        {[0, 1, 2, 3, 4].map((index) => (
          <StarIcon key={index} size={size} filled={index < rounded} />
        ))}
      </span>
      {showValue ? (
        <span className="text-[0.7rem] tracking-[0.08em] text-stone">
          {rating.toFixed(1)}
          {typeof count === "number" ? ` (${count})` : ""}
        </span>
      ) : null}
    </span>
  );
}
