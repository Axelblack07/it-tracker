
import {z} from "zod"


export const ticketSchema = z.object({
  title: z.string().trim().min(3, "Минимум 3 символа"),
  cabinet: z.string().trim().min(1, "Заполните номер кабинета"),
  nameApplicant: z.string().trim().min(1, "Заполните ФИО")
})


