// columns: [{ head: "ID", cell: (row) => row.id }]
export default function DataTable({ columns, rows, className = "table" }) {
  return (
    <div className="scroll">
      <table className={className}>
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th key={i}>{c.head}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((c, i) => (
                <td key={i}>{c.cell(row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
