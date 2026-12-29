
'use client';

import { ticketSchema } from "../TicketSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TicketInForm } from "../types";
import { useRouter } from "next/navigation";
import { addTicket } from "../storage";
const inputClass = "border-black border rounded-xl p-2";

const errorClass = "text-red-600 text-sm";

export default function TicketForm()  {

  const router = useRouter();

  const {register,handleSubmit, formState: {errors}} = useForm<TicketInForm> ({resolver: zodResolver(ticketSchema),
  });

  async function onSubmit(data: TicketInForm) {
    await addTicket(data)
    router.push("/requests");
  }

  return (
    <div className="max-w-3xl mx-auto p-4 bg-white rounded-2xl text-black">
        <form className="flex flex-col text-center p-4 gap-2" onSubmit={handleSubmit(onSubmit)}> 
          <label className="text-2xl" htmlFor="title">Название</label>
          <input id="title" className={inputClass} {...register('title')}/>
          {errors.title && <p className={errorClass}>{errors.title.message}</p>}

          <label className="text-xl" htmlFor="cabinet">Кабинет</label>
          <input id="cabinet" className={inputClass} {...register('cabinet')}/>
          {errors.cabinet && <p className={errorClass}>{errors.cabinet.message}</p>}

          <label className="text-xl" htmlFor="nameApplicant">ФИО</label>
          <input id="nameApplicant" className={inputClass} {...register('nameApplicant')}/>
          {errors.nameApplicant && <p className={errorClass}>{errors.nameApplicant.message}</p>}

          <button type="submit" className="text-xl my-4 cursor-pointer  py-2 rounded-2xl bg-green-500 hover:bg-green-600" >Добавить</button>

        </form>
    </div>
  )
}