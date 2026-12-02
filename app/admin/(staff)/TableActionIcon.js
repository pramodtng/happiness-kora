import { FiEdit2, FiTrash2 } from "react-icons/fi";

export function TableActionIcon({ action }) {
  const Icon = action === "edit" ? FiEdit2 : FiTrash2;
  return <Icon aria-hidden="true" size={18} />;
}
