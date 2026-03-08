import { useState } from 'react';

interface ListGroupProps {
   items: string[];
   heading: string;
   onSelectedItem: (item: string) => void;
}
function ListGroup({ items, heading, onSelectedItem }: ListGroupProps) {
   const [selectedCity, setSelectedCity] = useState(-1);
   const [search, setSearch] = useState('');
   const filtered = items.filter((item) =>
      item.toLowerCase().includes(search.toLowerCase())
   );
   return (
      <section className="list-section">
         <div className="list-header">
            <h2 className="list-heading">{heading}</h2>
            <span className="list-badge">{filtered.length}</span>
         </div>
         <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input
               className="search-input"
               placeholder="Filter cities..."
               value={search}
               onChange={(e) => setSearch(e.target.value)}
            />
         </div>
         {filtered.length === 0 ? (
            <p className="empty-state">No cities match "{search}"</p>
         ) : (
            <ul className="city-list">
               {filtered.map((item, index) => (
                  <li
                     key={item}
                     className={`city-item ${selectedCity === index ? 'city-item--active' : ''}`}
                     onClick={() => {
                        setSelectedCity(index);
                        onSelectedItem(item);
                     }}
                  >
                     <span className="city-index">
                        {String(index + 1).padStart(2, '0')}
                     </span>
                     <span className="city-name">{item}</span>
                     {selectedCity === index && (
                        <span className="city-check">✓</span>
                     )}
                  </li>
               ))}
            </ul>
         )}
      </section>
   );
}
export default ListGroup;
