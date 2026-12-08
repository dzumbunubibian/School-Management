import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="min-h-screen w-64 shrink-0 bg-[#3730A3] p-6 text-white">
      <h2 className="mb-10 text-xl font-bold">
        School Admin
      </h2>

      <nav className="space-y-3">
        <Link
          href="/"
          className="block rounded-lg bg-[#6D28D9] p-3 font-medium"
        >
          Dashboard
        </Link>

        <Link
          href="/students"
          className="block rounded-lg p-3 transition hover:bg-[#6D28D9]"
        >
          Students
        </Link>

        <Link
          href="/teachers"
          className="block rounded-lg p-3 transition hover:bg-[#6D28D9]"
        >
          Teachers
        </Link>
      </nav>
    </aside>
  );
}