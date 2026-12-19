
import { Status, StatusBadgeProps } from "../types";


export const statusClasses: Record<Status, string> = {
  'Новая': "bg-yellow-400 text-black",
  'Принята': "bg-sky-400 text-black",
  'Выполнена': "bg-green-400 text-black"
};

export default function StatusBadge({statusApplicant}: StatusBadgeProps) {
  return (
    <span className={`rounded px-2 py-1 text-sm ${statusClasses[statusApplicant]}`}> {statusApplicant}
    </span>
  )
}