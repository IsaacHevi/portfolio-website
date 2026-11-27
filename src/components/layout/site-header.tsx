import Link from "next/link";
import { projectAction, type NavigationItem } from "@/config/navigation";
import { site } from "@/config/site";
import { Container } from "@/components/ui/container";
import { SiteNavigation } from "./site-navigation";

export function SiteHeader({ navigation }: { navigation: readonly NavigationItem[] }) {
  return (
    <header className="site-header">
      <Container className="header-inner">
        <Link href="/" prefetch={false} className="wordmark">{site.name}</Link>
        <SiteNavigation items={navigation} action={projectAction} />
      </Container>
    </header>
  );
}
