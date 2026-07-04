import React, { useEffect } from "react";
import Raper from "./Raper";
import { MdDeleteForever } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { employe_page_loader_close } from "./Redux/Employe_of_the_year";
import { add_employe_to_best_employe_list } from "./Redux/Employe_of_the_year";
const Best_employe = () => {
    const dispatch = useDispatch();
  const all_user_information = useSelector(
    (state) => state.userslice.user_information,
  );

  const employe_page_loading = useSelector(
    (state) => state.best_employe_slice.employe_page_loading,
  );

  const all_employe_list_for_employe_list_rendring = useSelector(
    (state) => state.best_employe_slice.employe_data,
  );
  const all_employe_list_for_employe_list_rendring_id = useSelector(
    (state) => state.best_employe_slice.employe_id,
  );

  function delete_employe_list_from_best_list(params) {
    console.log(all_employe_list_for_employe_list_rendring);
    
    console.log(params);
     const final  = all_employe_list_for_employe_list_rendring.filter(item=>item.id!==params)
           dispatch(add_employe_to_best_employe_list(final)); 
  }

  useEffect(() => {
   if(Array.isArray(all_user_information)){
     const all = all_user_information.filter(
      (item1) =>
        all_employe_list_for_employe_list_rendring_id.some(
          (item2) => item2 === item1.id,
        ),
    );
    console.log(all);
    dispatch(add_employe_to_best_employe_list(all));
   }else{
    return
   }
  }, [all_user_information]);


  return (
    <div className="relative ">
      {employe_page_loading && (
        <div className="fixed w-full bg-black min-h-screen z-40 top-0 bottom-0 pt-10  ">
          <button
            onClick={function () {
              dispatch(employe_page_loader_close());
            }}
            className="btn absolute z-60 right-18 bg-olive-600"
          >
            close
          </button>
          <Raper>
            <h1 className="relative font-bold pb-10 text-2xl transition-all duration-10 hover:underline hover:text-[#129287] text-center">
              Best employe of the year !!!
            </h1>
            <div className="relative overflow-scroll  h-[40rem] pt-10  pb-10">
              {all_employe_list_for_employe_list_rendring.map((item) => {
                return (
                  <div className="relative " key={item.id}>
                    <li
                      style={{
                        alignItems: "center",
                      }}
                      className="list-row bg-[#021b38] mb-4 py-6 px-5 rounded-2xl relative w-full flex justify-between"
                    >
                      <div className="relative flex flex-row gap-4">
                        <div>
                          <img
                            className="size-10 rounded-box"
                            src={item.image}
                            alt="?"
                          />
                        </div>
                        <div>
                          <div> {item.name} </div>
                          <div className="text-xs uppercase font-semibold opacity-60">
                            {item.ocupation}
                          </div>
                        </div>
                      </div>
                      <div>
                        <button onClick={function(){
                          delete_employe_list_from_best_list(item.id)
                        }} className="w-11 h-11 rounded-full bg-zinc-800 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-red-500/50">
                          <MdDeleteForever className="mx-auto text-2xl" />
                        </button>
                      </div>
                    </li>
                  </div>
                );
              })}
            </div>
          </Raper>
        </div>
      )}
    </div>
  );
};

export default Best_employe;
