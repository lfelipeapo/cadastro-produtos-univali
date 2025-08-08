import { createContext, useContext, useState, useEffect } from 'react';

const ItemsContext = createContext();

export const useItems = () => {
  const context = useContext(ItemsContext);
  if (!context) {
    throw new Error('useItems deve ser usado dentro de um ItemsProvider');
  }
  return context;
};

export const ItemsProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  // Carregar itens do localStorage na inicialização
  useEffect(() => {
    const savedItems = localStorage.getItem('cadastro-itens');
    if (savedItems) {
      try {
        setItems(JSON.parse(savedItems));
      } catch (error) {
        console.error('Erro ao carregar itens do localStorage:', error);
        setItems([]);
      }
    }
  }, []);

  // Salvar itens no localStorage sempre que a lista mudar
  useEffect(() => {
    localStorage.setItem('cadastro-itens', JSON.stringify(items));
  }, [items]);

  const addItem = (item) => {
    const newItem = {
      ...item,
      id: Date.now().toString(), // ID único baseado em timestamp
    };
    setItems(prev => [...prev, newItem]);
    return newItem;
  };

  const updateItem = (id, updatedItem) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...updatedItem, id } : item
    ));
  };

  const deleteItem = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const getItem = (id) => {
    return items.find(item => item.id === id);
  };

  const value = {
    items,
    addItem,
    updateItem,
    deleteItem,
    getItem,
  };

  return (
    <ItemsContext.Provider value={value}>
      {children}
    </ItemsContext.Provider>
  );
};

