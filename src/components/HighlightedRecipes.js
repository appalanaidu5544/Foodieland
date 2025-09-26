import React from 'react';

const items = [
  {title:'Grilled Salmon', img:'https://media.istockphoto.com/id/1214416414/photo/barbecued-salmon-fried-potatoes-and-vegetables-on-wooden-background.jpg?s=1024x1024&w=is&k=20&c=vPN_GrlUDhzBWR39kvTjIdr2lEfdE5ZU7f7qqsNSwpg=', desc:'Lemon & herbs'},
  {title:'Pasta Primavera', img:'https://cdn.loveandlemons.com/wp-content/uploads/2022/06/pasta-primavera-1.jpg', desc:'Spring veggies'},
  {title:'Chicken Tacos', img:'https://hips.hearstapps.com/hmg-prod/images/chicken-tacos-lead-659443cbe4a7a.jpg?crop=1xw:1xh;center,top&resize=1200:*', desc:'Crispy & zesty'}
];

export default function HighlightedRecipes(){
  return (
    <section className="container" style={{padding:'1rem'}}>
      <h3>Try this delicious recipe</h3>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:16,marginTop:12}}>
        {items.map(i=>(
          <div key={i.title} className="card" style={{overflow:'hidden'}}>
            <img src={i.img} alt={i.title} style={{width:'100%',height:160,objectFit:'cover'}}/>
            <div style={{padding:12}}>
              <h4>{i.title}</h4>
              <p style={{color:'#666',fontSize:13}}>{i.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
