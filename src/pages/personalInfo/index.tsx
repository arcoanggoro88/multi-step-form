import Wrapper from "../../provider/wrapper";

const PersonalInfoForm = () => {
  return (
    <Wrapper>
      <div>
        <p className="text-blue-900 font-semibold text-2xl lg:text-3xl">
          Personal Info
        </p>
        <p className="text-sm text-gray-400 mt-2">
          Please Provide your name, email, address, and phone number
        </p>
        <form className="flex flex-col gap-2 mt-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="name" className="font-normal text-blue-900 text-xs">
              Name
            </label>
            <input
              id="name"
              placeholder="e.g. Stephen Howard"
              className="text-xs border rounded-sm p-2"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="email"
              className="font-normal text-blue-900 text-xs"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="e.g. stephenking@mail.com"
              className="text-xs border rounded-sm p-2"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="phone"
              className="font-normal text-blue-900 text-xs"
            >
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="e.g 0812345678"
              className="text-xs border rounded-sm p-2"
            />
          </div>
        </form>
      </div>
    </Wrapper>
  );
};

export default PersonalInfoForm;
