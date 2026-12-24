import RootShell from "@/site/RootShell";
import NotFoundPage from "@/Components/NotFound/NotFoundPage";

export const metadata = {
  title: "Page Not Found | FAJ Technical Services",
  description: "Find repair and maintenance services or contact the FAJ Technical Services team for help.",
};

export default function GlobalNotFound() {
  return <RootShell lang="en"><NotFoundPage /></RootShell>;
}
