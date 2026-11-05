import Breadcrumbs from "@/components/Breadcrumbs";

interface SubpageHeaderProps {
  breadcrumbs?: { name: string; path: string }[];
  tag?: string;
  title: string;
  subtitle?: string;
  metaLine?: string;
  children?: React.ReactNode;
}

export default function SubpageHeader({
  breadcrumbs,
  tag,
  title,
  subtitle,
  metaLine,
  children,
}: SubpageHeaderProps) {
  return (
    <section className="bg-[#F3EFE6] border-b border-[#E5DFC9] py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {breadcrumbs && (
          <div className="mb-4">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}

        {tag && (
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAE5D8] border border-[#E5DFC9] text-xs font-semibold uppercase tracking-wider text-[#28594A] mb-3">
            <span>{tag}</span>
          </div>
        )}

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123C33] tracking-tight leading-[1.18]">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-3.5 text-base sm:text-lg text-[#354A42] max-w-3xl leading-relaxed font-normal">
            {subtitle}
          </p>
        )}

        {metaLine && (
          <p className="mt-3 text-xs sm:text-sm text-[#5C6E66] font-medium">
            {metaLine}
          </p>
        )}

        {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

