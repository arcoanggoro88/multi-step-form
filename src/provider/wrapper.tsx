import { Link, useLocation, useNavigate } from "react-router-dom";
import BgDesktop from "../assets/bg-sidebar-desktop.svg";
import BgMobile from "../assets/bg-sidebar-mobile.svg";
import { ArrowLeft } from "lucide-react";

const desktopNav = [
  {
    id: 1,
    name: "Step 1",
    desc: "Your Info",
    link: "/info",
  },
  {
    id: 2,
    name: "Step 2",
    desc: "Select Plan",
    link: "/plan",
  },
  {
    id: 3,
    name: "Step 3",
    desc: "Add-ons",
    link: "#",
  },
  {
    id: 4,
    name: "Step 4",
    desc: "Summary",
    link: "#",
  },
];

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const pathname = location.pathname;
  const isHome = pathname === "/";

  const navigate = useNavigate();

  const handleNextPage = () => {
    const findCurrentIndex = desktopNav.findIndex((e) => e.link === pathname);
    const nextUrl = desktopNav[findCurrentIndex + 1];
    navigate(nextUrl.link);
  };

  return (
    <section className="min-h-screen bg-blue-50 flex items-center justify-center relative">
      {/* MOBILE NAV */}
      <nav className="absolute top-0 sm:hidden w-full">
        <img src={BgMobile} className="w-full" />
        <div className="flex gap-4 absolute top-10 left-1/2 -translate-x-1/2">
          {desktopNav.map((e, i) => {
            const isCurrentPathname = pathname.startsWith(e.link);
            return (
              <div
                key={i}
                className={`border border-white rounded-full w-7 h-7 flex justify-center items-center  text-sm ${isCurrentPathname ? "bg-blue-100 text-black " : "bg-none text-white"}`}
              >
                {i + 1}
              </div>
            );
          })}
        </div>
      </nav>

      {/* Main Wrapper */}
      <div
        className="bg-white  
  w-[88vw] sm:w-[80vw]  lg:w-[60vw] 
min-h-[35vh] md:max-h-[80vh]
  rounded-xl shadow-lg relative max-sm:-top-20 z-10 
  p-4 md:p-5 "
      >
        <section className="flex w-full h-full gap-6">
          {/* Sidebar */}
          <div className="hidden md:block relative rounded-lg overflow-hidden w-62 shrink-0 h-full">
            <img src={BgDesktop} className="h-100 w-full object-cover" />

            <div className="absolute top-10 left-6 flex flex-col gap-6">
              {desktopNav.map((n, idx) => {
                const isCurrentPathname = pathname === n.link;

                return (
                  <div key={idx} className="flex items-center gap-3">
                    <div
                      className={`rounded-full w-7 h-7 flex items-center justify-center text-xs  border
                    ${
                      isCurrentPathname
                        ? "bg-white text-blue-900 border-white"
                        : "text-white border-white/70    "
                    }`}
                    >
                      {idx + 1}
                    </div>

                    <div className="flex flex-col">
                      <p className="text-[11px] text-white/70">{n.name}</p>
                      <p className="text-xs text-white font-semibold tracking-wide">
                        {n.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col justify-between relative ">
            {/* MAIN CONTENT */}
            <div className="py-4 flex flex-col h-full mx-auto relative   ">
              {children} {/* Desktop Button */}
              {!isHome && (
                <div className="hidden md:flex justify-between absolute bottom-0 right-0 w-full">
                  <button
                    className="text-xs  text-gray-500 hover:text-gray-600   px-4 py-2 rounded-md transition cursor-pointer flex items-center gap-2"
                    onClick={() => navigate(-1)}
                  >
                    <ArrowLeft className="size-3" />
                    Go Back
                  </button>

                  <button
                    className="text-xs bg-blue-900 text-white px-4 py-2 rounded-md shadow hover:bg-blue-800 transition cursor-pointer"
                    onClick={handleNextPage}
                  >
                    Next Step
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* MOBILE FOOTER */}
      {!isHome && (
        <div className="sm:hidden fixed bottom-0 py-3 bg-white w-full flex justify-between px-4 shadow-md">
          <button
            className="text-xs text-gray-400 font-medium"
            onClick={() => navigate(-1)}
          >
            Go Back
          </button>
          <button
            className="text-xs bg-blue-950 text-white px-4 py-2 rounded-md"
            onClick={handleNextPage}
          >
            Next Step
          </button>
        </div>
      )}
    </section>
  );
};

export default Wrapper;
