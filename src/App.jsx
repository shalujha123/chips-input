import React, { useState } from 'react';

const App = () => {
  const [val, setVal] = useState('');
  const [items, setItems] = useState([]);

  function handleAdd(e) {
    if (e.key === 'Enter' && val.trim() !== '') {
      const newItem = {
        id: Date.now(),
        name: val,
      };
      setItems((prev) => [...prev, newItem]);
      setVal('');
    }
  }

  function handleDel(id) {
    const delItem = items.filter((item) => item.id !== id);
    setItems(delItem);
  }

  return (
    <div>
      <h2>Chips Input</h2>
      <input
        type="text"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={handleAdd}
      />

      <div className="chips-wrapper">
        {items.map((item) => (
          <div key={item.id}>
            {item.name}{" "}{" "}{" "}
            <button onClick={() => handleDel(item.id)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
