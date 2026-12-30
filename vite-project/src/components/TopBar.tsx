import { SearchBar } from "./SearchBar";
import { TopBarElement } from "./TopBarElement";
import { TopBarElementWithDropDown } from "./TopBarElementWithDropDown";
import { Home, Users, Briefcase, MessageSquare, Bell, UserCircle, LayoutGrid, GraphStar } from "lucide-react";

export function TopBar() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginLeft: "80px",
        marginRight: "80px",
        padding: "4px",
        backgroundColor : "#FFFFFF",
        borderBottom: "2px solid #E0E0E0"
      }}
    >
      {/* Main Left */}
      <div style={{ display: "flex", padding: "4px", alignItems: "center", gap: "8px" }}>
            {/* Icon Badge Container */}
        <div
            style={{
            width: "36px",
            height: "36px",
            borderRadius: "40%", // Change to "8px" for a rounded square
            backgroundColor: "#d0dfec", // Very light LinkedIn blue (or "#F3F2EF" for light gray)
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            }}
        >
            <GraphStar size = {60} color = "#0A66C2"/>
        </div>
        

        <div>
          <SearchBar placeholderT={"Search"}/>
        </div>
      </div>

      {/* Main Right */}
      <div
        style={{
          display: "flex",
          flex: 1,
          justifyContent: "space-between",
          marginLeft: "100px",
          padding: "4px",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "15px", padding: "2px" }}>
          <TopBarElement selected = {true} title={"Home"} icon={<Home size={22} />} />
          <TopBarElement selected = {false} title={"My Network"} icon={<Users size={22} />} />
          <TopBarElement selected = {false} title={"Jobs"} icon={<Briefcase size={22}  />} />
          <TopBarElement selected = {false} title={"Messages"} icon={<MessageSquare size={22} />} />
          <TopBarElement selected = {false} title={"Notifications"} icon={<Bell size={22}  />} />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "15px", padding: "2px" }}>
          <TopBarElementWithDropDown selected = {false} title={"Me"} icon={<UserCircle size={22} color = "#797575"/> } />
          <TopBarElementWithDropDown selected = {false} title={"Business"} icon={<LayoutGrid size={22} color = "#797575"/>} />
        </div>
      </div>
    </div>
  );
}
