import React from 'react';

const cats = [
  {name:'Spicy', icon:'🌶️'},
  {name:'Vegan', icon:'🥬'},
  {name:'Fruits', icon:'🍉'},
  {name:'Sushi', icon:'🍣'}
];

export default function Categories(){
  return (
    <section className="container" style={{padding:'1rem'}}>
      <h2>Categories</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:12,marginTop:12}}>
        {cats.map(c=>(
          <div key={c.name} className="card" style={{display:'flex',gap:12,padding:12,alignItems:'center'}}>
            <div style={{fontSize:22}}>{c.icon}</div>
            <div>
              <div style={{fontWeight:700}}>{c.name}</div>
              <div style={{color:'#777',fontSize:13}}>30+ recipes</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
