import React from "react";
import { useSelector } from "react-redux";

const Loader = () => {
  const user_information = useSelector(
    (state) => state.userslice.user_information
  );

  const final =
    !Array.isArray(user_information) ||
    user_information.length === 0;

  return (
    <div className="relative w-full flex h-[17rem]">
      <div className="relative m-auto">

        {final && (
          <h1 className="text-center text-white">
            User not listed.....
          </h1>
        )}

        <h1 className="pb-2 text-center text-white">
          Network Connection is Slow !! refresh the page
        </h1>

        <div className="flex flex-row justify-center gap-2">
          <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce"></div>
          <div className="w-4 h-4 rounded-full bg-cyan-700 animate-bounce"></div>
          <div className="w-4 h-4 rounded-full bg-red-700 animate-bounce"></div>
        </div>

      </div>
    </div>
  );
};

export default Loader;