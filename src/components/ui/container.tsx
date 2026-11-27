import type { ComponentPropsWithoutRef } from "react";

export function Container({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={className ? `container-shell ${className}` : "container-shell"} {...props} />;
}
