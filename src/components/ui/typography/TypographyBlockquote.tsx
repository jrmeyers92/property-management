interface TypographyBlockQuoteProps {
  text: string;
  className?: string;
}

export function TypographyBlockquote({
  text,
  className = "",
}: TypographyBlockQuoteProps) {
  return (
    <blockquote className="mt-6 border-l-2 pl-6 italic">
      className=
      {`scroll-m-20 text-xl font-semibold tracking-tight ${className}`}
      {text}
    </blockquote>
  );
}
