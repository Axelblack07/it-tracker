
import { ticketSchema } from "./TicketSchema";
import {z} from "zod"

export type Ticket = {
  id: number;
  title: string;
  organization: string;
  cabinet: string;
  nameApplicant: string;
  status: Status;
  hidden: boolean;
}

export type Status =  'Новая' | 'Принята' | 'Выполнена';


export type TicketItemProps = {ticket: Ticket;
};

export type StatusBadgeProps = {
  statusApplicant: Status};

export type TicketInForm = z.infer<typeof ticketSchema>;

export type TicketPageProps = {
  params: Promise<{ id: string}>;
};




