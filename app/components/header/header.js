import { FaHackerNews } from "react-icons/fa";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-text flex justify-center p-6 shadow ">
         <FaHackerNews className="text-yellow-300 w-6 h-6" />
      <Link href="/" className="flex items-center gap-2 text-xl font-bold">
        
        <h1 className="text-center text-3xl" >Site d’annonces BALLOUCHI</h1>
      </Link>
    </header>
  );
}
