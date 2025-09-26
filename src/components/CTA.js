import React from 'react';

export default function CTA(){
  return (
    <section className="container" style={{padding:'2rem 1rem', display:'grid', gridTemplateColumns:'1fr 360px', gap:20}}>
      <div>
        <h2 style={{fontSize:24}}>Everyone can be a chef in their own kitchen</h2>
        <p style={{color:'#666',marginTop:8,maxWidth:520}}>Step-by-step guides, tips, and approachable dishes for cooks at every level.</p>
        <div style={{marginTop:12}}>
          <button className="button">Learn more</button>
        </div>
      </div>
      <div className="card" style={{overflow:'hidden'}}>
        <img src="https://as2.ftcdn.net/jpg/14/84/09/87/1000_F_1484098721_5dXC6amuBjBul9MQw7fPP28ZXuklw3M9.jpg" alt="Chef" style={{width:'100%',height:'100%',objectFit:'cover',minHeight:220}}/>
      </div>
    </section>
  );
}
