import { use } from "react";
import { data } from "react-router-dom";
import { useForm } from 'react-hook-form'
import type { FormInformation } from "../types/UserInfoTypes";
export const UserInfo = () => {
    const userdetails = JSON.parse(localStorage.getItem("user") || "null");
    const { register, handleSubmit } = useForm<FormInformation>();
    const onSubmit = (data: FormInformation) => {
        localStorage.setItem("user", JSON.stringify({ ...userdetails, ...data }));
        console.log(data);
    }
    return (
        <div>
            <div>
                <h1>{userdetails ? "User Details:" : "No user logged in."}</h1>
                {
                    userdetails && (
                        <div>
                            <p>Username: {userdetails.username}</p>
                            <p>Email: {userdetails.email}</p>
                        </div>
                    )
                }
            </div >
            <hr />
            <div>
                <h2>InfoPersonnelement :</h2>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-group">
                        <label htmlFor="age">Age</label>
                        <input type="number" id="age" {...register("age")} name="age" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="height">Height</label>
                        <input type="number" id="height" {...register("height")} name="height" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="weight">Weight</label>
                        <input type="number" id="weight" {...register("weight")} name="weight" />
                    </div>
                    <button type="submit" className="info-btn">Submit Info</button>
                </form>
            </div >
        </div >

    )
}