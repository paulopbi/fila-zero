import HomeHeaderAction from "#/components/home/home-header-action";
import { Logo } from "#/components/ui/logo";

export default function HomeHeader() {
  return (
    <header className="mb-6 flex items-center justify-between gap-4 py-6 border-b border-border-subtitle/20">
      <Logo />
      <HomeHeaderAction />
    </header>
  );
}
