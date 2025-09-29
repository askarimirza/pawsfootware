import React from 'react'
import { IoMdCloseCircleOutline } from 'react-icons/io'
import Button from '../Shared/Button'

const SPopup = ({signPopup, handleSignPopup}) => {
  return (
    <>
    {
      signPopup && (
        <div>
      <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
        <div className=" w-[400px] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 rounded-md">
          {/*Header section*/}
          <div className="flex items-center justify-between">
            <h1>Sign IN</h1>
            <div>
              <IoMdCloseCircleOutline onClick={handleSignPopup} className="text-2xl cursor-pointer"/>
            </div>

          </div>
          {/*Form section */}
          <div className="mt-4">
            <label htmlFor="">UserName</label>
            <input type="text" className="form-input"  placeholder="Enter User Name " />
            <label htmlFor="">Email</label>
            <input type="email" className="form-input"  placeholder="Enter Email " />
            <label htmlFor="">Password</label>
            <input type="password" className="form-input"  placeholder="Enter Password " />
            <div className="flex justify-center">
            <Button text="Sign-IN" bgColor={"bg-primary"} textColor={"text-white"} />
            </div>
          </div>
        </div>
      </div>
    </div>
        )
    }
    </>
    
  )
}

export default SPopup