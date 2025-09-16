interface TypographyH4Props {
  text: string;
  className?: string;
}

export function TypographyH4({ text, className = "" }: TypographyH4Props) {
  return (
    <h1
      className={`scroll-m-20 text-xl font-semibold tracking-tight ${className}`}
    >
      {text}
    </h1>
  );
}
