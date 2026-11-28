import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SignInPage({ setIsAuth }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); 
    
    localStorage.setItem('user', login);
    setIsAuth(true); 
    navigate('/'); 
  };

  return (
    <div style={{ padding: '50px', display: 'flex', justifyContent: 'center' }}>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', width: '300px', gap: '15px' }}>
        <h2 style={{ textAlign: 'center' }}>Вход</h2>
        
        <input 
          type="text" 
          placeholder="Логин" 
          value={login} 
          onChange={(e) => setLogin(e.target.value)} 
          required 
          style={{ padding: '10px' }}
        />
        
        <input 
          type="password" 
          placeholder="Пароль" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
          style={{ padding: '10px' }}
        />
        
        <button type="submit" style={{ padding: '10px', cursor: 'pointer', backgroundColor: '#565EEF', color: 'white', border: 'none', borderRadius: '4px' }}>
          Войти
        </button>
      </form>
    </div>
  );
}

export default SignInPage;