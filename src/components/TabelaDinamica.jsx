import { useState } from 'react'
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, TextField,
  IconButton, TablePagination
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward'
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward'

function TabelaDinamica({ dados, colunas, onEditar, onDeletar, colunasFilho }) {

  const [filtro, setFiltro] = useState('')
  const [ordenacao, setOrdenacao] = useState({ coluna: null, direcao: 'asc' })
  const [pagina, setPagina] = useState(0)
  const [itensPorPagina, setItensPorPagina] = useState(5)