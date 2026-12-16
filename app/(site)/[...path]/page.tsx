import { redirectOrNotFound } from "@/lib/cms";

type Props = { params: Promise<{ path: string[] }> };

/** Any address without its own page: follow a redirect from the admin panel, or show "not found". */
export default async function UnknownPage({ params }: Props) {
  const { path } = await params;
  return redirectOrNotFound(`/${path.join("/")}`);
}
