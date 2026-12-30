
import React from 'react'
import { homeemail } from '../../assest/images/img'

const Homeemail = () => {
    return (
        <section
            className="bg-cover md:bg-fixed bg-[position:center_105%] md:bg-[position:center_85%] bg-no-repeat px-5 py-8 md:py-10"
            style={{ backgroundImage: `url(${homeemail})` }}
        >
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

                {/* Left Content */}
                <div className="text-center md:text-left shrink-0">
                    <h2 className="sm:text-2 md:text-[25px] font-bold text-secondary txt-primary">
                        Join Our Newsletter
                    </h2>

                    <p className="text-sm md:text-3 txt-secondary mt-2">
                        Get natural skincare tips and exclusive offers.
                    </p>
                </div>

                {/* Email Form */}
                <form className="flex w-full md:max-w-xl items-center border border-[#d9d5c8] bg-white/70 rounded-full p-1">

                    <input
                        type="email"
                        placeholder="Enter your email address"
                        required
                        className="w-full min-w-0 bg-transparent px-5 py-3 text-sm outline-none text-[#164333] placeholder:text-gray-500"
                    />

                    <button
                        type="submit"
                        className="shrink-0 rounded-full bg-[#164333] px-7 md:px-10 py-3 text-sm font-medium text-white hover:bg-[#43AA5C] transition duration-300"
                    >
                        Subscribe
                    </button>

                </form>

            </div>
        </section>
    )
}

export default Homeemail
