import { Col, Container, Row } from 'react-bootstrap'
import {players} from './players'
import Player from './Player'

function PlayersList() {
    return (
        <Container style={{marginTop: 15}}>
            <Row>
                {players.map(player => (
                    <Col>
                        <Player {...player}/>
                    </Col>
                ))}
            </Row>
        </Container>
    )
}

export default PlayersList