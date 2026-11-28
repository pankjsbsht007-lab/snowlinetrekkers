export default function SheetTable({ columns, rows }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-blue-200 shadow-[0_12px_40px_-20px_rgba(10,26,61,0.25)] bg-white">
      <table className="w-full min-w-[480px] border-collapse text-left">
        <thead>
          <tr className="bg-navy-900 text-white">
            <th className="w-14 px-4 py-3.5 text-center text-xs font-semibold uppercase tracking-wider border border-navy-800">
              #
            </th>
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-5 py-3.5 text-xs font-semibold uppercase tracking-wider border border-navy-800 ${
                  col.align === "right" ? "text-right" : ""
                }`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="odd:bg-white even:bg-blue-50/50 hover:bg-blue-100/60 transition-colors">
              <td className="px-4 py-3 text-center text-sm text-navy-700/60 border border-blue-100">
                {i + 1}
              </td>
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`px-5 py-3 text-[15px] text-black border border-blue-100 ${
                    col.align === "right" ? "text-right font-semibold" : ""
                  } ${col.key === columns[0].key ? "font-medium" : ""}`}
                >
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}