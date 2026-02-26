import { useState } from 'react';
import axios from 'axios';
function Reg()
{
    const[data, setData] = useState({
        name: '',
        email: '',
        password: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState(null);
    const changeName = (e) =>
    {
        setData({...data, name: e.target.value});
    }
    const changeEmail = (e) =>
    {
        setData({...data, email: e.target.value});
    }
    const changePassword = (e) =>
    {
        setData({...data, password: e.target.value});
    }
    const submitData = async (e) =>
    {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:3001/register', data);
            console.log(response.data);
            setSubmitted(true);
        } catch (error) {
            console.error('Error registering user:', error);
            setError('Registration failed. Please try again.');
        }
    }
    if (submitted) {
        return (
            <div className="registration-success">
                <h2>Registration Completed</h2>
                <p>Your account has been successfully created!</p>
            </div>
        );
    }

    return(
        <>
        {/* page-specific heading is smaller now to avoid repeating the app title */}
        <h2>Register an Account</h2>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={submitData}>
            <input type="text" placeholder="Name" value={data.name} onChange={changeName} />
            <input type="email" placeholder="Email" value={data.email} onChange={changeEmail} />
            <input type="password" placeholder="Password" value={data.password} onChange={changePassword} />
            <button type="submit">Register</button>
        </form>
        </>
    )
}

export default Reg;