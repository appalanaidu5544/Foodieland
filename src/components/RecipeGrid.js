import React from 'react';

const recipes = [
  {title:'Grilled Chicken Salad', img:'https://gimmesomegrilling.com/wp-content/uploads/2021/05/Grilled-Chicken-Salad-Recipe-10-of-15.jpg', desc:'Light and bright.'},
  {title:'Spaghetti Carbonara', img:'https://www.allrecipes.com/thmb/zJzTLhtUWknHXVoFIzysljJ9wR8=/0x512/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/11973-spaghetti-carbonara-ii-DDMFS-4x3-6edea51e421e4457ac0c3269f3be5157.jpg', desc:'Creamy classic.'},
  {title:'Vegetable Stir Fry', img:'https://i0.wp.com/kristineskitchenblog.com/wp-content/uploads/2024/01/vegetable-stir-fry-22-2.jpg?w=1400&ssl=1', desc:'Quick & healthy.'},
  {title:'Avocado Toast', img:'https://alegumeaday.com/wp-content/uploads/2024/03/Bean-avocado-toast-1-1536x1024.jpg', desc:'Simple breakfast.'},
  {title:'Quinoa Bowl', img:'https://images.themodernproper.com/production/posts/2020/QuinoaBowl_4.jpg?w=800&q=82&auto=format&fit=crop&dm=1737605526&s=c617498b670834babd96fbdcd128e1b4', desc:'Protein-packed.'},
  {title:'Beef Tacos', img:'https://as1.ftcdn.net/jpg/16/61/34/28/1000_F_1661342802_9JznPvpxTLAT62nPyOCJi2N2jDFPbvOb.jpg', desc:'Fiesta flavors.'},
  {title:'Mushroom Risotto', img:'https://media.istockphoto.com/id/1369183332/th/%E0%B8%A3%E0%B8%B9%E0%B8%9B%E0%B8%96%E0%B9%88%E0%B8%B2%E0%B8%A2/%E0%B8%A3%E0%B8%B4%E0%B8%8B%E0%B8%AD%E0%B8%95%E0%B9%82%E0%B8%95%E0%B9%89%E0%B8%81%E0%B8%B1%E0%B8%9A%E0%B9%80%E0%B8%AB%E0%B9%87%E0%B8%94%E0%B9%81%E0%B8%8A%E0%B8%A1%E0%B9%80%E0%B8%9B%E0%B8%8D%E0%B8%AA%E0%B8%B5%E0%B8%99%E0%B9%89%E0%B9%8D%E0%B8%B2%E0%B8%95%E0%B8%B2%E0%B8%A5.jpg?s=1024x1024&w=is&k=20&c=6aEHgjvN4J6Q4pmsfDGdRH4cCCe6uPjOM94wje9mg2g=', desc:'Comfort food.'},
  {title:'Berry Pancakes', img:'https://media.istockphoto.com/id/961208286/photo/banana-oat-pancakes-with-blueberries-coconut-cream-and-chia-topping.jpg?s=1024x1024&w=is&k=20&c=03o01GfXqD_lO1W9S2hE3gWMyQrwfyY6vWVIzYYXzf4=', desc:'Sunday treat.'}
];

export default function RecipeGrid(){
  return (
    <section className="container" style={{padding:'1rem'}}>
      <h2>Simple and tasty recipes</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:16,marginTop:12}}>
        {recipes.map(r=>(
          <article key={r.title} className="card">
            <img src={r.img} alt={r.title} style={{width:'100%',height:150,objectFit:'cover'}}/>
            <div style={{padding:12}}>
              <h3 style={{marginBottom:6}}>{r.title}</h3>
              <p style={{color:'#666',fontSize:13}}>{r.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
