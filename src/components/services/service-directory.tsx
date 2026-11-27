import { servicePath, services } from "@/content/services";
import { TextLink } from "@/components/ui/actions";

export function ServiceDirectory({ overview = false }: { overview?: boolean }) {
  const Heading = overview ? "h2" : "h3";

  return (
    <ul className="service-directory" role="list">
      {services.map((service, index) => (
        <li className="service-row" key={service.slug}>
          <div className="service-row-category">
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span className="index-label">{service.category}</span>
          </div>
          <div className="service-row-copy">
            <Heading><TextLink href={servicePath(service.slug)}>{service.title}</TextLink></Heading>
            <p>{service.description}</p>
          </div>
          <ul className="service-row-capabilities" role="list" aria-label="Selected capabilities">
            {service.capabilities.filter(({ featured }) => featured).map(({ name }) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
