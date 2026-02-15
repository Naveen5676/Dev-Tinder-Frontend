import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile, getProfile } from "../../store/actions/profileAction";
import { useNavigate } from "react-router-dom";
import useToast from "../../hooks/useToast";

const EditProfile = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { UserProfile } = useSelector((state) => state.profile);
    const { showSuccess, showError } = useToast();

    const {
        control,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm();

    const populateForm = (data) => {
        setValue("firstName", data.firstName);
        setValue("lastName", data.lastName);
        setValue("age", data.age);
        setValue("gender", data.gender);
        setValue("photoUrl", data.photoUrl);
        setValue("about", data.about);
        setValue("skills", data.skills ? data.skills.join(", ") : "");
    };

    const fetchProfile = async () => {
        try {
            const response = await dispatch(getProfile()).unwrap();
            console.log(response);
            populateForm(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        if (!UserProfile) {
            fetchProfile();
        } else {
            populateForm(UserProfile);
        }
    }, [UserProfile, dispatch, setValue]);


    const convertSkills = (skills) => {
        if (typeof skills === "string" && skills.trim() !== "") {
            return skills.split(",").map((s) => s.trim());
        }
        return [];
    }

    const onSubmit = async (data) => {
        try {
            // Convert skills string back to array if modified
            const formattedData = {
                ...data,
                skills: convertSkills(data.skills),
                age: Number(data.age), // Ensure age is a number
            };

            const response = await dispatch(updateProfile(formattedData)).unwrap();
            if (response?.success) {
                const msg = response?.message || "Profile updated successfully!"
                showSuccess(msg);
                navigate("/profile");
            }

        } catch (error) {
            console.log("Update failed caught in component:", error);
            const errorMessage = error?.response?.data?.message || error?.message || (typeof error === 'string' ? error : "Update failed.");
            showError(errorMessage);
        }
    };



    return (
        <div className="flex justify-center mt-10 mb-10">
            <div className="card w-96 bg-base-100 shadow-xl">
                <div className="card-body">
                    <h2 className="card-title justify-center">Edit Profile</h2>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        {/* First Name */}
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">First Name</span>
                            </label>
                            <Controller
                                name="firstName"
                                control={control}
                                rules={{ required: "First Name is required" }}
                                render={({ field }) => (
                                    <input
                                        {...field}
                                        type="text"
                                        className="input input-bordered w-full"
                                    />
                                )}
                            />
                            {errors.firstName && (
                                <span className="text-error text-sm">
                                    {errors.firstName.message}
                                </span>
                            )}
                        </div>

                        {/* Last Name */}
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Last Name</span>
                            </label>
                            <Controller
                                name="lastName"
                                control={control}
                                render={({ field }) => (
                                    <input
                                        {...field}
                                        type="text"
                                        className="input input-bordered w-full"
                                    />
                                )}
                            />
                        </div>

                        {/* Age */}
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Age</span>
                            </label>
                            <Controller
                                name="age"
                                control={control}
                                rules={{ min: { value: 18, message: "Age must be at least 18" } }}
                                render={({ field }) => (
                                    <input
                                        {...field}
                                        type="number"
                                        className="input input-bordered w-full"
                                    />
                                )}
                            />
                            {errors.age && (
                                <span className="text-error text-sm">{errors.age.message}</span>
                            )}
                        </div>

                        {/* Gender */}
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Gender</span>
                            </label>
                            <Controller
                                name="gender"
                                control={control}
                                render={({ field }) => (
                                    <select {...field} className="select select-bordered w-full">
                                        <option value="">Select Gender</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                )}
                            />
                        </div>

                        {/* Photo URL */}
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Photo URL</span>
                            </label>
                            <Controller
                                name="photoUrl"
                                control={control}
                                render={({ field }) => (
                                    <input
                                        {...field}
                                        type="text"
                                        className="input input-bordered w-full"
                                    />
                                )}
                            />
                        </div>

                        {/* About */}
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">About</span>
                            </label>
                            <Controller
                                name="about"
                                control={control}
                                render={({ field }) => (
                                    <textarea
                                        {...field}
                                        className="textarea textarea-bordered w-full"
                                    ></textarea>
                                )}
                            />
                        </div>

                        {/* Skills */}
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Skills (comma separated)</span>
                            </label>
                            <Controller
                                name="skills"
                                control={control}
                                render={({ field }) => (
                                    <input
                                        {...field}
                                        type="text"
                                        className="input input-bordered w-full"
                                        placeholder="Javascript, React, Node.js"
                                    />
                                )}
                            />
                        </div>

                        <div className="card-actions justify-end mt-4">
                            <button type="submit" className="btn btn-primary w-full">
                                Save Profile
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditProfile;
