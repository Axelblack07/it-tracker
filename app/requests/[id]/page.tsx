

'use client'

import { notFound, useParams, useRouter } from "next/navigation";
import TicketItem from "@/app/components/TicketItem";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getTickets, hideTicket } from "@/app/storage";
import { Ticket } from "@/app/types";
import { Suspense } from "react";


  function TicketPageDetails() {

    const { id } = useParams<{id: string}>();

    const router = useRouter();

  const [requests, setRequests ] = useState<Ticket[] | null>(null); 

  useEffect(() => {
    getTickets().then(setRequests)
  }, []);

  async function handleDelete() {
    await hideTicket(Number(id))
    router.push("/requests")
  }

  if  (requests === null) {
  return <p>Загрузка...</p>;
}

  const item = requests.find(
    (request) => request.id === Number(id),
  );

  

  if (!item || item.hidden === true) {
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
      <button type="button" className="bg-red-500 hover:bg-red-600 text-white rounded-xl px-25 py-2 my-2 cursor-pointer" onClick={handleDelete}>Удалить заявку</button>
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

