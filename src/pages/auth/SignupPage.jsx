// import { useState } from "react";
// import { useNavigate } from "react-router";
// import { signUp } from "../../services/authService";

// function Signup() {
//   const navigate = useNavigate();
//   const [error, setError] = useState("");
//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//     passwordConf: "",
//   });
//   const [ submitting, setSubmitting ] = useState(false)

//   const { username, password, passwordConf } = formData;

//   function handleChange(event){
//     setError("");
//     setFormData({ ...formData, [event.target.name]: event.target.value });

//   }


//   async function handleSubmit(event){
//     event.preventDefault();
//     try {
//       setSubmitting(true)
//       await signUp(formData);
//       navigate('/sign-in')
//     } catch (err) {
//       setError(err.response.data.message);
//       setSubmitting(false)
//     }
//   }

//   function isFormInvalid(){
//     return !(username && password && password === passwordConf);
//   };

//   return (
//     <main>
//       <h1>Sign Up</h1>
//       <p className="error">{error}</p>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label htmlFor="username">Username:</label>
//           <input
//             type="text"
//             id="username"
//             value={username}
//             name="username"
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div>
//           <label htmlFor="password">Password:</label>
//           <input
//             type="password"
//             id="password"
//             value={password}
//             name="password"
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div>
//           <label htmlFor="confirm">Confirm Password:</label>
//           <input
//             type="password"
//             id="confirm"
//             value={passwordConf}
//             name="passwordConf"
//             onChange={handleChange}
//             required
//           />
//         </div>
//         <div>
//           <button disabled={isFormInvalid() || submitting}>{submitting ? 'Signing up...' : 'Sign Up'}</button>
//           <button onClick={() => navigate("/")}>Cancel</button>
//         </div>
//       </form>
//     </main>
//   );
// }
// export default Signup;




import { useState } from "react";
import { useNavigate } from "react-router";
import { signUp } from "../../services/authService";

function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    passwordConf: "",
  });
  const [ submitting, setSubmitting ] = useState(false)

  const { username, password, passwordConf } = formData;

  function handleChange(event){
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });

  }


  async function handleSubmit(event){
    event.preventDefault();
    try {
      setSubmitting(true)
      await signUp(formData);
      navigate('/sign-in')
    } catch (err) {
      setError(err.response.data.message);
      setSubmitting(false)
    }
  }

  function isFormInvalid(){
    return !(username && password && password === passwordConf);
  };

  return (
    <main id="sign-up" className="form-page auth-page">
      <h1 id="sign-up-title" className="page-title">Sign Up</h1>
      <p className="error">{error}</p>
      <form id="sign-up-form" className="recipe-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="username">Username:</label>
          <input
            className="form-input"
            type="text"
            id="username"
            value={username}
            name="username"
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="password">Password:</label>
          <input
            className="form-input"
            type="password"
            id="password"
            value={password}
            name="password"
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="confirm">Confirm Password:</label>
          <input
            className="form-input"
            type="password"
            id="confirm"
            value={passwordConf}
            name="passwordConf"
            onChange={handleChange}
            required
          />
        </div>
        <div className="auth-buttons">
          <button id="sign-up-submit" className="form-submit" disabled={isFormInvalid() || submitting}>{submitting ? 'Signing up...' : 'Sign Up'}</button>
          <button id="sign-up-cancel" className="form-cancel" onClick={() => navigate("/")}>Cancel</button>
        </div>
      </form>
    </main>
  );
}
export default Signup;
