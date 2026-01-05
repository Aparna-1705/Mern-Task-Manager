import axios from 'axios';

export default function Register() {
  const register = async () => {
    await axios.post('http://localhost:5000/api/auth/register', {
      name: 'User',
      email: 'test@gmail.com',
      password: '123456'
    });
    alert('Registered');
  };

  return <button onClick={register}>Register</button>;
}
