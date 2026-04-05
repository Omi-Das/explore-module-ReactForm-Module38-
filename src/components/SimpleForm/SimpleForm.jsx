import React from 'react';

const SimpleForm = (e) => {
   
const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log('Name:', name);
    console.log('Email:', email);
}
    return (
        <div>
            <h1>Simple Form</h1>
            <form onSubmit={handleSubmit}>
                <input type='text' name="name" placeholder='Enter your name'></input>
                <br></br>
                <input type='email' name="email"     placeholder='Enter your email'></input>
                <br></br>
                <input type='submit' value='Submit'></input>
            </form>
        </div>
    );
};

export default SimpleForm;