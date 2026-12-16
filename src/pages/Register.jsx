import { Link } from "react-router-dom";
function Register() {
    return (
        <>
            <div className="register-section">

                <h1>Student Registration</h1>
                <p>Create your student account</p>

                <form>
                    <label>Full Name</label>
                    <input type="text" placeholder="Enter your name" />

                    <label>Email Address</label>
                    <input type="email" placeholder="Enter your email" />

                    <label>Password</label>
                    <input type="password" placeholder="Enter password" />

                    <label>Confirm Password</label>
                    <input type="password" placeholder="Confirm password" />

                    <label>Phone Number</label>
                    <input type="tel" placeholder="Enter phone number" />

                    <label>Gender</label>
                    <select>
                        <option>Select Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                    </select>

                    <label>Course</label>
                    <select>
                        <option>Select Course</option>
                        <option>BCA</option>
                        <option>BBA</option>
                        <option>B.Com</option>
                        <option>MCA</option>
                    </select>

                    <button type="submit">Register Now</button>

                    
                </form>

            </div>
        </>
    );
}

export default Register;
