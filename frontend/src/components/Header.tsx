import { Link } from 'react-router';
import { navItems } from '@/data/content';

interface HeaderProps {
  linkToHome?: boolean;
}

export default function Header({ linkToHome }: HeaderProps) {
  return (
    <header className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col items-center">
          <div className="mb-6">
            <Link to="/">
              <img src="/images/logo.png" alt="Yes4Fashion Logo" className="h-28 sm:h-36" />
            </Link>
          </div>
          <nav className="flex gap-8 justify-center flex-wrap">
            {navItems.map((item) =>
              linkToHome ? (
                <Link
                  key={item}
                  to={`/#${item.toLowerCase()}`}
                  className="text-xs font-semibold tracking-wider text-gray-800 hover:text-primary transition uppercase"
                >
                  {item}
                </Link>
              ) : (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-xs font-semibold tracking-wider text-gray-800 hover:text-primary transition uppercase"
                >
                  {item}
                </a>
              )
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
