import './Header.css';
import headerLogo from '../../assets/blender-full-logo.png';

export const Header = () => {
    return (
        <div id='header'>
            <img 
                className='header-logo' 
                src={headerLogo} 
                alt='blender title logo'
            />
        </div>
    );
};