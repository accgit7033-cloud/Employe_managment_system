import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUserData } from "./Redux/Savedata";
import { fetchUsers } from "./Redux/UserDetails";
import { againfetch } from "./Redux/Savedata";
import Delete_pop from "./Delete_pop";
import { closeFrom } from "./Redux/Reducer";
import { edit_user } from "./Redux/EditReducer";
import { id_setter_for_edit_list } from "./Redux/EditReducer";
const Form = () => {
  const [btn_type_save_or_edit , btn_type_setter] =useState(true) 
  const id_for_edit_user_information = useSelector(
    (state) => state.edit_user.id,
  );
  const all_user_information = useSelector(
    (state) => state.userslice.user_information,
  );
  const dispatch = useDispatch();
  const [userdetails, setuserdetails] = useState({
    name: "",
    ocupation: "",
    image: "",
    password: "",
  });

  function data_saver(params) {
    const { name, value } = params.target;
    setuserdetails((item) => {
      return {
        ...item,
        [name]: value,
      };
    });
  }

  const handleSubmit = async () => {
    dispatch(closeFrom());
    try {
      await dispatch(addUserData(userdetails)).unwrap();
      dispatch(closeFrom());
      dispatch(fetchUsers());
    } catch (err) {
      console.log(err);
    }
  };

  function submit_data_checker() {
    console.log(userdetails.name.length);
    // if (userdetails.name.length < 5) throw new Error("insert your name please");
    // if (userdetails.ocupation.length < 2)
    //   throw new Error("insert your name please");
    // if (userdetails.password.length < 5)
    //   throw new Error("insert your name please");
    console.log("yes done");
    handleSubmit();
  }

  useEffect(() => {
    console.log(id_for_edit_user_information);
    if (id_for_edit_user_information) {
      btn_type_setter(false)
      const user = all_user_information.find(
        (item) => item.id == id_for_edit_user_information,
      );
      
      if(user){
        setuserdetails((item) => {
        return {
          ...item,
          name: user.name,
          ocupation: user.ocupation,
          image: user.image,
          password: user.password,
        };
      });
      }
    }
  }, [id_for_edit_user_information,all_user_information]);

const edit_user_list = async()=>{
   dispatch(closeFrom())
 await  dispatch(
  edit_user({
    id: id_for_edit_user_information,
    userdata: userdetails
  })
) .unwrap();

dispatch(id_setter_for_edit_list(""));
   dispatch(fetchUsers())
}

  return (
<div
  onClick={(event) => event.stopPropagation()}
  className="flex justify-center items-center"
>
  <fieldset className="w-96 rounded-2xl border border-zinc-700 bg-zinc-900/95 backdrop-blur-md p-8 shadow-2xl shadow-cyan-500/10">

    <h2 className="text-2xl font-bold text-center bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
      {btn_type_save_or_edit ? "Add Employee" : "Edit Employee"}
    </h2>

    <label className="text-zinc-300 mb-1">Name</label>
    <input
      onChange={data_saver}
      name="name"
      type="text"
      value={userdetails.name}
      className="input w-full bg-zinc-800 border border-zinc-700 text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none mb-4"
      placeholder="Enter name"
    />

    <label className="text-zinc-300 mb-1">Occupation</label>
    <input
      onChange={data_saver}
      name="ocupation"
      type="text"
      value={userdetails.ocupation}
      className="input w-full bg-zinc-800 border border-zinc-700 text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none mb-4"
      placeholder="Enter occupation"
    />

    <label className="text-zinc-300 mb-1">Image URL</label>
    <input
      onChange={data_saver}
      type="text"
      name="image"
      value={userdetails.image}
      className="input w-full bg-zinc-800 border border-zinc-700 text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none mb-4"
      placeholder="Image URL"
    />

    <label className="text-zinc-300 mb-1">Password</label>
    <input
      onChange={data_saver}
      type="password"
      name="password"
      value={userdetails.password}
      className="input w-full bg-zinc-800 border border-zinc-700 text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none mb-6"
      placeholder="Minimum 8 characters"
    />

    {btn_type_save_or_edit ? (
      <button
        onClick={submit_data_checker}
        className="w-full rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40"
      >
        Save Employee
      </button>
    ) : (
      <button
        onClick={edit_user_list}
        className="w-full rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/40"
      >
        Update Employee
      </button>
    )}
  </fieldset>
</div>
  );
};

export default Form;
