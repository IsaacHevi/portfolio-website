import { credibility } from "@/content/home";
import { Container } from "@/components/ui/container";

export function Credibility() {
  return (
    <section className="credibility" aria-label="Professional experience">
      <Container>
        <dl className="credibility-grid">
          {credibility.map(({ value, unit, detail }) => (
            <div key={unit}>
              <dt><strong>{value}</strong> <span>{unit}</span></dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
