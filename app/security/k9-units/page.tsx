import type { Metadata } from "next";
import { ServiceDetail } from "@/components/security/ServiceDetail";
import { getService } from "@/content/services";

const service = getService("k9-units")!;

export const metadata: Metadata = {
  title: service.title,
  description: service.scope,
};

export default function Page() {
  return <ServiceDetail service={service} />;
}
