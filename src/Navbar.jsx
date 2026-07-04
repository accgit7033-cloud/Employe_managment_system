import React from "react";
import { FaPlusCircle } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { openForm } from "./Redux/Reducer";
import { useDispatch, useSelector } from "react-redux";
import { employe_page_loader_open } from "./Redux/Employe_of_the_year";
const Nsvbar = () => {
  const dispatch = useDispatch();
  return (
    <div className="navbar bg-zinc-900 border border-zinc-800 rounded-xl px-6 py-4 shadow-lg">
      <div className="flex-1">
        <a className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 bg-clip-text text-transparent">
          Employees
        </a>
      </div>

      <div className="flex items-center gap-5">
        <button
          onClick={() => dispatch(openForm())}
          className="w-11 h-11 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black flex items-center justify-center text-2xl transition-all duration-300 hover:scale-110 shadow-[0_0_20px_rgba(34,211,238,0.6)]"
        >
          <FaPlusCircle />
        </button>

        <button
          onClick={function () {
            console.log("clicked");
            dispatch(employe_page_loader_open());
          }}
          className="w-11 h-11 rounded-full bg-zinc-800 hover:bg-pink-500 text-pink-400 hover:text-white flex items-center justify-center text-2xl transition-all duration-300 hover:scale-110 shadow-[0_0_20px_rgba(236,72,153,0.4)]"
        >
          <CiHeart />
        </button>
      </div>
    </div>
  );
};

export default Nsvbar;
