import React, { useState } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Ivan', surname: 'Popov', email: 'ivan@gmail.com', phone: '0991234567' },
    { id: 2, name: 'Olena', surname: 'Koval', email: 'olena@ukr.net', phone: '0971234567' }
  ]);

  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [search, setSearch] = useState('');

  const [editId, setEditId] = useState(null);

  const handleSave = (e) => {
    e.preventDefault();

    if (name === '' || surname === '') {
      alert("Please enter at least a name and surname!");
      return;
    }

    if (editId) {
      const updatedUsers = users.map(user => {
        if (user.id === editId) {
          return {
            id: editId,
            name: name,
            surname: surname,
            email: email,
            phone: phone
          };
        } else {
          return user;
        }
      });
      
      setUsers(updatedUsers);
      setEditId(null);
    } else {
      const newUser = {
        id: Date.now(),
        name: name,
        surname: surname,
        email: email,
        phone: phone
      };
      
      setUsers([...users, newUser]);
    }

    setName('');
    setSurname('');
    setEmail('');
    setPhone('');
  };

  const handleEditClick = (user) => {
    setEditId(user.id);
    setName(user.name);
    setSurname(user.surname);
    setEmail(user.email);
    setPhone(user.phone);
  };

  const handleDelete = (id) => {
    const newUsers = users.filter(user => user.id !== id);
    setUsers(newUsers);
  };

  const filteredUsers = users.filter(user => {
    return user.surname.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="App" style={{ padding: '20px' }}>
      <h1>Phone Book</h1>

      <div style={{ marginBottom: '20px', border: '1px solid gray', padding: '10px' }}>
        <b>Search: </b>
        <input 
          type="text" 
          placeholder="Enter surname..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: '20px', border: '1px solid blue', padding: '10px' }}>
        <h3>{editId ? "Edit contact" : "Add new contact"}</h3>
        
        <form onSubmit={handleSave}>
          <input 
            type="text" 
            placeholder="Name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          />
          <br /><br />
          
          <input 
            type="text" 
            placeholder="Surname" 
            value={surname} 
            onChange={(e) => setSurname(e.target.value)} 
          />
          <br /><br />
          
          <input 
            type="text" 
            placeholder="Email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
          <br /><br />
          
          <input 
            type="text" 
            placeholder="Phone" 
            value={phone} 
            onChange={(e) => setPhone(e.target.value)} 
          />
          <br /><br />

          <button type="submit">
            {editId ? "Save changes" : "Add"}
          </button>
        </form>
      </div>

      <table border="1" cellPadding="10" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Surname</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.surname}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>
                <button onClick={() => handleEditClick(user)}>
                  Edit
                </button>
                
                <button 
                  onClick={() => handleDelete(user.id)}
                  style={{ marginLeft: '10px', color: 'red' }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;