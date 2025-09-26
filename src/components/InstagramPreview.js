import React from 'react';

const imgs = [
  'https://images.pexels.com/photos/691114/pexels-photo-691114.jpeg?_gl=1*187p6up*_ga*ODY0MTA1OTU1LjE3NTg4NzU1OTk.*_ga_8JE65Q40S6*czE3NTg4NzU1OTgkbzEkZzEkdDE3NTg4NzU2MDQkajU0JGwwJGgw',
  'https://www.shutterstock.com/shutterstock/photos/2247465195/display_1500/stock-photo-seafood-pasta-with-clams-spaghetti-alle-vongole-on-a-dark-background-top-view-2247465195.jpg',
  'https://www.mrishtanna.com/wp-content/uploads/2018/04/vegetable-poha-recipe-1.jpg',
  'https://media.istockphoto.com/id/2198019922/photo/butternut-squash-soup-with-cumin.jpg?s=1024x1024&w=is&k=20&c=LcT-PB-LoZNJBNzsJCEOC3n8FuW_maHeMqwzwJ0_MDg=',
  'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1153&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1505576633757-0ac1084af824?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
];

export default function InstagramPreview(){
  return (
    <section style={{padding:'1rem'}} className="container">
      <h3>Check out @foodisland on Instagram</h3>
      <div style={{display:'grid',gridTemplateColumns:'repeat(6,1fr)',gap:8,marginTop:12}}>
        {imgs.map((s,i)=> <img key={i} src={s} alt={`insta-${i}`} style={{width:'100%',height:80,objectFit:'cover',borderRadius:6}}/>)}
      </div>
    </section>
  );
}
