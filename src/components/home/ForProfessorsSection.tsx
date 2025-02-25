import React from 'react';
import Image from 'next/image';


const ForProfessorsSection: React.FC = () => {

    return (
        <header className="-z-20 py-28 md:py-10  relative bg-mainBackground">
            <span className="-z-10 bg-white -rotate-[0.524rad] absolute top-5 shadow -left-20 md:-left-16 text-brandBlue  text-2xl py-2 text-center px-24 font-[500] text-2xl ">For Professors</span>
            <div className="flex 2xl:justify-center">
                <div className="items-center flex flex-col-reverse md:flex-row gap-10">
                    <div>
                        <div className="w-full max-w-3xl mx-auto">
                            <Image
                                src="/Image/forProfessorsImage.svg"
                                alt="the professor find the student svg"
                                layout="responsive"
                                width={600}
                                height={400}
                            />
                        </div>
                    </div>
                    <div className="p-4 md:p-10">
                        <div className="text-center md:text-left">
                            <h2 className="text-3xl font-medium text-brandDarkGray-darkest">No more sifting through endless
                                emails/applications </h2>
                            <h3 className="mt-5 text-2xl text-brandDarkGray-light ">Our AI finds the best candidates for
                                you. </h3>
                        </div>
                        <div className="mt-10 md:pl-10 flex flex-col justify-center">
                            <div className="flex justify-center md:justify-start">
                                <div className="block md:hidden mx-5 md:mx-10 w-10 md:w-18 transform -scale-x-100   ">
                                    <Image
                                        src="/Image/arrow.svg"
                                        alt="arrow svg image"
                                        layout="responsive"
                                        width={200}
                                        height={300}
                                    />
                                </div>
                                <div>
                                <span
                                    className="pb-3 font-bold text-2xl sm:text-3xl md:text-3xl text-brandBlue-darkest border-b-[0.15rem] border-brandOrange-darkest">Post your position</span>
                                </div>
                                <div className="mx-5 md:mx-10 w-10 md:w-18">
                                    <Image
                                        src="/Image/arrow.svg"
                                        alt="arrow svg image"
                                        layout="responsive"
                                        width={200}
                                        height={300}
                                    />
                                </div>
                            </div>
                            <div className="md:pl-8 mt-7 md:mt-5 text-center md:text-left">
                                <h1 className="text-3xl font-medium text-brandDarkGray-darkest">We’ll find you top-matched
                                    candidates worldwide</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default ForProfessorsSection;
