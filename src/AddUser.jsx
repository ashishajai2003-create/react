import { useState } from "react";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Container,
  Form,
  FormControl,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    userName: "",
    userAge: "",
    userPlace: "",
  });
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  function handleSubmit(event) {
    event.preventDefault();
    setUsers([...users, user]);
    localStorage.setItem("users", JSON.stringify([...users, user]));
    setUser({
      userName: "",
      userAge: "",
      userPlace: "",
    });
    navigate("/");
  }
  return (
    <>
      <Container>
        <Card>
          <CardHeader className="d-flex justfy-content-center align-items-between">
            <h3>Add User</h3>
            <Button
              className="bi bi-table btn-info"
              onClick={() => navigate("/v")}
            >
              <sup>{users.length}</sup>
            </Button>
          </CardHeader>
          <Form onSubmit={(event) => handleSubmit(event)}>
            <CardBody>
              <FormControl
                type="text"
                name="userName"
                placeholder="Enter your name"
                value={user.userName}
                className="mb-1"
                onChange={(event) =>
                  setUser({ ...user, [event.target.name]: event.target.value })
                }
              ></FormControl>
              <FormControl
                type="text"
                name="userAge"
                placeholder="Enter your age"
                value={user.userAge}
                className="mb-1"
                onChange={(event) =>
                  setUser({
                    ...user,
                    [event.target.name]: Number(event.target.value),
                  })
                }
              ></FormControl>
              <FormControl
                type="text"
                name="userPlace"
                placeholder="Enter your place"
                value={user.userPlace}
                className="mb-1"
                onChange={(event) =>
                  setUser({ ...user, [event.target.name]: event.target.value })
                }
              ></FormControl>
            </CardBody>
            <CardFooter>
              <Button type="submit">Add User</Button>
            </CardFooter>
          </Form>
        </Card>
      </Container>
    </>
  );
}
