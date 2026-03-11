import { useNavigate } from "react-router-dom"

export const Signup = () => {
    const navigate = useNavigate()
    const handleSubmit = (e) => {
        e.preventDefault()
        navigate('/login')
    }

    return (
        <div className="h-screen  flex flex-col justify-end px-4 pb-6 font-sans overflow-hidden">
            <div className="bg-gray-50 w-full max-w-md mx-auto h-full px-6 pb-10 flex flex-col justify-endl pt-10">
                <h1 className="text-3xl font-bold text-[#1D2226] mb-6 leading-tight">
                    Create your<br />PopX account
                </h1>

                <form className="space-y-4 pr-1" >

                    <div className="relative border border-[#CBCBCB] rounded-md px-3 py-2.5">
                        <label className="absolute -top-3 left-3 bg-white px-1 text-[#6C25FF] text-xs font-medium">
                            Full Name<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Enter name"
                            className="w-full outline-none text-[#1D2226] placeholder-[#CBCBCB] text-sm"
                        />
                    </div>


                    <div className="relative border border-[#CBCBCB] rounded-md px-3 py-2.5">
                        <label className="absolute -top-3 left-3 bg-white px-1 text-[#6C25FF] text-xs font-medium">
                            Phone number<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Enter phone number"
                            className="w-full outline-none text-[#1D2226] placeholder-[#CBCBCB] text-sm"
                        />
                    </div>


                    <div className="relative border border-[#CBCBCB] rounded-md px-3 py-2.5">
                        <label className="absolute -top-3 left-3 bg-white px-1 text-[#6C25FF] text-xs font-medium">
                            Email address<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="email"
                            placeholder="Enter email address"
                            className="w-full outline-none text-[#1D2226] placeholder-[#CBCBCB] text-sm"
                        />
                    </div>


                    <div className="relative border border-[#CBCBCB] rounded-md px-3 py-2.5">
                        <label className="absolute -top-3 left-3 bg-white px-1 text-[#6C25FF] text-xs font-medium">
                            Password<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="password"
                            placeholder="Enter password"
                            className="w-full outline-none text-[#1D2226] placeholder-[#CBCBCB] text-sm"
                        />
                    </div>


                    <div className="relative border border-[#CBCBCB] rounded-md px-3 py-2.5">
                        <label className="absolute -top-3 left-3 bg-white px-1 text-[#6C25FF] text-xs font-medium">
                            Company name
                        </label>
                        <input
                            type="text"
                            placeholder="Company Name"
                            className="w-full outline-none text-[#1D2226] placeholder-[#CBCBCB] text-sm"
                        />
                    </div>


                    <div className="pt-1">
                        <p className="text-[#1D2226] font-medium mb-2 text-sm">
                            Are you an Agency?<span className="text-red-500">*</span>
                        </p>
                        <div className="flex items-center space-x-6">
                            <label className="flex items-center cursor-pointer">
                                <input type="radio" name="agency" className="size-5 cursor-pointer accent-[#6C25FF]" defaultChecked />
                                <span className="ml-2 text-[#1D2226] text-sm">Yes</span>
                            </label>

                            <label className="flex items-center cursor-pointer">
                                <input type="radio" name="agency" className=" size-5 cursor-pointer accent-[#6C25FF]" />
                                <span className="ml-2 text-[#1D2226] text-sm">No</span>
                            </label>
                        </div>
                    </div>

                </form>

                <div className="mt-auto pb-4 pt-4">
                    <button onClick={handleSubmit} className="w-full cursor-pointer bg-[#6C25FF] text-white py-3.5 rounded-md font-semibold text-base transition-opacity hover:opacity-90 active:scale-[0.98]">
                        Create Account
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Signup
