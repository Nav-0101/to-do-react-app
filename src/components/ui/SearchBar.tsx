import { ChangeEvent } from "react";
import { Search } from "lucide-react";
import { SearchBarProps } from "../../types/task";

export const SearchBar = ({ searchQuery, setSearchQuery }: SearchBarProps) => {
  return (
    <div className="search-input-wrapper">
      <div className="search-icon">
        <Search size={16} color="#034EA2" />
      </div>
      <input
        type="text"
        placeholder="Search tasks..."
        value={searchQuery}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setSearchQuery(e.target.value)
        }
        className="search-input"
      />
    </div>
  );
};
