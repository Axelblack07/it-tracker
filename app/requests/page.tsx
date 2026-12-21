
import TicketItem from "../components/TicketItem";
import { applications } from "../data";
import Link from "next/link";


export default function PageApplications() {
  return (
    <div className="max-w-3xl mx-auto p-4">
      <nav className="text-center m-5"> 
        <Link className="text-xl bg-white p-4 rounded-2xl text-black hover:bg-gray-400" href="/requests/new">Новая заявка</Link>
      </nav>
  <ul className="flex flex-col gap-5">
    {applications.map((ticket) => (
      <li className="bg-white p-4 rounded-2xl " key={ticket.id} >
        <TicketItem
        ticket={ticket}
        />
      </li>
    ))}
  </ul>
  </div>
  )
}







