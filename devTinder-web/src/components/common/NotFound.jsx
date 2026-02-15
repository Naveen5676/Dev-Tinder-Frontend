import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">

            <h1 className="text-5xl font-extrabold mb-4 bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                Lost in Space?
            </h1>
            <p className="text-lg text-base-content/70 mb-8 max-w-sm">
                The page you're looking for has drifted off into the digital void. Let's get you back on track.
            </p>
            <Link
                to="/feed"
                className="btn btn-primary btn-lg shadow-lg hover:shadow-primary/30 transition-all duration-300 gap-2"
            >
                <svg
                    xmlns="http://www.w3.org/1999/xlink"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                >
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                Return to Feed
            </Link>
        </div>
    );
};

export default NotFound;
