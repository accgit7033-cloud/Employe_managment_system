import { useEffect, useState } from "react";
import Raper from "./Raper";
import Navbar from "./Navbar";
import Footer from "./Footer";
import List from "./List";
import Form from "./Form";
import "./App.css";
import { openForm } from "./Redux/Reducer";
import { closeFrom } from "./Redux/Reducer";
import { useDispatch, useSelector } from "react-redux";
import Delete_pop from "./Delete_pop";
import { fetchUsers } from "./Redux/UserDetails";
import { id_setter_for_edit_list } from "./Redux/EditReducer";
import Best_employe from "./Best_employe";


function App() {
  const user_information = useSelector(
    (state) => state.userslice.user_information,
  );
  const dispatch = useDispatch();
  const data = useSelector((state) => state.popup.openEmployepopup);
  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  console.log(useSelector(state=>state));
  

  return (
    <>
      <div className="relative min-h-screen bg-[#05020be8]">
        {/* form start here  */}
        {data && (
          <div
            onClick={function (e) {
              e.stopPropagation();
              dispatch(closeFrom());
              dispatch(id_setter_for_edit_list(""));
            }}
            style={{
              alignItems: "center",
            }}
            className="fixed w-full h-screen z-20 flex justify-center  bg-[black]/80 "
          >
            <div className="relative m-auto">
              <Form />
            </div>
          </div>
        )}

        <Delete_pop />
        <Best_employe/>
        <Raper>
          {/* navbar start here   */}
          <div className="sticky  top-0 z-10">
            <Navbar />
          </div>
          {/* list start here   */}
          <div className="relative min-h-[27rem] pt-20  pb-20 cursor-pointer">
            <List />
          </div>

          {/* footer start here  */}
          <div className="relative mt-10 pb-4 cursor-pointer">
            <Footer />
          </div>
        </Raper>
      </div>
    </>
  );
}

export default App;
