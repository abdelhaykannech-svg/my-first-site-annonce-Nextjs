import Link from "next/link";

export default function Navbar() {
  return (
    <nav className=" text-p p-4 flex justify-between">
        <img src="../../../logo.png" width={50} height={60}></img>
      <ul className="flex gap-6">
        <li>
          <Link href="/" className="hover:text-primary">
            Accueil
          </Link>
        </li>
        <li>
          <Link href="../../annonces" className="hover:text-primary">
            Annonces
          </Link>
        </li>
        <li>
          <Link href="../../Publier" className="hover:text-primary">
            Publier
          </Link>
        </li>
        <li>
          <Link href="../../Inscription" className="hover:text-primary">
            Inscription
          </Link>
        </li>
        <li>
          <Link href="../../contact" className="hover:text-primary">
            Contact
          </Link>
        </li>
      </ul>
      <Link href="/">
      <button className="bg-primary rounded">connexion</button>
      </Link>
    </nav>
  );
}
