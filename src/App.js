import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import RecipeGrid from './components/RecipeGrid';
import CTA from './components/CTA';
import InstagramPreview from './components/InstagramPreview';
import HighlightedRecipes from './components/HighlightedRecipes';
import Newsletter from './components/Newsletter';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Categories />
        <RecipeGrid />
        <CTA />
        <InstagramPreview />
        <HighlightedRecipes />
      </main>
      <Newsletter />
    </div>
  );
}

export default App;
