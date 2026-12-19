
import { TicketItemProps } from "../types"
import StatusBadge from "./StatusBadge"


export default function TicketItem({ticket}: TicketItemProps) {
  return (
    <div className="text-black">
      <p>№ {ticket.id}</p>
      <h2 className="text-xl font-bold">{ticket.title}</h2>
      <div className="text-sm text-gray-600">
      <p>Организация: {ticket.organization}</p>
      <p>Кабинет: №{ticket.cabinet}</p>
      <p>Заявитель: {ticket.nameApplicant}</p>
      </div>
      <StatusBadge statusApplicant={ticket.status}/>
    </div>
  )
}