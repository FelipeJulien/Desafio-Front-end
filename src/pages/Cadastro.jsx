import React, { useState, useEffect } from 'react';
import { 
  TextField, Button, MenuItem, Box, Typography, Paper, Grid 
} from '@mui/material';
import { useApp } from '../context/AppContext';
import { useNavigate, useSearchParams } from 'react-router-dom';

const Cadastro = () => {
  const { grupos, saveProduto, produtos } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const productId = searchParams.get('id');

  const [form, setForm] = useState({
    nome: '',
    idGrupo: '',
    precoVenda: '',
    quantidadeEstoque: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (productId) {
      const produto = produtos.find(p => p.id === parseInt(productId));
      if (produto) {
        setForm({
          nome: produto.nome,
          idGrupo: produto.idGrupo,
          precoVenda: produto.precoVenda,
          quantidadeEstoque: produto.quantidadeEstoque
        });
      }
    }
  }, [productId, produtos]);

  const validate = () => {
    const newErrors = {};
    if (!form.nome || form.nome.trim() === '') newErrors.nome = 'O nome é obrigatório';
    if (!form.idGrupo) newErrors.idGrupo = 'O grupo é obrigatório';
    if (!form.precoVenda || form.precoVenda === '') newErrors.precoVenda = 'O preço de venda é obrigatório';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    const data = {
      ...form,
      id: productId ? parseInt(productId) : undefined,
      precoVenda: parseFloat(form.precoVenda),
      quantidadeEstoque: parseInt(form.quantidadeEstoque) || 0
    };

    const success = await saveProduto(data);
    
    if (success) {
      if (!productId) {
        setForm({ nome: '', idGrupo: '', precoVenda: '', quantidadeEstoque: '' });
      }
      navigate('/');
    }
  };

  return (
    <Box sx={{ p: 4, display: 'flex', justifyContent: 'center' }}>
      <Paper sx={{ p: 4, maxWidth: 600, width: '100%', boxShadow: 3 }}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', color: 'primary.main', textAlign: 'center' }}>
          {productId ? 'Editar Produto' : 'Cadastrar Novo Produto'}
        </Typography>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Nome do Produto"
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
                error={!!errors.nome}
                helperText={errors.nome}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                select
                label="Grupo/Categoria"
                value={form.idGrupo}
                onChange={(e) => setForm({ ...form, idGrupo: e.target.value })}
                error={!!errors.idGrupo}
                helperText={errors.idGrupo}
                required
              >
                {grupos.map(g => (
                  <MenuItem key={g.id} value={g.id}>
                    {g.nome}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Preço de Venda"
                type="number"
                value={form.precoVenda}
                onChange={(e) => setForm({ ...form, precoVenda: e.target.value })}
                error={!!errors.precoVenda}
                helperText={errors.precoVenda}
                required
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Quantidade em Estoque"
                type="number"
                value={form.quantidadeEstoque}
                onChange={(e) => setForm({ ...form, quantidadeEstoque: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <Button 
                type="submit" 
                variant="contained" 
                fullWidth 
                size="large" 
                sx={{ py: 1.5, fontWeight: 'bold' }}
              >
                {productId ? 'Atualizar Produto' : 'Gravar Produto'}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
};

export default Cadastro;