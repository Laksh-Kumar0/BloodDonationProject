interface StatsCardProps {
  label: string;
  value: string | number;
  helper?: string;
}

const StatsCard = ({ label, value, helper }: StatsCardProps) => (
  <div className="card stats-card">
    <p className="stats-card__label">{label}</p>
    <h3>{value}</h3>
    {helper ? <small>{helper}</small> : null}
  </div>
);

export default StatsCard;

