import React from 'react';

const FromAction = () => {

const handleFormAction = (formData) => {
    console.log(formData.get());
}

    return (
        <div>
            <form action={handleFormAction}>
                <input type="text" name='name' placeholder='Your Name' />
                <br />
                <input type="email" name='email' placeholder='Your Email' />
                <br />

                 <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default FromAction;