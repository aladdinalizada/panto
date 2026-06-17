import { navbarLinks } from "../../data/navbar";

export default function NavBar() {
  return (
    <header className="absolute top-10 left-0 right-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8">
        <a href="/">
          {" "}
          <h1 className="text-2xl font-bold text-white">Panto</h1>
        </a>

        <nav>
          <ul className="flex gap-8 text-white">
            {navbarLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
