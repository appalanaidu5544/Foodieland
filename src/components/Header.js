import React from 'react';

export default function Header() {
  return (
    <header className="header">
      <div className="container" style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div style={{fontWeight:800,color:'#FF6B35'}}>Foodieland</div>
        <nav style={{display:'flex',gap:20}}>
          <a href="#">Home</a>
          <a href="#">Recipes</a>
          <a href='#'>Blog</a>
          <a href="#">Contact</a>
          <a href="#">About us</a>
        </nav>
      </div>
    </header>
  );
}
