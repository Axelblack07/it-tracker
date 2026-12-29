
'use client'

import { useEffect, useState } from "react";
import TicketItem from "../components/TicketItem";
import Link from "next/link";
import { Ticket } from "../types";
import { getTickets } from "../storage";

export default function PageApplications() {
  const [requests, setRequests ] = useState<Ticket[] | null>(null);
  useEffect(() => {
    getTickets().then(setRequests);
  }, [])

    if  (requests === null) {
  return <p>Загрузка...</p>;
}

  const activeTickets = requests.filter((ticket) => !ticket.hidden)

  return (

    <div className="max-w-3xl mx-auto p-4">
      <nav className="text-center m-5">
        <Link
          className="text-xl bg-white p-4 rounded-2xl text-black hover:bg-blue-100"
          href="/requests/new"
        >
          Новая заявка
        </Link>
      </nav>
      {activeTickets.length === 0 ? (
        <p className="text-3xl">Заявок пока нет</p>
      ) : (
        <ul className="flex flex-col gap-5">
          {activeTickets.map((ticket) => (
            <li
              
              key={ticket.id}
            >
              <Link className="bg-white p-4 rounded-2xl hover:bg-blue-100 block" href={`/requests/${ticket.id}`}>
                <TicketItem ticket={ticket} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
