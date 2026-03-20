interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionTitle({ title, subtitle, centered = true }: SectionTitleProps) {
  return (
    <div className={`${centered ? 'text-center' : ''} mb-12 md:mb-16`}>
      {subtitle && <p className="text-sm font-sans tracking-widest uppercase text-accent mb-4">{subtitle}</p>}
      <h2 className="text-3xl md:text-5xl mb-4">{title}</h2>
      <div className={`luxury-divider mt-6 ${centered ? 'mx-auto' : ''} max-w-16`} />
    </div>
  );
}
