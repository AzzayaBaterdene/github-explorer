type ListProps<T> = {
  items: readonly T[];
  getKey: (item: T) => string | number;
  renderItem: (item: T) => React.ReactNode;
  empty?: React.ReactNode;
  className?: string;
};

export function List<T>({
  items,
  getKey,
  renderItem,
  empty = null,
  className,
}: ListProps<T>) {
  if (items.length === 0) {
    return <>{empty}</>;
  }
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={getKey(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}
