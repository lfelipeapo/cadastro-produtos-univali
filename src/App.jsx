import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from './components/Sidebar';
import FormularioPage from './pages/FormularioPage';
import ListagemPage from './pages/ListagemPage';
import { ItemsProvider } from './context/ItemsContext';
import './App.css';

function App() {
  return (
    <ItemsProvider>
      <Router>
        <div className="flex min-h-screen bg-gray-50 mobile-layout">
          <Sidebar />
          <main className="flex-1 p-4 md:p-6 main-content fade-in">
            <Routes>
              <Route path="/" element={<ListagemPage />} />
              <Route path="/listagem" element={<ListagemPage />} />
              <Route path="/formulario" element={<FormularioPage />} />
              <Route path="/formulario/:id" element={<FormularioPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ItemsProvider>
  );
}

export default App;

