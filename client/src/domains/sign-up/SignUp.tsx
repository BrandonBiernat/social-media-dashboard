import { Link } from 'react-router-dom';
import blenderLogo from '../../assets/blender-icon-logo.png';
import './SignUp.css';
import { useCallback } from 'react';
import { Button, TextInput } from '../../components';

export const SignUp = () => {
    const submitForm = useCallback((formData: FormData) => {
        const email = formData.get('email')?.toString();
        const firstName = formData.get('firstName')?.toString();
        const lastName = formData.get('lastName')?.toString();
        const phoneNumber = formData.get('phoneNumber')?.toString();
        const password = formData.get('password')?.toString();

        
    }, []);

    return (
        <div id="sign-up">
            <div className="sign-up-container">
                <img 
                    src={blenderLogo} 
                    alt='blender logo' 
                    className='sign-up-logo'
                />
                <div className='sign-up-title'>Sign up</div>
                <form 
                    className='sign-up-form'
                    action={submitForm}
                >
                    <div className='sign-up-credentials'>
                        <div className='left'>
                            <TextInput 
                                type='text' 
                                name='firstName'
                                placeholder='First Name' 
                            />
                            <TextInput
                                type='email'
                                name='email'
                                placeholder='Email'
                            />
                            <TextInput 
                                type='password' 
                                name='password'
                                placeholder='Password' 
                            />
                        </div>
                        <div className='right'>
                            <TextInput 
                                type='text' 
                                name='lastName'
                                placeholder='Last Name' 
                            />
                            <TextInput
                                type='tel'
                                name='phoneNumber'
                                placeholder='Phone Number'
                            />
                            <TextInput 
                                type='password' 
                                name='password'
                                placeholder='Confirm Password' 
                            />
                        </div>
                    </div>
                    <Button
                        text='Sign Up'
                        type='submit'
                    />
                    <div>
                        <span>Already have an account? <Link to='/login'>Login</Link></span>
                    </div>
                </form>
            </div>
        </div>
    );
}