import { permanentRedirect } from "next/navigation";

/** /work has no page of its own — the category pages live under it, and the full archive is /projects. */
export default function WorkIndex() {
  permanentRedirect("/projects");
}
