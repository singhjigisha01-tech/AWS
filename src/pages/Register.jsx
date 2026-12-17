
import React from "react";

function Register() {
  return (
    <div className="registration-page">

      <div className="registration-container">

        <div className="registration-header">
          <h1>Student Registration</h1>
          <p>Create your account and start your academic journey.</p>
        </div>

        <form>

          <h3>Personal Information</h3>

          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your full name" />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="Enter your email" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Mobile Number</label>
              <input type="tel" placeholder="Enter mobile number" />
            </div>

            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Gender</label>
              <select>
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Address</label>
              <input type="text" placeholder="Enter your address" />
            </div>
          </div>

          <hr />

          <h3>Academic Information</h3>

          <div className="form-row">
            <div className="form-group">
              <label>Course</label>
              <select>
                <option>Select Course</option>
                <option>BCA</option>
                <option>BBA</option>
                <option>B.Com</option>
                <option>MCA</option>
                <option>MBA</option>
              </select>
            </div>

            <div className="form-group">
              <label>Semester</label>
              <select>
                <option>Select Semester</option>
                <option>1st Semester</option>
                <option>2nd Semester</option>
                <option>3rd Semester</option>
                <option>4th Semester</option>
                <option>5th Semester</option>
                <option>6th Semester</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Enrollment Number</label>
              <input type="text" placeholder="Enter enrollment number" />
            </div>

            <div className="form-group">
              <label>Passing Year</label>
              <input type="number" placeholder="Enter passing year" />
            </div>
          </div>

          <hr />

          <h3>Account Information</h3>

          <div className="form-row">
            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Create password" />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" placeholder="Confirm password" />
            </div>
          </div>

          <div className="registration-buttons">
            <button type="submit" className="register-btn">
              Register Now
            </button>
          </div>

          <p className="login-text">
            Already have an account? <a href="/login">Login Here</a>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Register;
