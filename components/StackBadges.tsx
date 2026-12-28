export default function StackBadges({ items }: { items: string[] }) {
  return (
    <ul className="stackBadges">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
