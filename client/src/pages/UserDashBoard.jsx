import React, { useState } from "react";
import SideBar from "../components/userDashBoard/Sidebar";
import OverView from "../components/userDashBoard/OverView";
import Profile from "../components/userDashBoard/Profile";
import Application from "../components/userDashBoard/Application";

const UserDashbaord = () => {
  const [active, setActive] = useState("overview");
  return (
    <>
      <div className="flex h-[91vh]">
        <div className="w-3/17 ">
          <SideBar active={active} setActive={setActive} />
        </div>
        <div className="w-14/17 ">
          {active === "overview" && <OverView />}
          {active === "profile" && <Profile />}
          {active === "application" && <Application />}
        </div>
      </div>
    </>
  );
};

export default UserDashbaord;