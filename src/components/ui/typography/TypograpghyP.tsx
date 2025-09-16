interface TypographyPProps {
  text: string;
  className?: string;
}

export function TypographyP({ text, className = "" }: TypographyPProps) {
  return (
    <p className="leading-7 [&:not(:first-child)]:mt-6">
      className=
      {`scroll-m-20 text-xl font-semibold tracking-tight ${className}`}
      {text}
    </p>
  );
}
