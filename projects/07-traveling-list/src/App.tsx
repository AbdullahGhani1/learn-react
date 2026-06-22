import { useState } from 'react';
import './App.css';

interface Item {
   id: number;
   description: string;
   quantity: number;
   packed: boolean;
}
const initialItems: Item[] = [
   { id: 1, description: 'Passports', quantity: 2, packed: true },
   { id: 2, description: 'Socks', quantity: 12, packed: false },
   { id: 3, description: 'Charger', quantity: 1, packed: false },
];

function App() {
   return (
      <div className="app">
         <Logo />
         <Form />
         <PackingList />
         <Stats />
      </div>
   );
}

export default App;

const Logo = () => {
   return (
      <div className="logo">
         <h1>🏝️Far Away🧳</h1>
      </div>
   );
};

const Form = () => {
   const [description, setDescription] = useState<string>('     s');
   const [quantity, setQuantity] = useState<number>(1);
   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const newItem: Item = {
         description,
         quantity,
         packed: false,
         id: Date.now(),
      };
      console.log(newItem);
   };
   return (
      <form className="add-form" onSubmit={handleSubmit}>
         <h3>What do you need for your 😍 trip? </h3>
         <select
            value={quantity}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
               setQuantity(Number(e.target.value))
            }
         >
            {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
               <option key={num} value={num}>
                  {num}
               </option>
            ))}
         </select>
         <input
            type="text"
            placeholder="Item..."
            value={description}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
               setDescription(e.target.value)
            }
         />
         <button type="submit">Add</button>
      </form>
   );
};
const PackingList = () => {
   return (
      <div className="list">
         <ul>
            {initialItems.map((item) => (
               <Item item={item} key={item.id} />
            ))}
         </ul>
      </div>
   );
};

const Item = ({ item }: { item: Item }) => {
   return (
      <li>
         <span style={item.packed ? { textDecoration: 'line-through' } : {}}>
            {item.quantity} {item.description}
         </span>
         <button>❌</button>
      </li>
   );
};

const Stats = () => {
   return (
      <footer className="stats">
         <em>
            🧳 You have x items in your list, and you already packed x (x%)
         </em>
      </footer>
   );
};
