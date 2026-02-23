import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm, useFieldArray } from "react-hook-form";
import { getRequests, postRequestReview } from "../../store/actions/connectionsActions";
import { sendConnection } from "../../store/actions/feedAction";
import useToast from "../../hooks/useToast";

const Requests = () => {
    const dispatch = useDispatch();
    const { showSuccess, showError } = useToast();
    const { loading } = useSelector((state) => state.connections);

    const { control, setValue, watch, getValues } = useForm({
        defaultValues: {
            requestItems: []
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "requestItems"
    });

    const fetchRequests = async () => {
        try {
            const response = await dispatch(getRequests()).unwrap();
            if (response.success) {
                append(response.data);
            }
        } catch (error) {
            const msg = error?.response?.data?.message || error?.message || "Failed to fetch requests";
            showError(msg);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleInteraction = async (status, requestId, toUserId) => {
        try {
            // Using the same API style as feed for reviewing
            // status can be 'interested' (Accept) or 'ignored' (Reject)
            const response = await dispatch(postRequestReview({ status, requestId })).unwrap();

            if (response.success) {
                remove(0); // Remove current card locally
                showSuccess(response.message);
            }
        } catch (error) {
            const msg = error?.response?.data?.message || error?.message || "Action failed. Try again.";
            showError(msg);
        }
    };

    const requestItems = watch("requestItems") || [];

    if (requestItems.length === 0) {
        if (loading) {
            return (
                <div className="flex justify-center items-center min-h-[60vh]">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            );
        }
        return (
            <div className="text-center mt-20 px-4">
                <div className="max-w-md mx-auto p-12 rounded-3xl bg-base-200 border border-base-300 shadow-inner">
                    <div className="text-6xl mb-4">📭</div>
                    <h2 className="text-3xl font-bold opacity-80 mb-2">No pending requests</h2>
                    <p className="text-base-content/60 mb-6">You're all caught up! New requests will appear here.</p>
                    <button onClick={fetchRequests} className="btn btn-outline btn-primary">Refresh</button>
                </div>
            </div>
        );
    }

    const currentRequest = requestItems[0];
    const user = currentRequest.fromUserId;

    return (
        <div className="flex flex-col items-center mt-10 px-4 mb-20">
            <h1 className="text-3xl font-bold mb-8 bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                Connection Requests
            </h1>

            <div className="card w-full max-w-sm bg-base-100 shadow-2xl border border-base-200 transform transition-all duration-500 overflow-hidden">
                <figure className="relative h-72">
                    <img
                        src={user.photoUrl || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"}
                        alt={user.firstName}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-black/70 to-transparent text-white">
                        <h2 className="text-2xl font-bold">
                            {user.firstName} {user.lastName}
                            {user.age && <span className="ml-2 text-lg font-normal opacity-80">{user.age}</span>}
                        </h2>
                    </div>
                </figure>
                <div className="card-body bg-base-100 pb-8">
                    <p className="text-base-content/70 italic text-sm mb-6 line-clamp-4">
                        "{user.about || "Interested in connecting!"}"
                    </p>

                    <div className="card-actions grid grid-cols-2 gap-4">
                        <button
                            onClick={() => handleInteraction("rejected", currentRequest._id, user._id)}
                            className="btn btn-outline btn-error gap-2 hover:scale-105 active:scale-95 transition-all shadow-md"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            Reject
                        </button>
                        <button
                            onClick={() => handleInteraction("accepted", currentRequest._id, user._id)}
                            className="btn btn-primary gap-2 hover:scale-105 active:scale-95 transition-all shadow-lg"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            Accept
                        </button>
                    </div>
                </div>
            </div>

            <p className="mt-8 text-sm opacity-40 font-medium tracking-widest uppercase">
                {requestItems.length} {requestItems.length === 1 ? 'request' : 'requests'} remaining
            </p>
        </div>
    );
};

export default Requests;
