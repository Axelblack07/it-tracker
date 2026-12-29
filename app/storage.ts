

import { applications } from "./data";
import { Ticket, TicketInForm } from "./types";


const KEY = "Ticket";
const organizationName = "Организация А";

export async function getTickets(): Promise<Ticket[]> {
  const raw = localStorage.getItem(KEY);
  if(raw === null) return applications;

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : applications;
  } catch {
    return applications;
  }
}

export async function addTicket(data: TicketInForm): Promise<void> {
  const tickets = await getTickets();
  const ids = tickets.map((p) => p.id);
  const newId = Math.max(0, ...ids) + 1;
  const newTicket: Ticket = {
    id: newId,
    title: data.title,
    organization: organizationName,
    cabinet: data.cabinet,
    nameApplicant: data.nameApplicant,
    status: "Новая",
    hidden: false
  };
  const updated = [...tickets, newTicket];
  localStorage.setItem(KEY, JSON.stringify(updated));
}

export async function hideTicket(id: number): Promise<void> {

  const tickets = await getTickets();
  const updateTicket = tickets.map((p) => p.id === id ? {...p, hidden: true}: p);
  localStorage.setItem(KEY, JSON.stringify(updateTicket));

}