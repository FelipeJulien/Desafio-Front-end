import React from 'react';
import { AppBar, Toolbar, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <AppBar position="fixed" sx={{ backgroundColor: '#003a70', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', borderRadius: 0 }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box 
          component={Link} 
          to="/"
          sx={{ 
            display: 'flex', 
            alignItems: 'center',
            textDecoration: 'none',
            cursor: 'pointer',
            backgroundColor: '#ffffff',
            padding: '4px 12px',
            borderRadius: '8px',
            transition: 'all 0.3s ease',
            '&:hover': {
              opacity: 0.9,
              transform: 'scale(1.02)'
            }
          }}
        >
          <img 
            src="/Logomarca Sifat 2019 - Azul Horizontal.d7a15d6de4677465048e.png" 
            alt="Logo Grupo SIFAT" 
            style={{ height: '35px', width: 'auto', objectFit: 'contain' }}
          />
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button color="inherit" component={Link} to="/" sx={{ mx: 1 }}>
            Produtos
          </Button>
          <Button color="inherit" component={Link} to="/faturamento" sx={{ mx: 1 }}>
            Faturamento
          </Button>
          <Button 
            variant="contained" 
            color="secondary" 
            component={Link} 
            to="/cadastro" 
            sx={{ ml: 1, color: '#003a70', fontWeight: 'bold' }}
          >
            Cadastrar
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;