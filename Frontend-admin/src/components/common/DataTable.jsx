export default function DataTable({ columns, rows, emptyMessage = 'No records found.' }) {
  if (!rows?.length) {
    return (
      <div className="bg-surface border border-outline rounded-xl p-12 text-center text-on-surface-secondary font-inter">
        {emptyMessage}
      </div>
    );
  }
  return (
    <div className="bg-surface border border-outline rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-outline bg-background/50">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-5 py-3.5 text-xs font-inter font-semibold uppercase tracking-wider text-on-surface-secondary"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {rows.map((row, idx) => (
              <tr key={row._id || idx} className="hover:bg-background/40 transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className="px-5 py-4 text-sm font-inter text-on-surface">
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
