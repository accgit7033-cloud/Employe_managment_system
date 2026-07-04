import React from "react";
import { CiEdit } from "react-icons/ci";
import { MdDeleteForever } from "react-icons/md";
import { CiHeart } from "react-icons/ci";
import { openForm } from "./Redux/Reducer";
import { useDispatch, useSelector } from "react-redux";
import { openPopUp } from "./Redux/Reducer";
import Loader from "./Loader";
import { useEffect } from "react";
import { deleteuser } from "./Redux/UserDelete.js";
import { id_setter_for_delete } from "./Redux/UserDelete.js";
import { id_setter_for_edit_list } from "./Redux/EditReducer.js";
import { set_pending_for_blank_details } from "./Redux/UserDetails.js";
import { set_employe_id } from "./Redux/Employe_of_the_year.js";
import { add_employe_to_best_employe_list } from "./Redux/Employe_of_the_year.js";
const List = () => {
  const dispatch = useDispatch();
  const employe_id_for_heart_color = useSelector(
    (state) => state.best_employe_slice.employe_id,
  );

  const user_information = useSelector(
    (state) => state.userslice.user_information,
  );
  const loading = useSelector((state) => state.userslice.pending);

  function employe_setter_into_best_employe_list(id) {
    const user_for_add = user_information.find((item) => item.id == id);
    dispatch(add_employe_to_best_employe_list(user_for_add));
    dispatch(set_employe_id(id));
  }

  const all_employe_list_for_employe_list_rendring = useSelector(
    (state) => state.best_employe_slice.employe_data,
  );




  if (!Array.isArray(user_information)) {
    return <Loader />;
  }

  return (
    <div>
      {loading ? (
        <Loader />
      ) : (
        user_information.map((item) => {

        const isBestEmployee = all_employe_list_for_employe_list_rendring.some(
          (emp) => emp.id === item.id
        );
          return (
            <div key={item.id} className="mt-5">
              <ul className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl hover:border-cyan-500/50 transition-all duration-300 hover:shadow-cyan-500/10">
                <li className="px-5 pt-4 pb-2 text-xs text-zinc-500 tracking-widest uppercase">
                  Employee Details
                </li>

                <li className="flex items-center justify-between px-5 pb-4">
                  <div
                    style={{
                      alignItems: "center",
                    }}
                    className="relative flex flex-row gap-5 "
                  >
                    <div className=" relative image h-15 w-15 rounded-full border-2 opacity-100 text-center flex justify-center   overflow-hidden">
                      <img
                        className="relative h-full w-full object-center object-cover"
                        src={item.image}
                        onError={(e) => {
                          e.target.src = "https://via.placeholder.com/150";
                        }}
                      />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white">
                        {item.name}
                      </h2>

                      <p className="text-sm text-cyan-400 font-medium uppercase tracking-wide">
                        {item.ocupation}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        dispatch(id_setter_for_edit_list(item.id));
                        dispatch(openForm());
                      }}
                      className="w-11 h-11 rounded-full bg-zinc-800 text-cyan-400 hover:bg-cyan-500 hover:text-black transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-cyan-500/50"
                    >
                      <CiEdit className="mx-auto text-2xl" />
                    </button>

                    <button
                      onClick={() => {
                        dispatch(id_setter_for_delete(item.id));
                        dispatch(openPopUp());
                      }}
                      className="w-11 h-11 rounded-full bg-zinc-800 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-red-500/50"
                    >
                      <MdDeleteForever className="mx-auto text-2xl" />
                    </button>

                    <button
                      onClick={() =>
                        employe_setter_into_best_employe_list(item.id)
                      }
                      className={`w-11 h-11 rounded-full bg-zinc-800 transition-all duration-300 hover:scale-110 shadow-lg
                         ${
                         isBestEmployee
                         ? "text-green-400 shadow-green-500/50"
                       : "text-pink-400 hover:bg-pink-500 hover:text-white hover:shadow-pink-500/50"
                     }`}
                    >
                      <CiHeart className="mx-auto text-2xl" />
                    </button>
                  </div>
                </li>
              </ul>
            </div>
          );
        })
      )}
    </div>
  );
};

export default List;
