import React from 'react';
import useInputField from '../../hooks/useInputField';

const HookForm = () => {

    const [name, nameOnChenge] = useInputField('');

    const [email, emailOnChenge] = useInputField('');

    const [password, passwordOnChenge] = useInputField('');

    const handleSubmit = e => {
        e.preventDefault();
        console.log('submit',name,email,password);
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input defaultValue={name} type="text" onChange={nameOnChenge} />

                <br />
                <input defaultValue={email} type="email" onChange={emailOnChenge} />

                <br />
                <input  type="password" onChange={passwordOnChenge} />

                <br />

                <input type="submit" value='Submit' />

            </form>
        </div>
    );
};

export default HookForm;