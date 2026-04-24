import React, { useState } from "react";

export default function App() {
  const [etapa, setEtapa] = useState(1);
  const [resposta, setResposta] = useState("");
  const [botaoStyle, setBotaoStyle] = useState({
    top: "0px",
    left: "0px",
  });

  function fugirBotao() {
    const top = Math.random() * 250;
    const left = Math.random() * 400;

    setBotaoStyle({
      top: `${top}px`,
      left: `${left}px`,
    });
  }

  return (
    <div className="app">

      <div className="backgroundGlow"></div>

      <div className="container">

        {etapa === 1 && (
          <>
            <div className="tag">
              experiência emocional interativa
            </div>

            <h1>
              Para a maior hater de São Paulo e fã da Marina Sena
            </h1>

            <p className="descricao">
              Uma decisão importante precisa ser tomada.
            </p>

            <div className="bloco">
              <h2>🌾 Você largaria a roça...</h2>

              <img
                src="https://i.postimg.cc/Bv4QvcFD/Screenshot-2026-04-24-181800.png"
                className="imagem"
              />

              <h2>🏙️ ...para morar em São Paulo comigo?</h2>

              <img
                src="https://images.unsplash.com/photo-1543059080-f9b1272213d5?w=1200"
                className="imagem"
              />

              <div className="buttons">
                <button
                  className="btn secondary"
                  onClick={() =>
                    alert(
                      "Mas em São Paulo existe Sabrina Carpenter. Pense nisso."
                    )
                  }
                >
                  Aqui tem água de graça
                </button>

                <button
                  className="btn primary"
                  onClick={() => setEtapa(2)}
                >
                  Sim, sem pensar duas vezes
                </button>
              </div>
            </div>
          </>
        )}

        {etapa === 2 && (
          <>
            <h1>🐈 Pergunta importante</h1>

            <div className="card">
              <h2>Você seria mãe do Trufado?</h2>

              <div className="emoji">🐈‍⬛</div>

              <div className="buttons">
                <button
                  className="btn disabled"
                  onClick={() =>
                    alert("Opção indisponível.")
                  }
                >
                  Não
                </button>

                <button
                  className="btn primary"
                  onClick={() => setEtapa(3)}
                >
                  Sim, deixarei de ser pai ausente
                </button>
              </div>
            </div>
          </>
        )}

        {etapa === 3 && (
          <>
            <h1>🖤 Quiz do nosso relacionamento</h1>

            <p className="descricao">
              Apenas pessoas especiais conseguem acertar.
            </p>

            <button
              className="btn primary"
              onClick={() => setEtapa(4)}
            >
              Estou pronta
            </button>
          </>
        )}

        {etapa === 4 && (
          <>
            <h1>Pergunta 1</h1>

            <div className="card">
              <h2>Onde nos conhecemos?</h2>

              <div className="quiz">
                <button
                  className="alternativa"
                  onClick={() =>
                    setResposta(
                      "✅ Sim. Foi quando finalmente conversamos de verdade."
                    )
                  }
                >
                  A) No Riviera Bar
                </button>

                <button
                  className="alternativa"
                  onClick={() =>
                    setResposta(
                      "❌ Ainda existia timidez demais naquele momento."
                    )
                  }
                >
                  B) No lámen da Liberdade
                </button>

                <button
                  className="alternativa"
                  onClick={() =>
                    setResposta(
                      "❌ Jamais que eu pisaria nesse show."
                    )
                  }
                >
                  C) No show da Sabrina
                </button>
              </div>

              {resposta && (
                <>
                  <p className="resposta">{resposta}</p>

                  <button
                    className="next"
                    onClick={() => {
                      setResposta("");
                      setEtapa(5);
                    }}
                  >
                    →
                  </button>
                </>
              )}
            </div>
          </>
        )}

        {etapa === 5 && (
          <>
            <h1>Pergunta 2</h1>

            <div className="card">
              <h2>Qual seria o nosso date perfeito?</h2>

              <div className="quiz">

                <button
                  className="alternativa"
                  onClick={() =>
                    setResposta(
                      "❌ Talvez um primeiro encontro. Mas não o perfeito."
                    )
                  }
                >
                  A) Só Track Boa
                </button>

                <button
                  className="alternativa"
                  onClick={() =>
                    setResposta(
                      "❌ Para andar de metrô? Jamais."
                    )
                  }
                >
                  B) Com a Aika e o João
                </button>

                <button
                  className="alternativa"
                  onClick={() =>
                    setResposta(
                      "✅ Sim. Não existiria nada melhor."
                    )
                  }
                >
                  C) Em casa vendo filme com o Trufado
                </button>

              </div>

              {resposta && (
                <>
                  <p className="resposta">{resposta}</p>

                  <button
                    className="next"
                    onClick={() => {
                      setResposta("");
                      setEtapa(6);
                    }}
                  >
                    →
                  </button>
                </>
              )}
            </div>
          </>
        )}

        {etapa === 6 && (
          <>
            <h1>Última pergunta</h1>

            <div className="card">
              <h2>
                Só consegui pensar nessas perguntas...
                <br />
                Então responda:
              </h2>

              <p className="bigQuestion">
                Você namoraria comigo?
              </p>

              <div className="buttons finalArea">

                <button
                  className="btn fuga"
                  onMouseEnter={fugirBotao}
                  style={botaoStyle}
                >
                  Não
                </button>

                <button
                  className="btn primary"
                  onClick={() => setEtapa(7)}
                >
                  É o meu maior sonho
                </button>

              </div>
            </div>
          </>
        )}

        {etapa === 7 && (
          <>
            <h1>🖤 Ufa... a amarração deu certo.</h1>

            <div className="ritual">
              🐓 🐸
            </div>

            <p className="finalText">
              Agora não existe mais escapatória.
            </p>
          </>
        )}

      </div>

      <style>{`

        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family: Inter, sans-serif;
        }

        body{
          overflow-x:hidden;
        }

        .app{
          min-height:100vh;
          background:#050505;
          color:white;
          display:flex;
          justify-content:center;
          align-items:center;
          padding:40px 20px;
          position:relative;
        }

        .backgroundGlow{
          position:fixed;
          width:700px;
          height:700px;
          background:radial-gradient(circle, rgba(255,255,255,0.08), transparent 70%);
          filter:blur(40px);
        }

        .container{
          width:100%;
          max-width:850px;
          background:rgba(18,18,18,0.92);
          border:1px solid rgba(255,255,255,0.08);
          border-radius:32px;
          padding:50px;
          backdrop-filter:blur(12px);
          box-shadow:0 0 40px rgba(255,255,255,0.05);
          position:relative;
          z-index:2;
        }

        .tag{
          display:inline-block;
          padding:8px 16px;
          border-radius:999px;
          background:#111;
          border:1px solid #333;
          color:#aaa;
          margin-bottom:20px;
          font-size:0.85rem;
          letter-spacing:1px;
          text-transform:uppercase;
        }

        h1{
          font-size:3rem;
          line-height:1.1;
          margin-bottom:20px;
        }

        h2{
          font-size:1.5rem;
          margin-bottom:20px;
          color:#ddd;
        }

        .descricao{
          color:#999;
          margin-bottom:30px;
          font-size:1.1rem;
        }

        .bloco,
        .card{
          background:#0d0d0d;
          border:1px solid #222;
          border-radius:24px;
          padding:30px;
          margin-top:30px;
        }

        .imagem{
          width:100%;
          height:280px;
          object-fit:cover;
          border-radius:20px;
          margin-bottom:25px;
          border:1px solid #222;
        }

        .buttons{
          display:flex;
          gap:16px;
          flex-wrap:wrap;
          justify-content:center;
          margin-top:25px;
        }

        .btn{
          border:none;
          padding:16px 28px;
          border-radius:18px;
          cursor:pointer;
          font-size:1rem;
          transition:0.25s;
          font-weight:600;
        }

        .btn:hover{
          transform:translateY(-2px);
        }

        .primary{
          background:white;
          color:black;
        }

        .secondary{
          background:#151515;
          color:white;
          border:1px solid #333;
        }

        .disabled{
          background:#2b2b2b;
          color:#777;
        }

        .emoji{
          font-size:6rem;
          margin:20px 0;
        }

        .quiz{
          display:flex;
          flex-direction:column;
          gap:14px;
          margin-top:20px;
        }

        .alternativa{
          background:#151515;
          border:1px solid #2a2a2a;
          color:white;
          padding:18px;
          border-radius:18px;
          cursor:pointer;
          text-align:left;
          transition:0.2s;
          font-size:1rem;
        }

        .alternativa:hover{
          background:#1f1f1f;
        }

        .resposta{
          margin-top:25px;
          font-size:1.1rem;
          color:#d0d0d0;
        }

        .next{
          margin-top:25px;
          width:60px;
          height:60px;
          border-radius:50%;
          border:none;
          background:white;
          color:black;
          font-size:2rem;
          cursor:pointer;
        }

        .bigQuestion{
          font-size:2rem;
          margin-top:20px;
          font-weight:700;
        }

        .finalArea{
          position:relative;
          height:220px;
        }

        .fuga{
          position:absolute;
          background:#fff;
          color:black;
        }

        .ritual{
          font-size:6rem;
          margin:40px 0;
          animation:float 1.5s infinite ease-in-out;
        }

        .finalText{
          color:#aaa;
          font-size:1.3rem;
        }

        @keyframes float{
          0%{transform:translateY(0);}
          50%{transform:translateY(-15px);}
          100%{transform:translateY(0);}
        }

        @media(max-width:700px){

          .container{
            padding:30px;
          }

          h1{
            font-size:2rem;
          }

          .imagem{
            height:220px;
          }

        }

      `}</style>

    </div>
  );
}