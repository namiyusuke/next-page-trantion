import { navigation } from "@/data/data";
import Link from "next/link";
export default function Nav() {
  return (
    <nav className="fixed top-0 left-1/2 z-20 mt-5 flex w-fit -translate-x-1/2 justify-center bg-black px-5 py-4">
      <ul className="flex gap-5 text-amber-50">
        {navigation.map((item) => (
          <li key={item.name}>
            <Link href={item.href}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
