import Link from "next/link";
import { Suspense } from "react";
import { SearchInput } from "./search-input";

const Header = () => {
  return (
    <div className="mb-20 mt-8">
      <h2 className="text-2xl md:text-4xl font-bold tracking-tight md:tracking-tighter leading-tight mb-4 flex items-center">
        <Link href="/" className="hover:underline">
          Blog
        </Link>
        .
      </h2>
      <div className="flex justify-start">
        <Suspense fallback={<div className="h-10 w-64" />}>
          <SearchInput />
        </Suspense>
      </div>
    </div>
  );
};

export default Header;
