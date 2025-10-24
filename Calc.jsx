import { useState } from "react";
import carro from "../assets/carro.png";

export default function Calc() {
  const [valor, setValor] = useState("");
  const [desconto, setDesconto] = useState("");
  const [parcelas, setParcelas] = useState("");
  const [resultado, setResultado] = useState(null);

  function calcular() {
    if (!valor || !parcelas) {
      alert("Preencha todos os campos corretamente!");
      return;
    }
    const calc = (valor - desconto) / parcelas;
    setResultado(calc.toFixed(2));
  }

  return (
    <main className="calc-page">
      <section className="calc-card">
        <div className="calc-img">
          <img src={carro} alt="Carro" />
        </div>

        <div className="calc-info">
          <h4>INFORMAÇÕES</h4>

          <label>VALOR DO CARRO</label>
          <input
            type="number"
            placeholder="0,00"
            value={valor}
            onChange={(e) => setValor(Number(e.target.value))}
          />

          <label>DESCONTO</label>
          <input
            type="number"
            placeholder="0,00"
            value={desconto}
            onChange={(e) => setDesconto(Number(e.target.value))}
          />

          <label>QUANTIDADE DE PARCELAS</label>
          <input
            type="number"
            placeholder="0"
            value={parcelas}
            onChange={(e) => setParcelas(Number(e.target.value))}
          />

          <button onClick={calcular}>CALCULAR</button>

          <p>
            PARCELAS DE R$ {resultado ? resultado : "0,00"}
          </p>
        </div>
      </section>
    </main>
  );
}
