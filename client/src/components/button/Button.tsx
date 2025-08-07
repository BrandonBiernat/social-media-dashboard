import type { MouseEvent } from 'react';
import './Button.css';

export const Button = ({
    text,
    type = 'button',
    onClick,
} : {
    text: string;
    type?: 'submit' | 'button' | 'reset';
    onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}) => {
    return (
        <button 
            id='button'
            type={type}
            onClick={onClick}
        >
            {text}
        </button>
    );
}