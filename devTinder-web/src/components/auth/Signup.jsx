import React from 'react'
import { useForm, Controller } from 'react-hook-form'

import { signupSchema } from "@/lib/validation/signup.schema"
import { zodResolver } from '@hookform/resolvers/zod'
import { useDispatch } from 'react-redux'
import useToast from '../../hooks/useToast'
import { signupUser } from '../../store/actions/authActions'
import { useNavigate } from 'react-router-dom'


const Signup = () => {

    const dispatch = useDispatch();
    const { showSuccess, showError } = useToast();
    const navigate = useNavigate();

    const { control, getValues, formState: { errors, isValid } } = useForm({
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
        mode: "onChange",
        resolver: zodResolver(signupSchema),
    })

    const onSubmit = async () => {
        try {
            const data = getValues();
            const payload = {
                firstName: data.firstName,
                lastName: data.lastName,
                emailId: data.email,
                password: data.password,
            }
            const response = await dispatch(signupUser(payload)).unwrap();
            console.log('response', response);
            if (response.success) {
                const msg = response?.message || "Signup successful!"
                showSuccess(msg);
                navigate('/login')
            }

        } catch (error) {
            console.log("Signup failed caught in component:", error);
            const errorMessage = error?.response?.data?.message || error?.message || "Signup failed. Please check your credentials.";
            showError(errorMessage);
        }
    }

    return (
        <div className="flex justify-center items-center">
            <div className="card card-border bg-base-100 w-96">
                <div className="card-body">
                    <h2 className="card-title text-center">Sign Up</h2>
                    <div>
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">First Name</legend>
                            <Controller
                                name="firstName"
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
                            <legend className="fieldset-legend">Last Name</legend>
                            <Controller
                                name="lastName"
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
                            <legend className="fieldset-legend"> Password</legend>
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
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend"> Confirm Password</legend>
                            <Controller
                                name="confirmPassword"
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
                    <div className="card-actions justify-end mt-5">
                        <button className="btn btn-primary" type="button" onClick={() => { onSubmit() }} disabled={!isValid}>Signup</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Signup