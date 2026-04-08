import React from 'react';
import { Card, Container } from 'react-bootstrap';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image'; 

const prenom = "Cheikh Ahmadou Kane"; 

function App() {
  return (
    <Container className="d-flex flex-column align-items-center mt-5">
      {/* La carte qui contient tous nos composants */}
      <Card style={{ width: '18rem', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      {/* Le message de bienvenue personnalisé */}
      <div className="mt-4 text-center">
        <h4 style={{ color: '#333' }}>
          {prenom ? `Bonjour, ${prenom} !` : "Bonjour, là !"}
        </h4>
        
        {/* Afficher une petite image seulement si le prénom est fourni */}
        {prenom && (
          <img 
            src="https://via.placeholder.com/60" 
            alt="avatar" 
            className="mt-2 rounded-circle border border-2 border-primary" 
          />
        )}
      </div>
    </Container>
  );
}

export default App;