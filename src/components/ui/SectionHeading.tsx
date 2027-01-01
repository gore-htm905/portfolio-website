import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  number: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  centered?: boolean;
}

export function SectionHeading({
  id,
  number,
  eyebrow,
  title,
  highlight,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("section-heading", centered && "section-heading-center")}>
      <p className="section-eyebrow"><span>{number}</span>{eyebrow}</p>
      <h2 id={id}>{title}{highlight && <> <span className="gradient-text">{highlight}</span></>}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
