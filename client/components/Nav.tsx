import { Button } from "./Button";

type Props = { query: string; onSearch: (value: string) => void };

export function Nav({ query, onSearch }: Props) {
  return (
    <header>
      <input 
        type="search" 
        aria-label="Search dashboard sections" 
        placeholder="Search dashboard sections"
        value={query} 
        onChange={event => 
        onSearch(event.target.value)} 
      />
      <Button 
        variant="quiet" 
        disabled 
        aria-label="Notifications unavailable"
      >
        <svg 
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          aria-hidden="true"
        >
          <path d="M5 10a7 7 0 0 1 14 0v5l2 2H3l2-2zM10 20q2 3 4 0" />
        </svg>
      </Button>
      <span className="avatar" aria-label="Profile">S</span>
    </header>
  );
}
