"use client"
import React, { useState, useRef } from "react";
export default function Home() {
  const [jogoAtivo, setJogoAtivo] = useState(false);
  const [pontuacao, setPontuacao] = useState(0);
  const [alvo, setAlvo] = useState(null);
  const painelRef = useRef(null);

  function iniciarJogo() {
    setPontuacao(0);
    setJogoAtivo(true);
    geraAlvo();
    
  }

  function pararJogo() {
    setJogoAtivo(false);
    setAlvo(null);
  }

  function geraAlvo() {
    const painel = painelRef.current;
    if (!painel) return
    const w = painel.clientWidth
    const h = painel.clientHeight
    const x = Math.random() * (w - 40)
    const y = Math.random() * (h - 40)

    setAlvo({x, y})

  }

  function acertarAlvo(e){
    e.stopPropagation();
    setPontuacao(p=>p+1);
    geraAlvo();
  }

  function cliquePainel(){
    if(!jogoAtivo) return
    setPontuacao(p=> Math.max(0,p-1));
  }

  return(
    <div>
      <h1>AimLab Jogo</h1>
      <button onClick={iniciarJogo}>Iniciar</button>
      <button onClick={pararJogo}>Parar</button>
      <p>Pontuação: {pontuacao}</p>
      <div ref={painelRef} onClick={cliquePainel} style={{
        marginTop: 20,
        background: '#ddd',
        height: 400,
        position: "relative"
      }}>
        {alvo && jogoAtivo && (
          <div onClick={acertarAlvo} style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: 'red',
            position: 'absolute',
            left: alvo.x,
            right: alvo.y,
            cursor: "pointer"
          }}></div>
        )}

      </div>
    </div>
  )
}