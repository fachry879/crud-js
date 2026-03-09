import logo from "./logo.svg";
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import TextField from "@mui/material/TextField";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  const [editId, setEditId] = useState("");
  const [search, setSearch] = useState("");
  const [searchName, setSearchName] = useState("");

  const API = "https://jsonplaceholder.typicode.com/users/";

  // READ
  const getUsers = async () => {
    const res = await axios.get(API);
    setUsers(res.data);
  };

  useEffect(() => {
    getUsers();
  }, []);

  // CREATE
  const addUser = async () => {
    const res = await axios.post(API, { name });

    setUsers([...users, res.data]);
    setName("");
  };

  // DELETE
  const deleteUser = async (id) => {
    await axios.delete(API + id);
    setUsers(users.filter((user) => user.id !== id));
  };

  // EDIT
  const editUser = (user) => {
    setName(user.name);
    setEditId(user.id);
  };

  // UPDATE
  const updateUser = async () => {
    const res = await axios.put(API + editId, { name });

    const updated = users.map((user) => (user.id === editId ? res.data : user));

    setUsers(updated);
    setEditId(null);
    setName("");
  };

  //SEARCH
  const searchUser = async (name) => {
    await axios.get("https://jsonplaceholder.typicode.com/users?name=" + search).then(function (response) {
      let name = response.data[0].name;
      // console.log(response.data[0].name);
      setSearchName(name);
    });
  };

  const resetSearch = () => {
    setSearchName("");
    setSearch("");
  };

  return (
    <>
      <Container>
        <div style={{ padding: "20px" }}>
          <h2>CRUD React Axios</h2>

          <TextField id="outlined-basic" label="Masukkan Nama" variant="outlined" value={name} onChange={(e) => setName(e.target.value)} />

          {editId ? (
            <Button variant="contained" onClick={updateUser}>
              Update
            </Button>
          ) : (
            <Button variant="contained" onClick={addUser}>
              Tambah
            </Button>
          )}

          <TextField id="outlined-basic" label="Cari Nama" variant="outlined" value={search} onChange={(e) => setSearch(e.target.value)} />

          <Button variant="contained" onClick={searchUser}>
            Cari Nama
          </Button>

          {search.length < 1 ? (
            <>
              <ul>
                {users.map((user) => (
                  <li style={{ padding: "10px" }} key={user.id}>
                    {user.name}

                    <Button variant="contained" onClick={() => editUser(user)}>
                      Edit
                    </Button>

                    <Button variant="contained" onClick={() => deleteUser(user.id)}>
                      Delete
                    </Button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p>{searchName}</p>
              <button onClick={resetSearch}>Reset</button>
            </>
          )}
        </div>
      </Container>
    </>
  );
}

export default App;
