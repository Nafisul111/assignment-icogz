import React from "react";
import { Bookmark, Heart } from "lucide-react"; // Using lucide-react icons (optional)
import { Link } from "react-router-dom";

const projects = [
    {
        title: "Stellar: Onboarding UI",
        image: "https://via.placeholder.com/300x200?text=Project+1",
    },
    {
        title: "Metrics Dashboard",
        image: "https://via.placeholder.com/300x200?text=Project+2",
    },
    {
        title: "Integration Panel",
        image: "https://via.placeholder.com/300x200?text=Project+3",
    },
    {
        title: "Welcome Back UI",
        image: "https://via.placeholder.com/300x200?text=Project+4",
    },
];

const MoreProjects = () => {
    return (
        <section className="py-10 px-4">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold">More by Eren</h2>
                <Link to="/" className="text-sm text-blue-700 hover:underline">
                    View profile
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 overflow-x-auto">
                {projects.map((project, idx) => (
                    <div
                        key={idx}
                        className="relative bg-gray-100 rounded-lg overflow-hidden group"
                    >
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-48 object-cover"
                        />

                        <div className="absolute inset-0 bg-black bg-opacity-30 text-white flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition">
                            <div className="text-sm font-medium truncate mb-2">
                                {project.title}
                            </div>
                            <div className="flex space-x-3">
                                <button className="bg-white text-black rounded-full p-2">
                                    <Bookmark size={16} />
                                </button>
                                <button className="bg-white text-black rounded-full p-2">
                                    <Heart size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default MoreProjects;
