import React from 'react';

interface Props {
  query: string;
  onChange: (v: string) => void;
}
const SearchBar: React.FC<Props> = ({ query, onChange }) => {
  const onSubmit = (e: React.FormEvent) => e.preventDefault();

  return (
    <form className="tienda-searchbar" onSubmit={onSubmit} role="search">
      <input
        type="search"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Busca los mejores productos y marcas :)"
        aria-label="Buscar productos"
      />
      <button type="submit" aria-label="Buscar">🔍</button>
    </form>
  );
};
export default SearchBar;
