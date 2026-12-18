export function Stat({
  number,
  label,
  tone = '',
}: {
  number: string;
  label: string;
  tone?: string;
}) {
  return (
    <div className={'stat ' + tone}>
      <strong>{number}</strong>
      <span>{label}</span>
    </div>
  );
}
