import React, { useState } from 'react';

const ControlledField = () => {

    const [name, setName] = useState('');

    const [email, setEmail] = useState('');

    const [password, setPassword] = useState('')

    const [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(name, email, password);

    }

    const handleEmailOnChenge = e => {
        setEmail(e.target.value)
    }

    const handleNameOnChenge = e => {
        setName(e.target.value)
    }


    const handlePasswordOnChenge = (e) => {
        console.log(e.target.value);
        setPassword(e.target.value);

        if (password.length < 6) {
            setError('Password must be 6 characters or longer')
        }
        else {
            setError('')
        }
    }


    return (
        <div>
            <form onSubmit={handleSubmit}>

                <input type="text" placeholder='Name' defaultValue={name} onChange={handleNameOnChenge} />
                <br />
                <input onChange={handleEmailOnChenge} defaultValue={email} type="email" required name='email' placeholder='Your Email' />
                <br />
                <input type="password" name='Password' placeholder='Password' onChange={handlePasswordOnChenge} defaultValue={password} required />
                <br />
                <input type="submit" value="Submit" />
            </form>
            <p style={{ color: 'red' }}>
                <small>{error}</small>
            </p>
        </div>
    );
};

export default ControlledField;