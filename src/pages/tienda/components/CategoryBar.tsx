import React from 'react';

interface Props {
  categories: string[];
  active: string;
  onChange: (cat: string) => void;
}
const CategoryBar: React.FC<Props> = ({ categories, active, onChange }) => {
  return (
    <nav className="tienda-cats" aria-label="Categorías">
      <ul>
        {categories.map((cat) => (
          <li key={cat}>
            <button
              type="button"
              className={`tienda-cat-pill${active === cat ? ' active' : ''}`}
              onClick={() => onChange(cat)}
            >
              {cat}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};
export default CategoryBar;
