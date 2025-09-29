import { Card, ListGroup } from "react-bootstrap"

function Player({name = 'Jean', 
    team = 'Côte d\'Ivoire', 
    nationality = 'Ivorian', 
    jerseyNumber = 11, 
    age = 27, 
    image = 'https://placehold.co/200'}) {
    return (
        <Card>
            <Card.Img variant="top" style={{height: 300}} src={image} />
            <Card.Body>
                <Card.Title>{name}</Card.Title>
            </Card.Body>
            <ListGroup className="list-group-flush">
                <ListGroup.Item><span style={{fontWeight: 'bold'}}>Team: </span>{team}</ListGroup.Item>
                <ListGroup.Item><span style={{fontWeight: 'bold'}}>Nationality: </span>{nationality}</ListGroup.Item>
                <ListGroup.Item><span style={{fontWeight: 'bold'}}>Age: </span>{age} years</ListGroup.Item>
                <ListGroup.Item><span style={{fontWeight: 'bold'}}>Jersey Number: </span>{jerseyNumber}</ListGroup.Item>
            </ListGroup>
        </Card>
    )
}

export default Player