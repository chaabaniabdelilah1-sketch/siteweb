export function LegalProse({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-6 text-sm leading-relaxed text-muted-foreground [&_h2]:mt-10 [&_h2]:scroll-mt-24 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-foreground [&_h3]:mt-6 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-foreground [&_ul]:list-inside [&_ul]:list-disc [&_ul]:space-y-2 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2">
      {children}
    </div>
  );
}
