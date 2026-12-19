export default function InsightTable({ label, rows }: { label: string; rows: string[][] }) {
  const [headers, ...entries] = rows;
  return (
    <table className="insight-comparison" aria-label={label} role="table">
      <thead role="rowgroup">
        <tr role="row">{headers.map(title => <th key={title} scope="col" role="columnheader">{title}</th>)}</tr>
      </thead>
      <tbody role="rowgroup">
        {entries.map(([name, ...values]) => (
          <tr key={name} role="row">
            <th scope="row" role="rowheader">{name}</th>
            {values.map((value, i) => (
              <td key={headers[i + 1]} role="cell" data-heading={headers[i + 1]}>{value}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
