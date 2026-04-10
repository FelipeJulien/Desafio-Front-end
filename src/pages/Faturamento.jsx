import React, { useState, useMemo } from 'react';
import { 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  TablePagination, TableSortLabel, TextField, Paper, Box, Typography, CircularProgress, Button, Dialog, DialogTitle, DialogContent, DialogActions, MenuItem, IconButton, Grid 
} from '@mui/material';
import { Add, Visibility } from '@mui/icons-material';
import { useApp } from '../context/AppContext';

const Faturamento = () => {
  const { vendas, loading, saveVenda, produtos } = useApp();
  
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [order, setOrder] = useState('asc');
  const [orderBy, setOrderBy] = useState('id');
  const [filter, setFilter] = useState('');

  const [openSaleModal, setOpenSaleModal] = useState(false);
  const [saleForm, setSaleForm] = useState({ data: '', valor: 0, items: [] });
  const [selectedProdId, setSelectedProdId] = useState('');
  const [prodQty, setProdQty] = useState(1);

  const [openDetailModal, setOpenDetailModal] = useState(false);
  const [selectedSale, setSelectedSale] = useState(null);

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const filteredVendas = useMemo(() => {
    return (vendas || []).filter(v => v && v.id && v.id.toString().includes(filter));
  }, [vendas, filter]);

  const sortedVendas = useMemo(() => {
    return [...filteredVendas].sort((a, b) => {
      const valA = a[orderBy] ?? '';
      const valB = b[orderBy] ?? '';
      if (valA < valB) return order === 'asc' ? -1 : 1;
      if (valA > valB) return order === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredVendas, order, orderBy]);

  const addProductToSale = () => {
    if (!selectedProdId) return;
    const produto = produtos.find(p => p.id === parseInt(selectedProdId));
    if (!produto) return;

    const newItem = {
      productId: produto.id,
      nome: produto.nome,
      quantidade: parseInt(prodQty),
      precoUnitario: produto.precoVenda,
      subtotal: produto.precoVenda * parseInt(prodQty)
    };

    const updatedItems = [...saleForm.items, newItem];
    const totalValue = updatedItems.reduce((acc, item) => acc + item.subtotal, 0);
    
    setSaleForm({ ...saleForm, items: updatedItems, valor: totalValue });
    setSelectedProdId('');
    setProdQty(1);
  };

  const handleSaveVenda = async () => {
    if (!saleForm.data || saleForm.items.length === 0) {
      return;
    }
    await saveVenda({
      data: saleForm.data,
      valor: saleForm.valor,
      items: saleForm.items
    });
    setOpenSaleModal(false);
    setSaleForm({ data: '', valor: 0, items: [] });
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
          Faturamento
        </Typography>
        <Button 
          variant="contained" 
          color="primary" 
          startIcon={<Add />} 
          onClick={() => setOpenSaleModal(true)}
        >
          Adicionar Venda
        </Button>
      </Box>
      <TextField 
        label="Buscar por Número do Pedido" 
        variant="outlined" 
        fullWidth 
        sx={{ mb: 4, bgcolor: 'background.paper' }}
        onChange={(e) => setFilter(e.target.value)}
      />
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: 'primary.main' }}>
            <TableRow>
              <TableCell sx={{ color: 'white' }}>
                <TableSortLabel 
                  active={orderBy === 'id'} 
                  direction={order} 
                  onClick={() => handleRequestSort('id')} 
                  sx={{ 
                    color: 'white',
                    textTransform: 'uppercase', 
                    fontWeight: 'bold',
                    '& .MuiTableSortLabel-icon': { color: 'white' },
                    '&.Mui-active': { color: 'white' },
                    '&:hover': { color: 'white' }
                  }}
                >
                  PEDIDO
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ color: 'white' }}>
                <TableSortLabel 
                  active={orderBy === 'data'} 
                  direction={order} 
                  onClick={() => handleRequestSort('data')} 
                  sx={{ 
                    color: 'white',
                    textTransform: 'uppercase', 
                    fontWeight: 'bold',
                    '& .MuiTableSortLabel-icon': { color: 'white' },
                    '&.Mui-active': { color: 'white' },
                    '&:hover': { color: 'white' }
                  }}
                >
                  DATA
                </TableSortLabel>
              </TableCell>
              <TableCell align="right" sx={{ color: 'white' }}>
                <TableSortLabel 
                  active={orderBy === 'valor'} 
                  direction={order} 
                  onClick={() => handleRequestSort('valor')} 
                  sx={{ 
                    color: 'white',
                    textTransform: 'uppercase', 
                    fontWeight: 'bold',
                    '& .MuiTableSortLabel-icon': { color: 'white' },
                    '&.Mui-active': { color: 'white' },
                    '&:hover': { color: 'white' }
                  }}
                >
                  VALOR
                </TableSortLabel>
              </TableCell>
              <TableCell align="center" sx={{ color: 'white', fontWeight: 'bold', textTransform: 'uppercase' }}>DETALHES</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedVendas.length > 0 ? (
              sortedVendas
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((v) => (
                  <TableRow key={v.id} hover>
                    <TableCell>{v.id}</TableCell>
                    <TableCell>{v.data}</TableCell>
                    <TableCell align="right">R$ {v.valor}</TableCell>
                    <TableCell align="center">
                      <IconButton color="primary" onClick={() => { setSelectedSale(v); setOpenDetailModal(true); }}>
                        <Visibility />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 3 }}>
                  Nenhum registro encontrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={sortedVendas.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
        />
      </TableContainer>

      <Dialog open={openSaleModal} onClose={() => setOpenSaleModal(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 'bold', color: 'primary.main' }}>
          Nova Venda
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 1 }}>
            <TextField 
              label="Data da Venda" 
              type="date" 
              fullWidth 
              InputLabelProps={{ shrink: true }}
              value={saleForm.data}
              onChange={(e) => setSaleForm({ ...saleForm, data: e.target.value })}
            />
            
            <Box sx={{ p: 2, border: '1px solid #ddd', borderRadius: 2, bgcolor: '#f9f9f9' }}>
              <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 'bold' }}>Adicionar Itens</Typography>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={5}>
                  <TextField 
                    select 
                    fullWidth 
                    label="Produto" 
                    value={selectedProdId}
                    onChange={(e) => setSelectedProdId(e.target.value)}
                  >
                    {produtos.map(p => (
                      <MenuItem key={p.id} value={p.id}>{p.nome}</MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid item xs={3}>
                  <TextField 
                    fullWidth 
                    type="number" 
                    label="Qtd" 
                    value={prodQty}
                    onChange={(e) => setProdQty(e.target.value)}
                  />
                </Grid>
                <Grid item xs={4}>
                  <Button fullWidth variant="contained" color="primary" onClick={addProductToSale}>
                    Adicionar
                  </Button>
                </Grid>
              </Grid>

              <Box sx={{ mt: 3 }}>
                <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 1 }}>Itens Selecionados:</Typography>
                {saleForm.items.map((item, index) => (
                  <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', mb: 0.5, borderBottom: '1px solid #eee', pb: 0.5 }}>
                    <span>{item.nome} (x{item.quantidade})</span>
                    <span>R$ {item.subtotal.toFixed(2)}</span>
                  </Box>
                ))}
                {saleForm.items.length === 0 && <Typography variant="caption" color="text.secondary">Nenhum item adicionado.</Typography>}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2, fontWeight: 'bold', fontSize: '1.1rem' }}>
                  <span>Total: R$ {saleForm.valor.toFixed(2)}</span>
                </Box>
              </Box>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenSaleModal(false)} color="inherit">Cancelar</Button>
          <Button onClick={handleSaveVenda} variant="contained" color="primary">Gravar Venda</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openDetailModal} onClose={() => setOpenDetailModal(false)} fullWidth maxWidth="xs">
        <DialogTitle sx={{ fontWeight: 'bold', color: 'primary.main' }}>
          Detalhes do Pedido #{selectedSale?.id}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" sx={{ mb: 1 }}><strong>Data:</strong> {selectedSale?.data}</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}><strong>Valor Total:</strong> R$ {selectedSale?.valor}</Typography>
            
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>Itens da Venda:</Typography>
            {selectedSale?.items && selectedSale.items.length > 0 ? (
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 'bold' }}>Item</TableCell>
                    <TableCell align="center" sx={{ fontWeight: 'bold' }}>Qtd</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>Subtotal</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {selectedSale.items.map((item, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{item.nome || 'Produto'}</TableCell>
                      <TableCell align="center">{item.quantidade}</TableCell>
                      <TableCell align="right">R$ {item.subtotal}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <Typography variant="caption" color="text.secondary">Nenhum item detalhado para esta venda.</Typography>
            )}
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenDetailModal(false)} variant="contained" color="primary">Fechar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Faturamento;