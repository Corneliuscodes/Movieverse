export default function Footer() {
  return (
    <footer className="bg-taupe-100 flex gap-4 px-6 py-6 text-sm text-neutral-500 items-center justify-around">
      <div>
        <div className="flex">
          <p className="text-[20px] font-bold text-button">MovieVerse</p>
        </div>
        <p>&copy; {new Date().getFullYear()} MovieVerse. All rights reserved.</p>
      </div>

      <div className="grid grid-cols-2 lg:gap-4 gap-2 lg:grid-cols-4">
        <a href="#" className="hover:text-button">
          Privacy Policy
        </a>
        <a href="#" className="hover:text-button">
          Terms of Service
        </a>
        <a href="#" className="hover:text-button">
          Contact
        </a>
        <a href="#" className="hover:text-button">
          Help Center
        </a>
      </div>
    </footer>
  );
}