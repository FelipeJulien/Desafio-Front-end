import React, { useState, useMemo } from 'react';
import { 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  TablePagination, TableSortLabel, TextField, Paper, IconButton, Box, CircularProgress, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions 
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Produtos = () => {
  const { produtos, grupos, deleteProduto, loading } = useApp();
  const navigate = useNavigate();
  
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [order, setOrder] = useState('asc');
  const [orderBy, setOrderBy] = useState('nome');
  const [filter, setFilter] = useState('');

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const filteredProducts = useMemo(() => {
    return produtos.filter(p => {
      const grupoNome = grupos.find(g => g.id === p.idGrupo)?.nome || '';
      return p.nome.toLowerCase().includes(filter.toLowerCase()) || 
             grupoNome.toLowerCase().includes(filter.toLowerCase());
    });
  }, [produtos, grupos, filter]);

  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      let valA, valB;
      if (orderBy === 'grupo') {
        valA = grupos.find(g => g.id === a.idGrupo)?.nome || '';
        valB = grupos.find(g => g.id === b.idGrupo)?.nome || '';
      } else if (orderBy === 'preco') {
        valA = a.precoVenda;
        valB = b.precoVenda;
      } else if (orderBy === 'quantidade') {
        valA = a.quantidadeEstoque;
        valB = b.quantidadeEstoque;
      } else {
        valA = a[orderBy];
        valB = b[orderBy];
      }
      if (valA < valB) return order === 'asc' ? -1 : 1;
      if (valA > valB) return order === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredProducts, order, orderBy, grupos]);

  const handleEdit = (id) => {
    navigate(`/cadastro?id=${id}`);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <CircularProgress color="primary" />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
          Produtos Cadastrados
        </Typography>
        <Button 
          variant="contained" 
          color="primary" 
          startIcon={<Add />} 
          onClick={() => navigate('/cadastro')}
        >
          Novo Produto
        </Button>
      </Box>
      <TextField 
        label="Filtrar por Nome ou Grupo" 
        variant="outlined" 
        fullWidth 
        sx={{ mb: 4, bgcolor: 'background.paper' }}
        onChange={(e) => setFilter(e.target.value)}
      />
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: 'primary.main' }}>
            <TableRow>
              <TableCell sx={{ 
                color: 'white', 
                backgroundColor: orderBy === 'nome' ? 'rgba(255,255,255,0.15)' : 'transparent',
                transition: 'background-color 0.3s'
              }}>
                <TableSortLabel 
                  active={orderBy === 'nome'} 
                  direction={order} 
                  onClick={() => handleRequestSort('nome')} 
                  sx={{ 
                    color: 'white',
                    textTransform: 'uppercase', 
                    fontWeight: 'bold',
                    '& .MuiTableSortLabel-icon': { color: 'white' },
                    '&.Mui-active': { color: 'white' },
                    '&:hover': { color: 'white' }
                  }}
                >
                  NOME
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ 
                color: 'white', 
                backgroundColor: orderBy === 'grupo' ? 'rgba(255,255,255,0.15)' : 'transparent',
                transition: 'background-color 0.3s'
              }}>
                <TableSortLabel 
                  active={orderBy === 'grupo'} 
                  direction={order} 
                  onClick={() => handleRequestSort('grupo')} 
                  sx={{ 
                    color: 'white',
                    textTransform: 'uppercase', 
                    fontWeight: 'bold',
                    '& .MuiTableSortLabel-icon': { color: 'white' },
                    '&.Mui-active': { color: 'white' },
                    '&:hover': { color: 'white' }
                  }}
                >
                  GRUPO
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ 
                color: 'white', 
                backgroundColor: orderBy === 'preco' ? 'rgba(255,255,255,0.15)' : 'transparent',
                transition: 'background-color 0.3s'
              }}>
                <TableSortLabel 
                  active={orderBy === 'preco'} 
                  direction={order} 
                  onClick={() => handleRequestSort('preco')} 
                  sx={{ 
                    color: 'white',
                    textTransform: 'uppercase', 
                    fontWeight: 'bold',
                    '& .MuiTableSortLabel-icon': { color: 'white' },
                    '&.Mui-active': { color: 'white' },
                    '&:hover': { color: 'white' }
                  }}
                >
                  PREÇO
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ 
                color: 'white', 
                backgroundColor: orderBy === 'quantidade' ? 'rgba(255,255,255,0.15)' : 'transparent',
                transition: 'background-color 0.3s'
              }}>
                <TableSortLabel 
                  active={orderBy === 'quantidade'} 
                  direction={order} 
                  onClick={() => handleRequestSort('quantidade')} 
                  sx={{ 
                    color: 'white',
                    textTransform: 'uppercase', 
                    fontWeight: 'bold',
                    '& .MuiTableSortLabel-icon': { color: 'white' },
                    '&.Mui-active': { color: 'white' },
                    '&:hover': { color: 'white' }
                  }}
                >
                  QUANTIDADE
                </TableSortLabel>
              </TableCell>
              <TableCell align="right" sx={{ color: 'white', fontWeight: 'bold', textTransform: 'uppercase' }}>AÇÕES</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedProducts
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((p) => (
                <TableRow key={p.id} hover>
                  <TableCell>{p.nome}</TableCell>
                  <TableCell>{grupos.find(g => g.id === p.idGrupo)?.nome}</TableCell>
                  <TableCell>R$ {p.precoVenda}</TableCell>
                  <TableCell>{p.quantidadeEstoque}</TableCell>
                  <TableCell align="right">
                    <IconButton onClick={() => handleEdit(p.id)} color="primary">
                      <Edit />
                    </IconButton>
                    <IconButton onClick={() => deleteProduto(p.id)} color="error">
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={sortedProducts.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
        />
      </TableContainer>
    </Box>
  );
};

export default Produtos;