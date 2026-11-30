// // src/components/SignInForm/SignInForm.jsx

// import { useState, useContext } from 'react';
// import { useNavigate } from 'react-router';

// import { signIn } from '../../services/authService';
// import { useAuth } from '../../context/AuthContext';


// const SignInForm = ({}) => {
//   const {setUser} = useAuth()
//   const navigate = useNavigate();
//   const [error, setError] = useState('');
//   const [formData, setFormData] = useState({
//     username: '',
//     password: '',
//   });

//   function handleChange(event){
//     setFormData({ ...formData, [event.target.name]: event.target.value });


//   }

//   async function handleSubmit(event){
//     event.preventDefault();

//   }
//   async function handleSubmit(event){
//     event.preventDefault();
//     try {
//       const signedInUser = await signIn(formData);

//       setUser(signedInUser);
//       navigate('/');
//     } catch (err) {
//       console.log(`Error: ${err}`)
//       setError(err?.response?.data?.message);
//     }
//   };

//   return (
//     <main>
//       <h1>Sign In</h1>
//       <p className='error'>{error}</p>
//       <form autoComplete='off' onSubmit={handleSubmit}>
//         <div>
//           <label htmlFor='email'>Username:</label>
//           <input
//             type='text'
//             autoComplete='off'
//             id='username'
//             value={formData.username}
//             name='username'
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div>
//           <label htmlFor='password'>Password:</label>
//           <input
//             type='password'
//             autoComplete='off'
//             id='password'
//             value={formData.password}
//             name='password'
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div>
//           <button>Sign In</button>
//           <button onClick={() => navigate('/')}>Cancel</button>
//         </div>
//       </form>
//     </main>
//   );
// };

// export default SignInForm;

// src/components/SignInForm/SignInForm.jsx

import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';

import { signIn } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';


const SignInForm = ({}) => {
  const {setUser} = useAuth()
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  function handleChange(event){
    setFormData({ ...formData, [event.target.name]: event.target.value });


  }

  async function handleSubmit(event){
    event.preventDefault();

  }
  async function handleSubmit(event){
    event.preventDefault();
    try {
      const signedInUser = await signIn(formData);

      setUser(signedInUser);
      navigate('/');
    } catch (err) {
      console.log(`Error: ${err}`)
      setError(err?.response?.data?.message);
    }
  };

  return (
    <main id="sign-in" className="form-page auth-page">
      <h1 id="sign-in-title" className="page-title">Sign In</h1>
      <p className='error'>{error}</p>
      <form id="sign-in-form" className="recipe-form" autoComplete='off' onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor='email'>Username:</label>
          <input
            className="form-input"
            type='text'
            autoComplete='off'
            id='username'
            value={formData.username}
            name='username'
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor='password'>Password:</label>
          <input
            className="form-input"
            type='password'
            autoComplete='off'
            id='password'
            value={formData.password}
            name='password'
            onChange={handleChange}
            required
          />
        </div>
        <div className="auth-buttons">
          <button id="sign-in-submit" className="form-submit">Sign In</button>
          <button id="sign-in-cancel" className="form-cancel" onClick={() => navigate('/')}>Cancel</button>
        </div>
      </form>
    </main>
  );
};

export default SignInForm;