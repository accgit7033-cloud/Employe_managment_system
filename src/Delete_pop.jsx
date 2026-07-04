import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { openPopUp } from './Redux/Reducer'
import { deletePopUp } from './Redux/Reducer'
import { deleteuser } from './Redux/UserDelete'
import { fetchUsers } from './Redux/UserDetails'
const Delete_pop = () => {
  const user_list_id_for_delete  = useSelector(state=>state.delete_slice.id)
  const dispatch= useDispatch()
    const deletepopup =useSelector(state=>state.popup.opendeletepopup)
    if(!deletepopup) return null;
   
 const yes_for_delete= async(params) =>{
   dispatch(deletePopUp())
   await dispatch(deleteuser(user_list_id_for_delete)).unwrap();
  // dispatch(fetchUsers())
 }

  return (
<div>
  {deletepopup && (
    <div
      onClick={() => dispatch(deletePopUp())}
      className="fixed inset-0 flex items-center justify-center z-50 bg-black/70 backdrop-blur-sm"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-[400px] rounded-2xl border border-zinc-700 bg-zinc-900 p-6 shadow-2xl shadow-red-500/10"
      >
        {/* Title */}
        <h2 className="text-xl font-bold text-white text-center mb-2">
          ⚠️ Delete Employee
        </h2>

        <p className="text-sm text-zinc-400 text-center mb-6">
          Do you really want to delete this employee? This action cannot be undone.
        </p>

        {/* Buttons */}
        <div className="flex justify-between gap-4">

          <button
            onClick={yes_for_delete}
            className="w-full py-3 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition-all duration-300 hover:scale-105 shadow-lg shadow-red-500/30"
          >
            Yes, Delete
          </button>

          <button
            onClick={() => dispatch(deletePopUp())}
            className="w-full py-3 rounded-xl bg-zinc-800 text-zinc-300 border border-zinc-700 hover:bg-zinc-700 hover:text-white transition-all duration-300"
          >
            Cancel
          </button>

        </div>
      </div>
    </div>
  )}
</div>
  )
}

export default Delete_pop
