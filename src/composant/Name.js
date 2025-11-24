import user from "../Product"
import Card from 'react-bootstrap/Card';


const Name=()=>{
    return(
    <Card.Title style={{color:'pink'}}>  {user.nom}</Card.Title>
 
    )

}
export default Name