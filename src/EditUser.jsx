import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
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

export default function EditUSer() {
  const navigate = useNavigate();
  const location = useLocation();
  const editIndex = location?.state?.index;
  const [editUser, setEditUser] = useState({
    userName: "",
    userAge: "",
    userPlace: "",
  });
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  useEffect(() => {
    setEditUser(users.filter((user, index) => editIndex === index).at(0));
  },[]);

  function handleSubmit(event) {
    event.preventDefault();
    const updateUsers = users.map((user, index) => {
      if (editIndex === index) {
        return editUser;
      } else {
        return user;
      }
    });
    setUsers(updateUsers);
    localStorage.setItem("users", JSON.stringify(updateUsers));
    setEditUser({
      userName: "",
      userAge: "",
      userPlace: "",
    });
    navigate("/v");
  }
  return (
    <>
      <Container>
        <Card>
          <CardHeader className="d-flex align-items-center">
            <div className="btn-group">
              <Button
                className="bi bi-arrow-left btn-warning"
                style={{ marginRight: "-18px" }}
                onClick={() => navigate("/v")}
              ></Button>
              <Button
                className="bi bi-table btn-warning me-2"
                onClick={() => navigate("/v")}
              ></Button>
            </div>
            <h1>Edit User Here</h1>
          </CardHeader>
          <Form onSubmit={(event) => handleSubmit(event)}>
            <CardBody>
              <FormControl
                type="text"
                name="userName"
                placeholder="Enter your name"
                value={editUser.userName}
                className="mb-1"
                onChange={(event) =>
                  setEditUser({
                    ...editUser,
                    [event.target.name]: event.target.value,
                  })
                }
              ></FormControl>
              <FormControl
                type="text"
                name="userAge"
                placeholder="Enter your age"
                value={editUser.userAge}
                className="mb-1"
                onChange={(event) =>
                  setEditUser({
                    ...editUser,
                    [event.target.name]: Number(event.target.value),
                  })
                }
              ></FormControl>
              <FormControl
                type="text"
                name="userPlace"
                placeholder="Enter your place"
                value={editUser.userPlace}
                className="mb-1"
                onChange={(event) =>
                  setEditUser({
                    ...editUser,
                    [event.target.name]: event.target.value,
                  })
                }
              ></FormControl>
            </CardBody>
            <CardFooter>
              <Button type="submit">Update User</Button>
            </CardFooter>
          </Form>
        </Card>
      </Container>
    </>
  );
}
