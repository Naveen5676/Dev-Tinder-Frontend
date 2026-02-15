import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm, useFieldArray } from "react-hook-form";
import { getFeed, sendConnection } from "../../store/actions/feedAction";
import useToast from "../../hooks/useToast";

const Feed = () => {
    const dispatch = useDispatch();
    const { showSuccess, showError } = useToast();
    const { isLoading } = useSelector((state) => state.feed);

    const { control, setValue, watch, getValues } = useForm({
        defaultValues: {
            feedItems: [],
            page: 1,
            hasMore: true
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "feedItems"
    });

    const page = watch("page");
    const hasMore = watch("hasMore");

    const fetchFeed = async (currentPage) => {
        try {
            const response = await dispatch(getFeed({ page: currentPage, limit: 10 })).unwrap();
            const data = response.data || [];
            if (data.length === 0) {
                setValue("hasMore", false);
            } else {
                append(data);
            }
        } catch (error) {
            showError("Failed to fetch feed");
        }
    };

    useEffect(() => {
        fetchFeed(page);
    }, []);

    const handleInteraction = async (status, toUserId) => {
        try {
            await dispatch(sendConnection({ status, toUserId })).unwrap();
            remove(0); // Remove the current card locally

            // Check if we need to load more
            const remainingCount = getValues("feedItems").length;
            if (remainingCount < 3 && hasMore) {
                const nextPage = page + 1;
                setValue("page", nextPage);
                fetchFeed(nextPage);
            }
        } catch (error) {
            showError("Action failed. Try again.");
        }
    };

    const feedItems = watch("feedItems") || [];

    if (feedItems.length === 0) {
        if (isLoading && page === 1) {
            return (
                <div className="flex justify-center items-center min-h-[60vh]">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            );
        }
        return (
            <div className="text-center mt-20 px-4">
                <div className="max-w-md mx-auto p-8 rounded-3xl bg-base-200 shadow-inner">
                    <h2 className="text-3xl font-bold opacity-80 mb-2">No more profiles today!</h2>
                    <p className="text-base-content/60 mb-6">Check back later for new connections.</p>
                    <button onClick={() => fetchFeed(1)} className="btn btn-outline btn-primary">Refresh Feed</button>
                </div>
            </div>
        );
    }

    const currentProfile = feedItems[0];

    return (
        <div className="flex justify-center items-start mt-10 px-4">
            <div className="card w-96 bg-base-100 shadow-xl border border-base-200 transform transition-all duration-500">
                <figure className="px-4 pt-4">
                    <img
                        src={currentProfile.photoUrl || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"}
                        alt={currentProfile.firstName}
                        className="rounded-xl h-64 w-full object-cover shadow-inner"
                    />
                </figure>
                <div className="card-body">
                    <h2 className="card-title text-2xl">
                        {currentProfile.firstName} {currentProfile.lastName}
                        {currentProfile.age && <span className="ml-2 text-sm opacity-50 font-normal">{currentProfile.age}</span>}
                    </h2>
                    <p className="line-clamp-3 text-base-content/80 text-sm italic mt-1">
                        "{currentProfile.about || "No bio available"}"
                    </p>

                    <div className="card-actions justify-center gap-4 mt-6">
                        <button
                            onClick={() => handleInteraction("ignored", currentProfile._id)}
                            className="btn btn-circle btn-outline btn-error hover:scale-110 active:scale-95 transition-all shadow-md group"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <button
                            onClick={() => handleInteraction("interested", currentProfile._id)}
                            className="btn btn-circle btn-primary hover:scale-110 active:scale-95 transition-all shadow-lg group"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:scale-125" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Feed;