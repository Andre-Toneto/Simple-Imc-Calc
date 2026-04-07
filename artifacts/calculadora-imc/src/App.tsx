import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    document.title = "Calculadora de IMC";
  }, []);

  return (
    <div
      style={{
        margin: 0,
        padding: 0,
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <IMCCalculator />
    </div>
  );
}

function IMCCalculator() {
  function calcular() {
    const pesoInput = document.getElementById("peso") as HTMLInputElement;
    const alturaInput = document.getElementById("altura") as HTMLInputElement;
    const resultadoDiv = document.getElementById("resultado") as HTMLDivElement;
    const imcValor = document.getElementById("imc-valor") as HTMLSpanElement;
    const classificacao = document.getElementById("classificacao") as HTMLParagraphElement;
    const barra = document.getElementById("barra") as HTMLDivElement;

    const peso = parseFloat(pesoInput.value);
    const altura = parseFloat(alturaInput.value);

    if (!peso || !altura || peso <= 0 || altura <= 0) {
      alert("Por favor, insira valores válidos para peso e altura.");
      return;
    }

    const alturaM = altura / 100;
    const imc = peso / (alturaM * alturaM);
    const imcArredondado = imc.toFixed(1);

    let classe = "";
    let cor = "";
    let posicao = 0;

    if (imc < 18.5) {
      classe = "Abaixo do peso";
      cor = "#3b82f6";
      posicao = (imc / 18.5) * 25;
    } else if (imc < 25) {
      classe = "Peso normal";
      cor = "#22c55e";
      posicao = 25 + ((imc - 18.5) / 6.5) * 25;
    } else if (imc < 30) {
      classe = "Sobrepeso";
      cor = "#f59e0b";
      posicao = 50 + ((imc - 25) / 5) * 25;
    } else {
      classe = "Obesidade";
      cor = "#ef4444";
      posicao = Math.min(75 + ((imc - 30) / 10) * 25, 98);
    }

    imcValor.textContent = imcArredondado;
    classificacao.textContent = classe;
    classificacao.style.color = cor;
    imcValor.style.color = cor;
    barra.style.left = posicao + "%";
    barra.style.background = cor;
    barra.style.boxShadow = `0 0 10px ${cor}`;

    resultadoDiv.style.display = "block";
    resultadoDiv.style.animation = "none";
    void resultadoDiv.offsetHeight;
    resultadoDiv.style.animation = "fadeIn 0.4s ease";
  }

  function limpar() {
    (document.getElementById("peso") as HTMLInputElement).value = "";
    (document.getElementById("altura") as HTMLInputElement).value = "";
    (document.getElementById("resultado") as HTMLDivElement).style.display = "none";
  }

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { transform: translateX(-50%) scale(1); }
          50% { transform: translateX(-50%) scale(1.2); }
        }
        .card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 24px;
          padding: 40px;
          width: 100%;
          max-width: 420px;
          box-shadow: 0 25px 50px rgba(0,0,0,0.4);
        }
        h1 {
          color: #ffffff;
          font-size: 1.8rem;
          font-weight: 700;
          text-align: center;
          margin: 0 0 8px 0;
          letter-spacing: -0.5px;
        }
        .subtitulo {
          color: rgba(255,255,255,0.5);
          text-align: center;
          font-size: 0.9rem;
          margin: 0 0 32px 0;
        }
        label {
          display: block;
          color: rgba(255,255,255,0.7);
          font-size: 0.85rem;
          font-weight: 500;
          margin-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .input-wrapper {
          position: relative;
          margin-bottom: 20px;
        }
        input[type="number"] {
          width: 100%;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 12px;
          padding: 14px 50px 14px 18px;
          color: #ffffff;
          font-size: 1rem;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
          box-sizing: border-box;
          -moz-appearance: textfield;
        }
        input[type="number"]::-webkit-outer-spin-button,
        input[type="number"]::-webkit-inner-spin-button {
          -webkit-appearance: none;
        }
        input[type="number"]:focus {
          border-color: rgba(99,102,241,0.8);
          background: rgba(255,255,255,0.12);
        }
        input[type="number"]::placeholder {
          color: rgba(255,255,255,0.25);
        }
        .unidade {
          position: absolute;
          right: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(255,255,255,0.4);
          font-size: 0.85rem;
          font-weight: 600;
          pointer-events: none;
        }
        .btn-calcular {
          width: 100%;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          border: none;
          border-radius: 12px;
          padding: 15px;
          color: #fff;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          letter-spacing: 0.5px;
          transition: transform 0.15s, box-shadow 0.15s;
          margin-bottom: 12px;
        }
        .btn-calcular:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(99,102,241,0.4);
        }
        .btn-calcular:active {
          transform: translateY(0);
        }
        .btn-limpar {
          width: 100%;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 12px;
          padding: 13px;
          color: rgba(255,255,255,0.5);
          font-size: 0.9rem;
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s;
        }
        .btn-limpar:hover {
          border-color: rgba(255,255,255,0.35);
          color: rgba(255,255,255,0.8);
        }
        .resultado {
          margin-top: 28px;
          padding-top: 28px;
          border-top: 1px solid rgba(255,255,255,0.1);
        }
        .imc-numero {
          text-align: center;
          margin-bottom: 8px;
        }
        .imc-numero span {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1;
          transition: color 0.3s;
        }
        .imc-numero small {
          font-size: 0.9rem;
          color: rgba(255,255,255,0.4);
          display: block;
          margin-top: 4px;
        }
        .classificacao {
          text-align: center;
          font-size: 1.1rem;
          font-weight: 600;
          margin: 4px 0 24px;
          transition: color 0.3s;
        }
        .escala-wrap {
          margin-bottom: 20px;
        }
        .escala {
          position: relative;
          height: 8px;
          border-radius: 999px;
          background: linear-gradient(to right, #3b82f6 0%, #22c55e 33%, #f59e0b 66%, #ef4444 100%);
          margin-bottom: 6px;
        }
        .marcador {
          position: absolute;
          top: 50%;
          transform: translateX(-50%) translateY(-50%);
          width: 16px;
          height: 16px;
          border-radius: 50%;
          border: 3px solid #fff;
          transition: left 0.4s cubic-bezier(0.34,1.56,0.64,1), background 0.3s, box-shadow 0.3s;
          animation: pulse 1.5s ease infinite;
        }
        .escala-labels {
          display: flex;
          justify-content: space-between;
          color: rgba(255,255,255,0.35);
          font-size: 0.7rem;
        }
        .categorias {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }
        .categoria {
          background: rgba(255,255,255,0.05);
          border-radius: 10px;
          padding: 10px 12px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .categoria-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .categoria-texto {
          font-size: 0.75rem;
        }
        .categoria-nome {
          color: rgba(255,255,255,0.7);
          display: block;
        }
        .categoria-range {
          color: rgba(255,255,255,0.35);
          display: block;
          font-size: 0.7rem;
        }
      `}</style>

      <div className="card">
        <h1>Calculadora de IMC</h1>
        <p className="subtitulo">Índice de Massa Corporal</p>

        <div className="input-wrapper">
          <label htmlFor="peso">Peso</label>
          <input
            type="number"
            id="peso"
            placeholder="Ex: 70"
            min="1"
            max="500"
            step="0.1"
          />
          <span className="unidade">kg</span>
        </div>

        <div className="input-wrapper">
          <label htmlFor="altura">Altura</label>
          <input
            type="number"
            id="altura"
            placeholder="Ex: 175"
            min="50"
            max="300"
            step="1"
          />
          <span className="unidade">cm</span>
        </div>

        <button className="btn-calcular" onClick={calcular}>
          Calcular IMC
        </button>
        <button className="btn-limpar" onClick={limpar}>
          Limpar
        </button>

        <div id="resultado" className="resultado" style={{ display: "none" }}>
          <div className="imc-numero">
            <span id="imc-valor">—</span>
            <small>kg/m²</small>
          </div>
          <p id="classificacao" className="classificacao">—</p>

          <div className="escala-wrap">
            <div className="escala">
              <div id="barra" className="marcador" style={{ left: "0%" }} />
            </div>
            <div className="escala-labels">
              <span>Abaixo</span>
              <span>Normal</span>
              <span>Sobre</span>
              <span>Obeso</span>
            </div>
          </div>

          <div className="categorias">
            <div className="categoria">
              <div className="categoria-dot" style={{ background: "#3b82f6" }} />
              <div className="categoria-texto">
                <span className="categoria-nome">Abaixo do peso</span>
                <span className="categoria-range">&lt; 18,5</span>
              </div>
            </div>
            <div className="categoria">
              <div className="categoria-dot" style={{ background: "#22c55e" }} />
              <div className="categoria-texto">
                <span className="categoria-nome">Peso normal</span>
                <span className="categoria-range">18,5 – 24,9</span>
              </div>
            </div>
            <div className="categoria">
              <div className="categoria-dot" style={{ background: "#f59e0b" }} />
              <div className="categoria-texto">
                <span className="categoria-nome">Sobrepeso</span>
                <span className="categoria-range">25,0 – 29,9</span>
              </div>
            </div>
            <div className="categoria">
              <div className="categoria-dot" style={{ background: "#ef4444" }} />
              <div className="categoria-texto">
                <span className="categoria-nome">Obesidade</span>
                <span className="categoria-range">≥ 30,0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
