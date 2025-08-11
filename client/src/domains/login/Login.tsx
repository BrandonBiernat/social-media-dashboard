import blenderLogo from '../../assets/blender-icon-logo.png';
import './Login.css';
import { Link, Navigate } from 'react-router-dom';
import { useCallback, useState, type ChangeEvent } from 'react';
import { Button, Checkbox, TextInput } from '../../components';
import supabase from '../../config/auth';

export const Login = () => {
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [rememberUser, setRememberUser] = useState<boolean>(false);

    const handleEmailChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
    }, []);

    const handlePasswordChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
    }, []);

    const handleLoginClick = useCallback(() => {
        supabase.auth.signInWithPassword({
            email: email,
            password: password,
        })
        .then(() => <Navigate to='/test' replace />)
        .catch((error) => console.error(error));
    }, []);

    const handleRememberUser = useCallback(() => {
        setRememberUser(prev => !prev);
    }, []);

    return (
        <div id='login'>
            <div className="login-container">
                <img 
                    src={blenderLogo} 
                    alt='blender logo' 
                    className='login-logo'
                />
                <div className='login-title'>Login</div>
                <form className='login-form'>
                    <div className='login-credentials'>
                        <TextInput 
                            type='email'
                            placeholder='Email' 
                            value={email}
                            onValueChange={handleEmailChange}
                        />
                        <TextInput 
                            type='password' 
                            placeholder='Password' 
                            value={password}
                            onValueChange={handlePasswordChange}
                        />
                    </div>
                    <div className='login-checkbox'>
                        <Checkbox 
                            labelText='Remember me'
                            value={rememberUser}
                            onValueChange={handleRememberUser}
                        />
                    </div>
                    <Button
                        text='Login'
                        onClick={handleLoginClick}
                    />
                    <div>
                        <span>Don't have an account? <Link to='/sign-up'>Sign up</Link></span>
                    </div>
                </form>
            </div>
        </div>
    );
}