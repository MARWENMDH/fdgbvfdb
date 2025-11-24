import user from "../Product"
import Card from 'react-bootstrap/Card';
const Image=()=>{
    return (
        
        <Card.Img variant="top" src={user.urlimg} />
        
        
    )
}
export default Image