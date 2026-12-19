
import TicketItem from "./components/TicketItem";
import { applications } from "./data";


export default function PageApplications() {
  return (
    <div className="max-w-3xl mx-auto p-4">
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







