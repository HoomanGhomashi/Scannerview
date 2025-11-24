import React, { use } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from "react-router-dom";
import type { FormSignup } from "../types/SignupPageTypes";
import "../styles/SignupPage.css";
import { Button } from "../components/ui/Button";

export function SignupPage() {
    const { register, handleSubmit, formState: { errors } } = useForm<FormSignup>();
    const navigate = useNavigate();
    const onSubmit = (data: FormSignup) => {
        localStorage.setItem("user", JSON.stringify(data));
        // console.log(data);
        navigate("/");   // هر صفحه‌ای که خواستی

    }

    return (
        <div className="signup-container">
            <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
                <h1>Signup</h1>

                <div className="form-group">
                    <label htmlFor="username">Username</label>
                    <input type="text" id="username" {...register("username", {
                        required: "Username is required"
                    })} />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="text" id="email" {...register("email", {
                        required: "Email is required",
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Invalid email format"
                        }
                    })} />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" {...register("password", {
                        required: "Password is required",
                        minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters"
                        }
                    })} />
                    {errors.password && <p className="error">{errors.password.message}</p>}
                </div>

                <button type="submit" className="signup-btn">Sign Up</button>
            </form>
        </div>
    );

}