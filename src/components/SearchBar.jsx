import { FiSearch } from "react-icons/fi";

const SearchBar = ({
  value,
  onChange,
  onSubmit,
  placeholder = "Search movies...",
  ariaLabel = "Search movies",
  isLoading = false,
  buttonLabel = "Search",
  loadingLabel = "Searching...",
  className = "",
  inputClassName = "",
  buttonClassName = "",
}) => (
  <form onSubmit={onSubmit} role="search" className={className}>
    <FiSearch aria-hidden="true" className="ml-3 shrink-0 text-neutral-400" size={19} />
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      aria-label={ariaLabel}
      className={inputClassName}
    />
    <button
      type="submit"
      disabled={isLoading}
      className={buttonClassName}
    >
      {isLoading ? loadingLabel : buttonLabel}
    </button>
  </form>
);

export default SearchBar;