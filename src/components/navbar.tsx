"use client";

import { Suspense, useEffect, useState, type SubmitEventHandler } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SearchOutlined } from "@ant-design/icons";

const searchInputClass =
  "w-full rounded-full px-3 py-2 pl-10 md:w-auto bg-neutral-50";

type SearchFieldProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  autoFocus?: boolean;
  className?: string;
};

function SearchField({
  value,
  onChange,
  onSubmit,
  autoFocus = false,
  className = searchInputClass,
}: SearchFieldProps) {
  return (
    <form onSubmit={onSubmit} className="relative w-full md:w-auto">
      <button
        type="submit"
        className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer text-xl text-gray-500 hover:text-button"
        aria-label="Search movies"
      >
        <SearchOutlined />
      </button>
      <input
        placeholder="search movies..."
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={className}
        autoFocus={autoFocus}
      />
    </form>
  );
}

function SearchQuerySync({
  onQueryChange,
}: {
  onQueryChange: (query: string) => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname === "/search") {
      onQueryChange(searchParams.get("q") ?? "");
    }
  }, [pathname, searchParams, onQueryChange]);

  return null;
}

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  const navLinkClass = (href: string) =>
    `text-[16px] font-bold transition-colors duration-200 ${
      pathname === href || (href === "/movies" && pathname.startsWith("/movies"))
        ? "text-accent text-[16px] font-bold border-b-2"
        : "text-[16px] font-bold hover:text-accent "
    }`;

  const handleSearch: SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;

    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    setSearchOpen(false);
  };

  const toggleSearch = () => {
    setSearchOpen((prev) => !prev);
    setMenuOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
    setSearchOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-taupe-100">
      <Suspense fallback={null}>
        <SearchQuerySync onQueryChange={setSearchQuery} />
      </Suspense>
      <div className="mx-auto px-5 md:px-10">
        <div className="flex h-15 items-center justify-between">
          {/* Logo */}
          <div>
            <div className="flex">
              <p className="md:text-[30px] text-[20px] font-bold text-button">MOVIEVERSE</p>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden items-center gap-8 md:flex">
            <Link href="/" className={navLinkClass("/")}>
              Home
            </Link>
            <Link href="/movies" className={navLinkClass("/movies")}>
              Movies
            </Link>
            <Link href="/favourites" className={navLinkClass("/favourites")}>
              Favourites
            </Link>
          </div>

          {/* Desktop Search */}
          <div className="hidden items-center gap-3 md:flex">
            <SearchField
              value={searchQuery}
              onChange={setSearchQuery}
              onSubmit={handleSearch}
            />
          </div>

          {/* Mobile Search + Burger */}
          <div className="flex items-center gap-1 md:hidden">
            <button
              type="button"
              className="rounded-lg p-2 text-gray-700 hover:bg-gray-100"
              onClick={toggleSearch}
              aria-label="Toggle search"
              aria-expanded={searchOpen}
            >
              <SearchOutlined className="text-xl" />
            </button>
            <button
              type="button"
              className="rounded-lg p-2 cursor-pointer text-gray-700 hover:bg-gray-100"
              onClick={toggleMenu}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        {searchOpen && (
          <div className="pb-3 md:hidden">
            <SearchField
              value={searchQuery}
              onChange={setSearchQuery}
              onSubmit={handleSearch}
              autoFocus
            />
          </div>
        )}

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mt-2 border-t border-gray-100 pb-4 pt-4 md:hidden">
            <div className="flex flex-col gap-3">
              <Link
                href="/"
                className={navLinkClass("/")}
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/movies"
                className={navLinkClass("/movies")}
                onClick={() => setMenuOpen(false)}
              >
                Movies
              </Link>
              <Link
                href="/favourites"
                className={navLinkClass("/favourites")}
                onClick={() => setMenuOpen(false)}
              >
                Favourites
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
