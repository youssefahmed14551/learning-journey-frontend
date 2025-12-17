import React, { useState, useRef, useEffect } from 'react';
import '../../style/Profile.css';
import defaultPhoto from '../../assets/Profile_Photo.png';
import axios from 'axios';
import { getAuthUser } from '../../helper/Storage';
import api from '../../services/api';

const Account = () => {
  const Auth = getAuthUser();
  const inputRef = useRef(null);
  const [image, setImage] = useState(null);
  const [accountData, setAccountData] = useState({
    loading: true,
    results: {},
    err: null,
  });

  const loadAccount = () => {
    setAccountData({ ...accountData, loading: true });
     api.getUserAccount()
      .then((resp) => {
        setAccountData({ ...accountData, results: resp.data, loading: false });
      })
      .catch((err) => {
        setAccountData({ ...accountData, loading: false, err:  err.message });
      });
  };

  useEffect(() => {
    loadAccount();
  }, []);

  const handleImageClick = () => {
    inputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
  };

  const handleImageUpload = () => {
  
   api.uploadProfileImage(image)
      .then((resp) => {
        console.log(resp);
        loadAccount(); // Reload the account data after successful upload
        setImage(null); // Clear the selected image
      })
      .catch((error) => {
        console.error('Error uploading image:', error.message);
      });
  };
  

  return (
    
    <div className="account-container bg-blue-900 bg-opacity-50 backdrop-filter backdrop-blur-lg text-black min-h-screen flex items-center justify-center">
      <div className="">
      {accountData.results.profileImage ? (
  <img src={`${process.env.REACT_APP_API_URL}/uploads/${accountData.results.profileImage}`} className="img-display" alt="Profile" />
) : (
  <img src={defaultPhoto} className="img-display" alt="Default" />
)}

        <input type="file" name="file" ref={inputRef} onChange={handleImageChange} className="hidden" />
        <div>
          <button
            onClick={handleImageClick}
            type="button"
            className="text-white cursor-pointer bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-base px-4 py-2 me-2 mb-2 mt-4 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700"
          >
            Edit Photo
          </button>
          <button
            onClick={handleImageUpload}
            type="button"
            className="focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-base px-4 py-2 me-2 mb-2 mt-4 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
          >
            Upload
          </button>
        </div>
      </div>
      <div className="p-8 max-w-xl w-full h-auto xl:h-120">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold">
            {accountData.results.firstName} {accountData.results.lastName}
          </h2>
          <p className="text-lg text-black">{accountData.results.role}</p>
        </div>
        <div className="grid grid-cols-1 gap-4">
          <div className="flex justify-between items-center border-b pb-2">
            <span className="text-black">First Name:</span>
            <span className="text-white font-semibold">{accountData.results.firstName}</span>
          </div>
          <div className="flex justify-between items-center border-b pb-2">
            <span className="text-black">Last Name:</span>
            <span className="text-white font-semibold">{accountData.results.lastName}</span>
          </div>
          <div className="flex justify-between items-center border-b pb-2">
            <span className="text-black">Email:</span>
            <span className="text-white font-semibold">{accountData.results.email}</span>
          </div>
          <div className="flex justify-between items-center border-b pb-2">
            <span className="text-black">Phone:</span>
            <span className="text-white font-semibold">{accountData.results.phone}</span>
          </div>
          <div className="flex justify-between items-center border-b pb-2">
            <span className="text-black">ID:</span>
            <span className="text-white font-semibold">{accountData.results._id}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
