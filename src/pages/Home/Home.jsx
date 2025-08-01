import { BrowserRouter, Routes, Route } from "react-router-dom";

import Carrinho from "../Carrinho/Carrinho";
import Contato from "../Contato/Contato";
import Loja from "../Loja/loja";
import Liquidacao from "../Liquidacao/liquidacao";
import Lancamentos from "../Lancamentos/lancamentos";
import Quemsomos from "../Quem-somos/Quem-somos";
import Novidade from "../Novidade/novidade";
import Layout from "../Layout/layout";
function Home() {
  return (
    <div>
      <Routes>
        <Route element={<Loja />} />
        <Route path="carrinho" element={<Carrinho />} />
        <Route path="contato" element={<Contato />} />
        <Route path="liquidacao" element={<Liquidacao />} />
        <Route path="lancamentos" element={<Lancamentos />} />
        <Route path="quem-somos" element={<Quemsomos />} />
        <Route path="novidade" element={<Novidade />} />
      </Routes>
    </div>
  );
}

export default Home;
