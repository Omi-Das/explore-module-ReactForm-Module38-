import React from 'react';

const FormAction = () => {
    const handleFormAction = (formData) => {    
        console.log(formData.get('name'))
        console.log(formData.get('email'))
    }

    return (
        <div>
    <form action={handleFormAction}>
                        <input type='text' name="name" placeholder='Enter your name'></input>
                <br></br>
                <input type='email' name="email"     placeholder='Enter your email'></input>
                <br></br>
                <input type='submit' value='Submit'></input>
    </form>
        </div>
       
    );
};

export default FormAction;