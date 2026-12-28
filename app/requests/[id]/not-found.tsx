import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto p-4">
      <Link href="/requests">К списку</Link>
      <p className="text-3xl">Нет заявок</p>
    </div>
  );
}
