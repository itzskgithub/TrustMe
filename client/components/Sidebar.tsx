import { Button } from "./Button";

type Props = {
  items: readonly string[];
  active: string;
  onSelect: (label: string) => void;
};

export function Sidebar({ items, active, onSelect }: Props) {
  return (
    <aside>
      <strong className="brand">
        <span aria-hidden="true">
          T
        </span>
        TrustMe
      </strong>
      <nav aria-label="Dashboard">
        {items.map(label => (
          <Button 
            key={label} 
            variant="quiet" 
            aria-current={active === label ? "page" : undefined}
            onClick={() => onSelect(label)}>{label}
          </Button>
        ))}
      </nav>
    </aside>
  );
}
