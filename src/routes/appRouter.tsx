import { Route, Routes } from "react-router-dom";
import Home from "../pages/home";
import PersonalInfoForm from "../pages/personalInfo";
import PlanPage from "../pages/plan";
import AddOnsOptions from "../pages/addOns";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" Component={Home} />
      <Route path="/info" Component={PersonalInfoForm} />
      <Route path="/plan" Component={PlanPage} />
      <Route path="/add-ons" Component={AddOnsOptions} />
    </Routes>
  );
};

export default AppRoutes;
