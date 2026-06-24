export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="label-text text-accent font-medium mb-5">{children}</p>
  );
}
