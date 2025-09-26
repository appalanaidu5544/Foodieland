import React from 'react';

export default function Newsletter(){
  return (
    <footer style={{background:'#0f1724',color:'#fff',padding:'2rem 1rem'}}>
      <div className="container" style={{display:'flex',gap:20,alignItems:'center',justifyContent:'space-between',flexWrap:'wrap'}}>
        <div>
          <h4 style={{color:'#cbd5e1',fontSize:20}}>Deliciousness to your inbox</h4>
          <p style={{color:'#cbd5e1'}}>Weekly recipes, tips, and deals sent every Friday.</p>
        </div>
        <form style={{display:'flex',gap:8}}>
          <input type="email" placeholder="Enter your email" style={{padding:12,borderRadius:6,border:'none'}} />
          <button className="button" type="submit">Subscribe</button>
        </form>
      </div>
      <div className="container" style={{marginTop:12,fontSize:13,color:'#94a3b8'}}>© 2025 Foodieland</div>
    </footer>
  );
}
