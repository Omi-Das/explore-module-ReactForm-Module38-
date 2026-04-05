import React, { useState } from 'react';

const ControlledField = () => {
    const [password, setPassword] = useState('');
    const [error, setError] =useState('');
    const handlePasswordChange = (e) => {
        // setPassword(e.target.value);
        console.log(e.target.value);
        setPassword(e.target.value);
        // if(password.length < 6){
        //     setError('Password must be at least 6 characters long');
        //     else{
        //         setError('')
        //     }
        // }
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('submitted');
        // alert(`Your password is ${password}`);
         if(password.length < 6){
            setError('Password must be at least 6 characters long');
         }
            else{
                setError('')
            }
        }
    
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="email" name='email' id='' placeholder='Your Email' required />
                <br />
                <input type="password" name='password' id='' placeholder='Your Password' onChange={handlePasswordChange} defaultValue={password} required />
                <br />
                <input type="submit" value="Submit" />

            </form>
            <p style={{color:'red'}}><small>{error}</small></p>
            {/* caile error ekeare dekhate form er last e dite pari othoba kono filed e dekhate hole oikhane dite pari */}
        </div>
    );
};

export default ControlledField;