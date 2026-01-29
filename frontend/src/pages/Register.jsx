import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const handleRegister = async (formData) => {
    try {
      await API.post("/register", formData);
      alert("Registration successful");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.detail || "Registration failed");
    }
  };

  return (
    // call handleRegister({...}) on submit
    <button onClick={() =>
      handleRegister({
        name: "Shamanyu",
        email: "shamanyu@test.com",
        password: "123456",
        age: 22,
        gender: "Male",
        yoga_experience: true
      })
    }>
      Register
    </button>
  );
}

export default Register;

