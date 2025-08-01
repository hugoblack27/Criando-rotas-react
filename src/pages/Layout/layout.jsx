import { Link, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div>
      <header>
        <h1>PLANEJE SUA PRÓXIMA AVENTURA</h1>
        <nav>
          <Link to="/">Home</Link> | 
          <Link to="/loja">Loja</Link> | 
          <Link to="/lancamentos">Lançamentos</Link> | 
          <Link to="/liquidacao">Liquidação</Link> | 
          <Link to="/novidades">Novidades</Link> | 
          <Link to="/quem-somos">Quem Somos</Link> | 
          <Link to="/contato">Contato</Link> | 
          <Link to="/carrinho">Carrinho</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout