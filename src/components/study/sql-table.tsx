export type SqlValue = string | number | null;

export function SqlTable({ columns, rows, caption }: { columns: readonly string[]; rows: readonly (readonly SqlValue[])[]; caption?: string }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full border-collapse text-left font-mono text-sm tabular-nums">
        {caption ? <caption className="px-3 pt-2.5 text-left font-sans text-base font-semibold">{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={index} scope="col" className="whitespace-nowrap border-b border-border px-3 py-2 font-semibold text-primary">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-b border-border last:border-0">
              {row.map((cell, column) => (
                <td key={column} className="whitespace-nowrap px-3 py-1.5">
                  {cell === null ? <span className="text-muted-foreground">NULL</span> : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
