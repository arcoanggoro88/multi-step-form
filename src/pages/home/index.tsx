import { Link } from "react-router-dom";
import Wrapper from "../../provider/wrapper";

const Home = () => {
  return (
    <Wrapper>
      <section className="flex items-center justify-center h-full w-full text-center ">
        <div className="rounded-xl flex flex-col md:gap-5 xl:p-6">
          <div>
            <h1 className="text-sm lg:text-2xl font-semibold text-gray-800 tracking-tight">
              Welcome 👋
            </h1>
            <p className="text-xs lg:text-sm text-gray-500 mt-2 leading-relaxed">
              Let’s get you set up with your subscription
            </p>
          </div>

          <div>
            <div className="rounded-lg py-4 px-2">
              <ul className="text-[10px] md:text-xs lg:text-sm text-gray-600 space-y-2 grid grid-cols-2 gap-2">
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✔</span> Enter your personal
                  info
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✔</span> Choose a plan
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✔</span> Add optional features
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✔</span> Review & confirm
                </li>
              </ul>
            </div>
          </div>

          <div>
            <Link to="/info">
              <button className="w-full bg-[#483eff] text-white text-xs lg:text-sm py-2.5 rounded-md font-medium shadow-md hover:shadow-lg active:scale-[0.98] cursor-pointer">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </section>
    </Wrapper>
  );
};

export default Home;
