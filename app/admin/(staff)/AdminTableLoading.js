import { FiPlus } from "react-icons/fi";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";

export function AdminTableLoading({
  title,
  description,
  addLabel,
  columns,
  minWidth,
  label,
}) {
  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 id="loading-table-heading" className="text-4xl sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-2 text-sm text-muted">{description}</p>
          )}
        </div>
        {addLabel && (
          <button type="button" disabled className="button text-sm opacity-60">
            <FiPlus aria-hidden="true" size={16} />
            {addLabel}
          </button>
        )}
      </div>
      <div className="admin-table-frame">
        <table
          aria-labelledby="loading-table-heading"
          className={`admin-table ${minWidth}`}
        >
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className={column === "Actions" ? "text-right" : undefined}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={columns.length}>
                <div className="grid min-h-48 place-items-center p-6">
                  <LoadingIndicator label={label} />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
