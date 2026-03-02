import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="flex justify-between items-center mb-6">
      <h1 className="text-3xl font-bold">
        Crypto Tracker
      </h1>

      <ThemeToggle />
    </header>
  );
}