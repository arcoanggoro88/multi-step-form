import { useState } from "react";
import { Switch } from "../../components/ui/switch";
import { PlanList } from "../../constants/product";
import Wrapper from "../../provider/wrapper";

interface ISelectedPlanProps {
  id: number;
  duration: "MONTHLY" | "YEARLY";
}

const PlanPage = () => {
  const [checked, setChecked] = useState<boolean>(false);
  const priceOptions = checked ? "YEARLY" : "MONTHLY";

  const [selectedPlan, setSelectedPlan] = useState<ISelectedPlanProps | null>(
    null,
  );

  return (
    <Wrapper>
      <section className=" ">
        <header>
          <p className="text-blue-900 font-semibold text-xl lg:text-3xl">
            Select your Plan
          </p>
          <p className="text-[10px] md:text-xs text-gray-400 my-1">
            You have the option of monthly or YEARLY billing.
          </p>
        </header>
        <main>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 lg:mt-5">
            {PlanList.map((e) => (
              <div
                key={e.id}
                className={`border p-2 lg:p-3 rounded-lg   hover:border-blue-900 hover:bg-blue-50 cursor-pointer ${selectedPlan?.id === e.id && "border-blue-900 bg-blue-50"}`}
                onClick={() =>
                  setSelectedPlan({
                    id: e.id,
                    duration: priceOptions,
                  })
                }
              >
                <div className="flex lg:flex-col gap-2">
                  <div className="">
                    <img src={e.icon} className="w-7 h-7 lg:w-10 lg:h-10" />
                  </div>
                  <div className="lg:mt-5">
                    <p className="text-blue-900 font-medium text-sm">
                      {e.name}
                    </p>

                    {checked ? (
                      <>
                        <p className="text-xs text-gray-600">
                          $ {e.pricePerYear} / yr
                        </p>
                        <p className="max-sm:text-[10px] text-xs text-blue-900/80">
                          {e.desc}
                        </p>
                      </>
                    ) : (
                      <p className="text-xs text-gray-600">
                        $ {e.pricePerMonth} / mo
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-3 w-full  mt-2 lg:mt-5  py-2 bg-blue-50 rounded-lg ">
            <label
              className={`text-[10px] sm:text-xs ${!checked ? "font-medium text-blue-900" : "text-gray-400"} `}
              id="MONTHLY"
            >
              Monthly
            </label>
            <Switch
              type="button"
              checked={checked}
              className="data-checked:bg-blue-900 data-unchecked:bg-blue-900 cursor-pointer "
              onCheckedChange={(value) => {
                setChecked(value);
                setSelectedPlan((prev) =>
                  prev
                    ? { ...prev, duration: value ? "YEARLY" : "MONTHLY" }
                    : null,
                );
              }}
            />
            <label
              className={`text-[10px] sm:text-xs  ${checked ? "font-medium text-blue-900" : "text-gray-400"} `}
              id="YEARLY"
            >
              Yearly
            </label>
          </div>
        </main>
      </section>
    </Wrapper>
  );
};

export default PlanPage;
