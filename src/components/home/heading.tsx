import HeadingAction from "#/components/home/heading-action";
import { Logo } from "#/components/ui/logo";

export default function Heading() {
  return (
    <header className="flex items-center justify-between gap-4 py-6 border-b border-border-subtitle/20">
      {/*logo*/}
      <Logo />
      {/*action*/}
      <HeadingAction />
    </header>
  );
}
