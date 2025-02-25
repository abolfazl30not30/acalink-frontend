import React from 'react';

const UploadCvSection: React.FC = () => {

    return (
        <section className="bg-brandBlue-light py-16 flex justify-center">
            <div className="space-x-2 flex flex-col sm:flex-row">
                <span className="text-center pb-2 font-[500] text-3xl sm:text-2xl text-brandBlue border-b-[0.15rem] border-brandOrange-darkest">Upload Your CV</span>
                <span className="hidden sm:inline text-2xl text-brandBlue">__</span>
                <span className="mt-4 sm:mt-0 text-2xl text-brandBlue-darkest">Get recommended positions</span>
            </div>
        </section>
    );
};

export default UploadCvSection;
