import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { getConnections } from '../../store/actions/connectionsActions'
import { useForm } from 'react-hook-form'

const Connections = () => {

    const dispatch = useDispatch()

    const { setValue, watch, getValues } = useForm({
        defaultValues: {
            connections: []
        }
    })


    const fetchConnections = async () => {
        try {

            const response = await dispatch(getConnections()).unwrap();
            if (response?.success) {
                setValue("connections", response.data);
            }

        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        fetchConnections();
    }, []);


    const connections = watch("connections") || [];

    return (
        <div className="container mx-auto mt-10 px-4 mb-20">
            <h1 className="text-3xl font-bold text-center mb-8 bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                My Connections
            </h1>

            {connections.length === 0 ? (
                <div className="text-center mt-20 opacity-50">
                    <p className="text-xl italic">No connections yet. Keep exploring!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
                    {connections.map((user) => (
                        <div key={user._id} className="card w-full max-w-sm bg-base-100 shadow-xl border border-base-200 hover:shadow-2xl transition-all duration-300">
                            <figure className="px-4 pt-4">
                                <img
                                    src={user.photoUrl || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"}
                                    alt={user.firstName}
                                    className="rounded-xl h-48 w-full object-cover"
                                />
                            </figure>
                            <div className="card-body py-4 px-6">
                                <h2 className="card-title text-xl">
                                    {user.firstName} {user.lastName}
                                    {user.age && <span className="text-sm font-normal opacity-60">, {user.age}</span>}
                                </h2>
                                <p className="text-sm opacity-70 line-clamp-2 italic mb-2">
                                    {user.about || "No bio available"}
                                </p>
                                <div className="card-actions justify-end">
                                    <button className="btn btn-outline btn-primary btn-sm">Message</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Connections;