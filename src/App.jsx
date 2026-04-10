import { Box } from '@mui/material'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Header from './components/Header'
import Produtos from './pages/Produtos'
import Faturamento from './pages/Faturamento'
import Cadastro from './pages/Cadastro'

function App() {
  return (
    <BrowserRouter>
      <Box sx={{ minHeight: '100vh', backgroundColor: '#f4f7fa' }}>
        <Header />
        <Box sx={{ mt: 10, pb: 4 }}>
          <Routes>
            <Route path="/" element={<Produtos />} />
            <Route path="/faturamento" element={<Faturamento />} />
            <Route path="/cadastro" element={<Cadastro />} />
          </Routes>
        </Box>
      </Box>
      <ToastContainer position="bottom-right" />
    </BrowserRouter>
  )
}
export default App