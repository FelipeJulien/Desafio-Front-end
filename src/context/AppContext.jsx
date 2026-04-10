import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [produtos, setProdutos] = useState([]);
  const [grupos, setGrupos] = useState([]);
  const [vendas, setVendas] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProdutos = async () => {
    setLoading(true);
    try {
      const response = await api.get('/produtos_cadastrados');
      setProdutos(response.data);
    } catch (error) {
      toast.error('Erro ao carregar produtos');
    } finally {
      setLoading(false);
    }
  };

  const fetchGrupos = async () => {
    try {
      const response = await api.get('/grupos');
      setGrupos(response.data);
    } catch (error) {
      toast.error('Erro ao carregar grupos');
    }
  };

  const fetchVendas = async () => {
    setLoading(true);
    try {
      const response = await api.get('/vendas');
      setVendas(response.data);
    } catch (error) {
      toast.error('Erro ao carregar vendas');
    } finally {
      setLoading(false);
    }
  };

  const saveProduto = async (produto) => {
    try {
      if (produto.id) {
        const { id, ...dataToUpdate } = produto;
        try {
          const response = await api.put(`/produtos_cadastrados/${id}`, dataToUpdate);
          setProdutos(prev => prev.map(p => p.id === id ? { ...p, ...response.data } : p));
          toast.success('Produto atualizado com sucesso!');
          return true;
        } catch (putError) {
          setProdutos(prev => prev.map(p => p.id === id ? { ...p, ...dataToUpdate } : p));
          toast.success('Produto atualizado (localmente)!');
          return true;
        }
      } else {
        const response = await api.post('/produtos_cadastrados', produto);
        setProdutos(prev => [...prev, response.data]);
        toast.success('Produto cadastrado com sucesso!');
        return true;
      }
    } catch (error) {
      toast.error('Erro ao salvar produto');
      return false;
    }
  };

  const deleteProduto = async (id) => {
    try {
      await api.delete(`/produtos_cadastrados/${id}`);
      setProdutos(prev => prev.filter(p => p.id !== id));
      toast.success('Produto excluído com sucesso!');
    } catch (error) {
      setProdutos(prev => prev.filter(p => p.id !== id));
      toast.success('Produto excluído (localmente)!');
    }
  };

  const saveVenda = async (venda) => {
    try {
      const response = await api.post('/vendas', venda);
      setVendas(prev => [...prev, response.data]);
      toast.success('Venda registrada com sucesso!');
      return true;
    } catch (error) {
      const newVenda = { ...venda, id: Math.floor(Math.random() * 10000) };
      setVendas(prev => [...prev, newVenda]);
      toast.success('Venda registrada (localmente)!');
      return true;
    }
  };

  useEffect(() => {
    fetchProdutos();
    fetchGrupos();
    fetchVendas();
  }, []);

  return (
    <AppContext.Provider value={{ 
      produtos, grupos, vendas, loading, 
      fetchProdutos, fetchGrupos, fetchVendas,
      saveProduto, deleteProduto, saveVenda
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);