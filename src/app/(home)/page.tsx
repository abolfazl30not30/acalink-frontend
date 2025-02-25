import Header from "@/components/home/Header";
import FundedPositionSection from "@/components/home/FundendPositionSection";
import UploadCvSection from "@/components/home/UplaodCvSection";
import ForProfessorsSection from "@/components/home/ForProfessorsSection";

export default function Home() {
    return (
        <div className="">
            <Header/>
            <FundedPositionSection/>
            <UploadCvSection/>
            <ForProfessorsSection/>
        </div>
    );
}
