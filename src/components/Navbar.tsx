"use client";

import { NavbarLinks } from "@/types/types";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();

  const links: NavbarLinks[] = [
    { name: "Home", path: "/" },
    { name: "PostCard", path: "/postcard" },
    { name: "Event Handler", path: "/event" },
    { name: "Parent Child Test", path: "/pachte" },
    { name: "Use State", path: "/state " },
    
  ];

  return (
    <div>
      <nav className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex space-x-8">
              {links.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`transition-colors duration-200 ${
                      isActive
                        ? "text-blue-600 font-medium border-b-2 border-blue-600"
                        : "text-gray-600 hover:text-blue-500"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
