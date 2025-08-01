import { Link } from 'react-router-dom'

function Loja() {
  return (
    <div>
      <h2>Seção Loja</h2>
      <ul>
        <li><Link to="../">Mochilas</Link></li>
        <li><Link to="">Mochilas de Carga</Link></li>
        <li><Link to="">Mochilas de Viagem</Link></li>
      </ul>
    </div>
  )
}

export default Loja