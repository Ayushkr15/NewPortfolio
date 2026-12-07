export function TechTags({ items }: { items: readonly string[] }) {
  return (
    <ul className="project-tags" role="list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
