import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header>
      <h1><Link to="/">LOGO</Link></h1>    
      <ul>
        <li><Link to="/about">회사소개</Link></li>
        <li><Link to="/history">히스토리리</Link></li>
      </ul>  
      
    </header>
  )
}

export default Header