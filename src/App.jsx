import { Routes, Route } from 'react-router-dom'
import Layout from './pages/Layout/layout'
import './App.css'

import Carrinho from './pages/Carrinho/Carrinho'
import Contato from './pages/Contato/Contato'
import Home from './pages/Home/home'
import Lancamentos from './pages/Lancamentos/lancamentos'
import Liquidacao from './pages/Liquidacao/liquidacao'
import Loja from './pages/Loja/loja'
import Novidade from './pages/Novidade/novidade'
import Quemsomos from './pages/Quem-somos/Quem-somos'
function App() {

  return (
    <>
      <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Home />} />
        <Route path='loja' element={<Loja />} />
        <Route path='lancamentos' element={<Lancamentos />} />
        <Route path='liquidacao' element={<Liquidacao />} />
        <Route path='novidades' element={<Novidade />} />
        <Route path='quem-somos' element={<Quemsomos />} />
        <Route path='contato' element={<Contato />} />
        <Route path='carrinho' element={<Carrinho />} />
      </Route>
    </Routes>
    </>
  )
}

export default App
