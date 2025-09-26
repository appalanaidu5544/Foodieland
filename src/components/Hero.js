import React from 'react';

export default function Hero(){
  return (
    <section className="container" style={{padding:'2rem 1rem'}}>
      <div style={{display:'flex',gap:24,alignItems:'center',flexWrap:'wrap'}}>
        <div style={{flex:1, minWidth:280}}>
          <div style={{color:'#FF6B35',fontWeight:700}}>Hot Recipe's</div>
          <h1 style={{fontSize:28,marginTop:8}}>Spicy delicious chicken wings</h1>
          <p style={{color:'#666',marginTop:10,maxWidth:520}}>
            Crispy, charred wings tossed in our secret spicy glaze — ready in under 30 minutes.
          </p>
          <div style={{marginTop:12}}>
            <button className="button">Read more</button>
            <button style={{marginLeft:10, padding:'.55rem .9rem', borderRadius:6, border:'1px solid #eee'}}>Save</button>
          </div>
        </div>
        <div style={{width:360}}>
          <div className="card" style={{overflow:'hidden'}}>
            <img src="https://www.recipetineats.com/tachyon/2024/11/New-Oreleans-chicken-wings_1.jpg?resize=1200%2C1500&zoom=0.54" alt="Spicy chicken wings" style={{width:'100%',height:240,objectFit:'cover'}} />
          </div>
        </div>
      </div>
    </section>
  );
}
