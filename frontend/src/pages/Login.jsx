import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, registerUser } from '../redux/thunks/authThunks';
import { clearAuthError } from '../redux/slices/authSlice';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { userInfo, loading, error } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (userInfo) {
      navigate('/');
    }
  }, [userInfo, navigate]);

  const submitHandler = (e) => {
    e.preventDefault();

    if (isRegister) {
      dispatch(registerUser({ name, email, password }));
    } else {
      dispatch(loginUser({ email, password }));
    }
  };

  const toggleHandler = () => {
    setIsRegister(!isRegister);
    dispatch(clearAuthError());
  };

  return (
    <div className='container'>
      <form className='form' onSubmit={submitHandler}>
        <h1>{isRegister ? 'Register' : 'Login'}</h1>

        {error && <p className='message error'>{error}</p>}

        {isRegister && (
          <>
            <label>Name</label>
            <input
              type='text'
              placeholder='Enter name'
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </>
        )}

        <label>Email</label>
        <input
          type='email'
          placeholder='Enter email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type='password'
          placeholder='Enter password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className='btn btn-block' disabled={loading}>
          {loading
            ? 'Please wait...'
            : isRegister
            ? 'Register'
            : 'Login'}
        </button>

        <p className='form-switch'>
          {isRegister
            ? 'Already have an account?'
            : 'New customer?'}{' '}
          <button type='button' onClick={toggleHandler}>
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </form>
    </div>
  );
};

export default Login;