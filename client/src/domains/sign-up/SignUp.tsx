import { Link } from 'react-router-dom';
import blenderLogo from '../../assets/blender-icon-logo.png';
import './SignUp.css';
import { useCallback, useState } from 'react';
import { Button, TextInput } from '../../components';
import supabase from '../../config/auth';

const initialFormState = {
    email: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
}

export const SignUp = () => {
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [confirmPassword, setConfirmPassword] = useState<string>('');

    return (
        <div id="sign-up"> 
            <div className="sign-up-container">
                <img 
                    src={blenderLogo} 
                    alt='blender logo' 
                    className='sign-up-logo'
                />
                <div className='sign-up-title'>Sign up</div>
                <div 
                    className='sign-up-form'
                >
                    <div className='sign-up-credentials'>
                            <TextInput
                                type='email'
                                name='email'
                                placeholder='Email'
                                error={errors.email}
                            />
                            <TextInput 
                                type='password' 
                                name='password'
                                placeholder='Password'
                                error={errors.password}
                            />
                            <TextInput 
                                type='password' 
                                name='confirmPassword'
                                placeholder='Confirm Password' 
                                error={errors.confirmPassword}
                            />
                    </div>
                    <Button
                        text='Sign Up'
                        type='submit'
                    />
                    <div>
                        <span>Already have an account? <Link to='/login'>Login</Link></span>
                    </div>
                </div>
            </div>
        </div>
    );
}