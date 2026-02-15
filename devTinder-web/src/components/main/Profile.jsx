import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Link } from "react-router-dom";

import { getProfile } from "../../store/actions/profileAction";

const Profile = () => {
  const dispatch = useDispatch();

  const [userProfile, setUserProfile] = useState()



  const fetchUserProfile = async () => {
    try {
      const response = await dispatch(getProfile()).unwrap();
      setUserProfile(response?.data);
    } catch (error) {
      console.log(error);
      const msg = error?.response?.data?.message || "Failed to fetch profile";
      toast.error(msg);
    }
  }


  useEffect(() => {
    fetchUserProfile();
  }, [dispatch]);


  if (!userProfile) {
    return <div className="text-center mt-10">User not found</div>;
  }

  return (
    <div className="flex justify-center mt-10">
      <div className="card w-96 bg-base-100 shadow-xl">
        <figure className="px-10 pt-10">
          <img
            src={userProfile.photoUrl || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"}
            alt="Profile"
            className="rounded-xl w-32 h-32 object-cover"
          />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="card-title">
            {userProfile.firstName} {userProfile.lastName}
          </h2>
          {userProfile.age && <p>Age: {userProfile.age}</p>}
          {userProfile.gender && <p>Gender: {userProfile.gender}</p>}
          <p>{userProfile.about}</p>
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {(userProfile.skills && userProfile.skills.length > 0) &&
              userProfile.skills.map((skill, index) => (
                <span key={index} className="badge badge-primary">
                  {skill}
                </span>
              ))}
          </div>
          <div className="card-actions mt-4">
            <Link to="/profile/edit" className="btn btn-primary">
              Edit Profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;