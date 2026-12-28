

'use client'

import { notFound, useParams } from "next/navigation";
import TicketItem from "@/app/components/TicketItem";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getTickets } from "@/app/storage";
import { Ticket } from "@/app/types";
import { Suspense } from "react";


  function TicketPageDetails() {

    const { id } = useParams<{id: string}>();

  const [requests, setRequests ] = useState<Ticket[] | null>(null); 

  useEffect(() => {
    getTickets().then(setRequests)
  }, []);

  if  (requests === null) {
  return <p>Загрузка...</p>;
}

  const item = requests.find(
    (request) => request.id === Number(id),
  );

  if (!item) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto p-4 ">
      <Link href="/requests" className="hover:underline text-white text-sm">
        К списку
      </Link>
      <div className="bg-white p-4 rounded-2xl">
        <TicketItem ticket={item} />
      </div>
    </div>
  );
  } 

  export default function TicketPage() {
    return (
      <Suspense fallback={<p>Загрузка...</p>}>
        <TicketPageDetails />
      </Suspense>
    )
  
}

