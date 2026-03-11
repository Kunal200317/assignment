import React from 'react'

const Profile = () => {
    return (
        <div className="min-h-screen bg-white font-sans">
            <div className="px-5 py-6 border-b border-[#EBEBEB]">
                <h1 className="text-xl font-medium text-[#1D2226]">Account Settings</h1>
            </div>

            <div className="h-screen px-5 py-8 bg-gray-50">
                <div className="flex items-start space-x-4 mb-8">
                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                            alt="Profile"
                            className="w-20 h-20 rounded-full object-cover"
                        />
                        <button className="absolute bottom-0 right-0 bg-[#6C25FF] p-1.5 rounded-full border-2 border-white shadow-sm">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                                <circle cx="12" cy="13" r="4"></circle>
                            </svg>
                        </button>
                    </div>
                    <div className="pt-1">
                        <h2 className="text-lg font-semibold text-[#1D2226]">Marry Doe</h2>
                        <p className="text-sm text-[#1D2226]">Marry@Gmail.Com</p>
                    </div>
                </div>

                <div className="mb-10">
                    <p className="text-[#1D2226] text-sm leading-relaxed">
                        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
                    </p>
                </div>

                <div className="border-t border-dashed border-[#CBCBCB] mb-8"></div>

        
                <div className="border-t border-dashed border-[#CBCBCB]"></div>
            </div>
        </div>
    )
}

export default Profile
