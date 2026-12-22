export default function Stats({ stats }) {
  const items = [
    { label: 'Total pets', value: stats.total, icon: '🐾' },
    { label: 'Available', value: stats.available, icon: '💚' },
    { label: 'Adopted', value: stats.adopted, icon: '🏡' }
  ];

  return (
    <section className="stats-grid" aria-label="Pet statistics">
      {items.map((item) => (
        <article className="stat-card" key={item.label}>
          <span className="stat-icon">{item.icon}</span>
          <div>
            <p className="stat-label">{item.label}</p>
            <p className="stat-value">{stats[item.label === 'Total pets' ? 'total' : item.label.toLowerCase()]}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
