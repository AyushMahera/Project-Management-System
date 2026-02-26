import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../redux/features/userSlice";
import { Link, useNavigate } from "react-router";

const SignUp = () => {
  const initialState = {
    userName: "",
    password: "",
  };

  const validateFields ={
    userName : {
      required : true,
      pattern : /^[A-Za-z][A-Za-z0-9]*$/,
      message : 'Username must start with a letter and contain only letters and numbers.'
    },
    password : {
      required : true,
      pattern : /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      message : "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character."
    }
  }

  const users = useSelector((state) => state.users.users);
  const dispatch = useDispatch();

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const [formData, setFormData] = useState(initialState);
  const [error, setError] = useState(initialState);

  const navigate = useNavigate();

  function validate(data) {
    let errors = {};

    Object.keys(validateFields).forEach(field => {
      const rules = validateFields[field];
      const value = data[field];
      console.log(value);
      if(rules.required && !value.trim()){
        errors[field] = "This field is required"
        return
      }

      if(rules.pattern && value && !rules.pattern.test(value)){
        errors[field] = rules.message
      }
      
      if(field === 'userName' && users.some(val => val.userName === value)){
        errors[field] = "User already exist"
      }
      
    })

    return errors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errors = validate(formData);
    if (Object.entries(errors).length > 0) {
      setError(errors);
      return;
    }
    dispatch(addUser({ id: Date.now(), ...formData }));
    setFormData(initialState);
    setError(initialState);
    alert("User registered successfully!");
    navigate("/login");
  }

  function handleForm(e) {
    const data = {
      ...formData,
      [e.target.name]: e.target.value,
    };

    setFormData(data);

    const err = validate(data)[e.target.name];
    setError({...error, [e.target.name] : err,})
  }

  return (
    <div className="h-screen w-full flex justify-center items-center">
      <div className="w-90 border rounded p-4">
        <h2 className="text-2xl font-bold text-center mb-2">Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div className="w-full flex flex-col mb-2">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              name="userName"
              id="username"
              value={formData.userName}
              onChange={handleForm}
              className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 mb-1"
            />
            {error.userName && (
              <p className="text-red-500 text-sm">{error.userName}</p>
            )}
          </div>
          <div className="w-full flex flex-col mb-4">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              value={formData.password}
              onChange={handleForm}
              className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 mb-1"
            />
            {error.password && (
              <p className="text-red-500 text-sm">{error.password}</p>
            )}
          </div>
          <button
            type="submit"
            className="w-full bg-black text-white rounded py-2 hover:bg-gray-900 transition-colors duration-200 cursor-pointer"
          >
            Sign Up
          </button>
        </form>
        <p className="text-center mt-2">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-500 font-medium hover:text-blue-300 transition-colors duration-200"
          >
            Login
          </Link>{" "}
        </p>
      </div>
    </div>
  );
};

export default SignUp;
