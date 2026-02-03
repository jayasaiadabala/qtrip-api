import React from 'react';
import Search from './Search';
import Footer from './Footer';
import Cards from './Cards';
import Header from './Header';
import SearchedCards from './SearchedCards';


const Home = () => {
  return (
    <div id='home' style={{ backgroundColor: '#f0f0f0', minHeight: '100vh' }}>
        <Header />
        <Search />
        <SearchedCards/>
        <Cards />
        <Footer />
    </div>
  );
}

export default Home;