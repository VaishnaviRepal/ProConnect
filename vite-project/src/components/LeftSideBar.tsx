import {ProfileCard} from "./ProfileCard";
import {AnalyticsCard} from "./AnalyticsCard";

export function LeftSideBar(){
    return(
        <div style = {{
            border : "2px gray"
        }}>
            
            <div style={{ backgroundColor: 'Lightgray', minHeight: '100vh', padding: '24px' }}>
                <ProfileCard
                    bannerUrl="https://www.shutterstock.com/blog/wp-content/uploads/sites/5/2022/08/linkedin_banners_create_cover.jpg?w=1250&h=1120&crop=1"
                    profileImgUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYNweydSX0anZFuqNGr9IOEfLYyj_FmOpqWnxSpjRvUxgo6gZQv0ZqRRw&s=10"
                    name="Avyaan Deshpande"
                    jobPosition="Ex-Intern @ ISRO ISTRAC | Open Source Contributor SWOC(S7) | ..."
                    location="Pune/Pimpri-Chinchwad Area"
                    companyName="Social Winter of Code (SWOC)"
                    companyLogoUrl="https://placeholder.com"
                />
            </div>

            <AnalyticsCard />
            
        </div>
    )
}