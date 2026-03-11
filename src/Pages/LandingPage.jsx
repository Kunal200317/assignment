import { Link } from 'react-router-dom'

function LandingPage() {
    return (
        <div className="h-screen  flex flex-col justify-end px-4 pb-6 font-sans overflow-hidden">
            <div className="bg-gray-50 w-full max-w-md mx-auto h-full px-6 pb-10 flex flex-col justify-end ">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-[#1D2226] mb-2">
                        Welcome to PopX
                    </h1>
                    <p className="text-lg text-[#6A737D]">
                        Lorem ipsum dolor sit amet,<br />
                        consectetur adipiscing elit,
                    </p>
                </div>

                <div className="space-y-3">
                    <Link
                        to="/signup"
                        className="w-full bg-[#6C25FF] text-white py-3.5 rounded-md font-semibold text-center block text-base transition-opacity hover:opacity-90 active:scale-[0.98]"
                    >
                        Create Account
                    </Link>

                    <Link
                        to="/login"
                        className="w-full bg-[#DBC9FF] text-[#1D2226] py-3.5 rounded-md font-semibold text-center block text-base transition-opacity hover:opacity-90 active:scale-[0.98]"
                    >
                        Already Registered? Login
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default LandingPage
