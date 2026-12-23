import { T } from '@/components/ui/language';
export function SectionHeading({ title, description }: { title: string; description: string }) {
  return (
    <header className="section-heading">
      <h2 data-reveal="heading"><T>{title}</T></h2>
      <p data-reveal="line"><T>{description}</T></p>
    </header>
  );
}
