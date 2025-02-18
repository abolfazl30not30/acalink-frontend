import React from 'react';

const FundedPositionSection: React.FC = () => {

    const subjects = [
        "Computer science",
        "Mechanical engineering",
        "Biological sciences",
        "Business & Management",
        "Physics",
        "Social sciences",
        "Data science & AI",
        "Health & Medicine",
        "Mathematics",
        "Education",
    ];

    return (
        <section className="bg-brandBlue-darkest py-10 flex justify-center">
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="text-center text-white text-3xl font-[500] mb-8">Funded PhD positions in</h2>
                <div className="flex flex-wrap justify-center gap-3">
                    {subjects.map((subject, index) => (
                        <button
                            key={index}
                            className="inline-block text-brandBlue-darkest bg-white hover:bg-brandBlue-light pointer-cursor px-3 py-2 rounded-xl">
                            {subject}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FundedPositionSection;
