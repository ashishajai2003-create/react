import { useState } from "react";
import { Button, Card, CardBody, CardHeader, FormControl, Table, } from "react-bootstrap"
import axios from "axios";

export default  function Test6(){


        
        const [users, setUsers] = useState([]);
        const [value, setValue] = useState("");
     async function handleAPICall() {
    const response = await axios.get("https://dummyjson.com/users");
    setUsers(response.data.users);
  }

  async function handleGetByHairColor() {
    const response = await axios.get("https://dummyjson.com/users");
    let filteredData = response.data.users.filter(
      (user) => user.hair.color === value
    );
    if (filteredData.length > 0) {
      setUsers(filteredData);
    } else {
      setUsers([]);
      alert("No users found!!");
      setValue("");
    }
  }
  async function handleGetByid() {
    const response = await axios.get("https://dummyjson.com/users");
    let filteredData = response.data.users.filter(
        (user) =>user.id ===  Number(value)
    );
    
        setUsers(filteredData);
    
    
  }
  async function handleGetByName() {
    const response = await axios.get("https://dummyjson.com/users");
    let filteredData = response.data.users.filter(
        (user) =>user.firstName === value
    );
       setUsers(filteredData);
    
    
  }
  async function handleGetByGender() {
    const response = await axios.get("https://dummyjson.com/users");
    let filteredData = response.data.users.filter(
        (user) =>user.gender === value
    );
     if (filteredData.length > 0) {
      setUsers(filteredData);
    }
    
  }
  async function handleGetByCountry() {
    const response = await axios.get("https://dummyjson.com/users");
    let filteredData = response.data.users.filter(
        (user) => user.address.country === value
    );
     if (filteredData.length > 0) {
      setUsers(filteredData);
    }
    
  }


  return (
    <div>
      <button onClick={handleAPICall}>Call API</button>
      <Card>
        <CardHeader>
          <h1>View Users Here</h1>
        </CardHeader>
        <CardBody>
          <div className="d-flex align-items-center btn-group mb-3">
            <FormControl
              type="text"
              className="btn btn-light w-25"
              placeholder="Enter your required details.."
              onChange={(event) => setValue(event.target.value)}
              value={value}
            />
            <Button className="bi bi-cloud-arrow-down" 
            onClick={handleGetByid}>GetBy ID</Button>
            <Button className="bi-cloud-arrow-down btn-secondary"
            onClick={ handleGetByName}>
              GetBy Name
            </Button>
            <Button className="bi-cloud-arrow-down btn-info"
            onClick={handleGetByGender}>
              GetBy Gender
            </Button>
            <Button
              className="bi-cloud-arrow-down btn-warning"
              onClick={handleGetByHairColor}
            >
              GetBy Haircolor
            </Button>
            <Button className="bi-cloud-arrow-down btn-success"
            onClick={handleGetByCountry}>
              GetBy Country
            </Button>
          </div>

                    <Table striped bordered hover responsive>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>fullName</th>
                                <th>birthDate</th>
                                <th>image</th>
                                <th>hairColor</th>
                                <th>addressCoordinatesLat</th>
                                <th>companyAddressCoordinatesLng</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((usr, id) =>{
                                return (
                                    <tr key={id}>
                                        <td>{id + 1}</td>
                                        <td>{usr.firstName}{usr.lastName}</td>
                                        <td>{usr.birthDate}</td>
                                        <td><img src={usr.image} alt=""style={{ width: "100px"}} /></td>
                                        <td>{usr.hair.color}</td>
                                        <td>{usr.address.coordinates.lat}</td>
                                        <td>{usr.company.address.coordinates.lng}</td>
                                        
                                        </tr>


                                
                              );
                            })}
                        </tbody>
                    </Table>
                </CardBody>
            </Card>
        </div>
    );
}