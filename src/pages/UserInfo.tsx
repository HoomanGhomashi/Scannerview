import { useForm } from 'react-hook-form'
import type { FormInformation } from "../types/UserInfoTypes";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/UserInfo.css";
import { Button } from "../components/ui/Button";
import React, { use } from "react";

export const UserInfo = () => {
    const userdetails = JSON.parse(localStorage.getItem("user") || "null");
    const { register, handleSubmit } = useForm<FormInformation>();
    console.log(userdetails);
    const loadData = JSON.parse(localStorage.getItem("user") || "null");

    const onSubmit = (data: FormInformation) => {
        localStorage.setItem("user", JSON.stringify({ ...userdetails, ...data }));
        console.log(data);

    }
    return (
        <React.Fragment>

            <div className="user-info-page">
                <div className="user-card">
                    <h1>{userdetails ? "User Details" : "No user logged in"}</h1>

                    {userdetails && (
                        <div className="user-details">
                            <p><strong>Username:</strong> {userdetails.username}</p>
                            <p><strong>Email:</strong> {userdetails.email}</p>
                        </div>
                    )}
                </div>

                <hr className="my-4" />

                <div className="info-form-card-container">
                    <div className="info-form-card">
                        <h2>Personal Information</h2>

                        <form onSubmit={handleSubmit(onSubmit)} className="info-form">
                            <div className="form-group">
                                <label htmlFor="age">Age</label>
                                <input type="number" id="age" {...register("age")} />
                            </div>

                            <div className="form-group">
                                <label htmlFor="height">Height (cm)</label>
                                <input type="number" id="height" {...register("height")} />
                            </div>

                            <div className="form-group">
                                <label htmlFor="weight">Weight (kg)</label>
                                <input type="number" id="weight" {...register("weight")} />
                            </div>

                            <Button type="submit" fullWidth>
                                Save Information
                            </Button>

                        </form>
                    </div>
                    <div className="my-3 mx-3">
                        <h4 >LoadData</h4>
                        <div className="user-details">
                            <p><strong>Age:</strong> {loadData.age}</p>
                            <p><strong>Weight:</strong> {loadData.weight}</p>
                            <p><strong>Height:</strong> {loadData.height}</p>
                        </div>
                    </div>

                </div>
            </div >

        </React.Fragment>

    )
}