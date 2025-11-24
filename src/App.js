
import './App.css';
import Description from './composant/Description';
import Helllo from './composant/Helllo';
import Image from './composant/Image';
import Name from './composant/Name';
import Price from './composant/Price';
   
import Card from 'react-bootstrap/Card';

function App() {
  return (
    <div >

    <Card style={{ width: '18rem' }}>
      <Image/>
      <Card.Body>
        <Name />
        <Description/>
         <Price/> 
      </Card.Body>
    </Card>


   <Helllo/>
      
     
      
     
      
    
    </div>
  );
}

export default App;
