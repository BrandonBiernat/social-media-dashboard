import { useCallback, useState, type ChangeEvent } from 'react';
import './Input.css';

export const TextInput = ({
    type = 'text',
    placeholder,
    name,
    value,
    onValueChange,
} : {
    type?: 'text' | 'password' | 'email' | 'tel';
    placeholder?: string;
    name?: string;
    value?: string;
    onValueChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}) => {
    const [passwordVisible, setPasswordVisible] = useState<boolean>(false);

    const handlePasswordVisibleClick = useCallback(() => {
        setPasswordVisible(prev => !prev);
    }, []);

    return (
        <div id='text-input'>
            {type === 'password' ? (
                <input 
                    className='input'
                    name={name}
                    type={passwordVisible ? 'text' : 'password'}
                    placeholder={placeholder}
                    value={value}
                    onChange={onValueChange}
                />
            ) : (
                <input 
                    className='input'
                    type={type}
                    name={name}
                    placeholder={placeholder}
                    value={value}
                    onChange={onValueChange}
                />
            )}
            {type === 'password' && (
                <div
                    className='password-icon'
                    onClick={handlePasswordVisibleClick}    
                >
                    {passwordVisible ? (
                        <i className="fa-regular fa-eye-slash" />
                    ) : (
                        <i className="fa-regular fa-eye" />
                    )}
                </div>                
            )}
        </div>
    );
}

export const Checkbox = ({
    labelText,
    value,
    onValueChange,
} : {
    labelText: string;
    value: boolean;
    onValueChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) => {
    return (
        <label className='checkbox-container'>{labelText}
            <input 
                type='checkbox'
                checked={value}
                onChange={onValueChange}
            />
            <span className="checkmark"></span>
        </label>
    );
}