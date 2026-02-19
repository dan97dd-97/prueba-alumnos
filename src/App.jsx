import 'bootstrap/dist/css/bootstrap.min.css'
import { Container } from 'react-bootstrap'
import { Table } from 'react-bootstrap'
import alumno from './alumno.json'
import Button from 'react-bootstrap/Button'

//Tareas =-> filtro para que solo se muestren los alumnos del curso DAW o DAM
// si le damos al button vemos sus calificaciones utilizando un componente de react
// https://www.react-google-charts.com/

function App() {
  const filasAlumno = alumno.map((alumno) => (
    <tr key={alumno.id}>
      <td>{alumno.nombre}</td>
      <td>{alumno.apellido}</td>
      <td>{alumno.curso}</td>
      <td>
        <img src={alumno.imagen} height="50"></img>
      </td>
      <td>
        <Button variant="primary">Ver alumno</Button>
      </td>
    </tr>
  ))
  return (
    <Container>
      <h1>Listado de alumnos</h1>
      <Table striped bordered hover size="sm">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Curso</th>
            <th>Imágenes</th>
          </tr>
        </thead>
        <tbody>{filasAlumno}</tbody>
      </Table>
    </Container>
  )
}

export default App
