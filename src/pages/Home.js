import React from 'react';
import HeroSection from '../components/HeroSection';
import Sobre from '../components/Sobre';
import Areas from '../components/AreasAtuacao'
import Contato from '../components/Contato'

const Home = () => {
  return (
    <div>
      <section id="home">
        <HeroSection />
      </section>
      
      <section id="sobre">
        <Sobre/>
      </section>
     
      <section id="areas">
        <Areas/>
      </section>
      
      <section id="contatos">
        <Contato/>
      </section>
    </div>
  );
};

export default Home;