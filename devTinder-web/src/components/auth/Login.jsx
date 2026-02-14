import React from "react";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";

// validation schema
import { loginSchema } from "@/lib/validation/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { loginUser } from "../../store/actions/authActions";
import useToast from "../../hooks/useToast";

const Login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate()
    const { showSuccess, showError } = useToast();
    const { watch, control, formState: { errors, isValid }, getValues } = useForm({
        defaultValues: {
            email: "abc@gmail.com",
            password: "Abcde@123456789",
        },
        mode: "onChange",
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async () => {
        try {
            const data = getValues();
            const payload = {
                emailId: data.email,
                password: data.password,
            }
            const response = await dispatch(loginUser(payload)).unwrap();
            if (response.success) {
                console.log('response', response);
                showSuccess("Login successful!");
                navigate("/feed")
            }

        } catch (error) {
            console.log("Login failed caught in component:", error);
            const errorMessage = error?.response?.data?.message || error?.message || "Login failed. Please check your credentials.";
            showError(errorMessage);
        }
    }

    return (
        <div className="flex justify-center items-center mt-10 ">
            <div className="card card-border bg-base-100 w-96">
                <div className="card-body">
                    <h2 className="card-title text-center">Login</h2>
                    <div>
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Email</legend>
                            <Controller
                                name="email"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <>
                                        <input
                                            type="text"
                                            className="input"
                                            {...field}
                                        />
                                        {fieldState.error && (
                                            <span className="text-error">
                                                {fieldState.error.message}
                                            </span>
                                        )}
                                    </>
                                )}
                            />
                        </fieldset>
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Password</legend>
                            <Controller
                                name="password"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <>
                                        <input
                                            type="password"
                                            className="input"
                                            {...field}
                                        />
                                        {fieldState.error && (
                                            <span className="text-error">
                                                {fieldState.error.message}
                                            </span>
                                        )}
                                    </>
                                )}
                            />
                        </fieldset>
                    </div>
                    <div className="card-actions justify-end">
                        <button className="btn btn-primary" type="button" onClick={() => { onSubmit() }} disabled={!isValid}>Login</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
