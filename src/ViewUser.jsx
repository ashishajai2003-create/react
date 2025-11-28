import { useState } from "react";
import { useNavigate } from "react-router";
import {
     Button,
     Card,
     CardBody,
     CardFooter,
     CardHeader,
     Container,
     Form,
     FormControl,
     Table,
   } from "react-bootstrap";

export default function ViewUser() {
  const navigate = useNavigate();
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users") || [])
  );
  function handleEdit(index) {
    navigate("/e", { state: { index: index } });
  }

  return (
    <>
      <Container>
        <Card>
          <CardHeader className="d-flex align-items-center">
            <Button
              className="bi bi-arrow-left btn-warning me-2"
              onClick={() => navigate("/")}
            ></Button>
          </CardHeader>
          <CardBody>
            <Table responsive striped bordered hover>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Place</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => {
                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{user.userName}</td>
                      <td>{user.userAge}</td>
                      <td>{user.userPlace}</td>
                      <td className="d-flex justify-content-evenly">
                        <Button
                          className="bi-pencil btn-sm"
                          onClick={() => handleEdit(index)}
                        ></Button>
                        <Button className="btn-danger bi-trash btn-sm"></Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </CardBody>
        </Card>
      </Container>
    </>
  );
}
