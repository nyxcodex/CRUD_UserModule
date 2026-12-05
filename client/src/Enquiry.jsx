import React, { useState, useEffect } from 'react';
import axios from "axios";
import {ToastContainer, toast} from "react-toastify";
import { Button, TextInput, Textarea } from "flowbite-react";
import EnquiryList from './enquiry/EnquiryList';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8020";


export default function Enquiry() {

  let [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  let getAllenquiry = () => {
    axios.get(`${API_URL}/api/website/enquiry/view`)
      .then(({ data }) => {
        if (data.status === 1) setEnquiryList(data.enquiryList);
      })
      .catch(() => toast.error("Could not load enquiries"));
  }

  let [enquiryList,setEnquiryList] = useState([])

  let saveEnquiry = (e) => {
    e.preventDefault();

    let formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      message: e.target.message.value,
    };

    axios
      .post(`${API_URL}/api/website/enquiry/insert`, formData)
      .then(() => {
        toast.success('Enquiry submitted successfully')
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
        getAllenquiry();
      })
      .catch((error) => {
        const message = error.response?.data?.message || error.message;
        toast.error(`Could not submit enquiry: ${message}`);
      });
  };

  let getValue = (e) => {
      let inputName = e.target.name
      let inputValue = e.target.value
      let oldData = { ...formData }
      oldData[inputName] = inputValue
      setFormData(oldData)
  }

  useEffect(() => {
    getAllenquiry()
  }, [])

    return (
      <div>
        <ToastContainer />
        <h1 className="text-[40px] text-center py-6 font-bold">User Enquiry</h1>

        <div className="grid grid-cols-[30%_auto] gap-10">
          <div className="bg-gray-200 p-4">
            <h2 className="text-[20px] font-bold">Enquiry Form</h2>
            <form onSubmit={saveEnquiry}>
              <div className="py-3">
                <label htmlFor="name">Your Name</label>
                <TextInput
                  id="name"
                  type="text"
                  onChange={getValue}
                  value={formData.name}
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="py-3">
                <label htmlFor="email">Your Email</label>
                <TextInput
                  id="email"
                  type="email"
                  name="email"
                  onChange={getValue}
                  value={formData.email}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="py-3">
                <label htmlFor="phone">Your Phone</label>
                <TextInput
                  id="phone"
                  type="text"
                  name="phone"
                  onChange={getValue}
                  value={formData.phone}
                  placeholder="Enter your phone"
                  required
                />
              </div>
              <div className="py-3">
                <label htmlFor="message">Your Message</label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Enter your message"
                  onChange={getValue}
                  value={formData.message}
                  required
                  rows={4}
                />
              </div>
              <div className="py-3">
                <Button type="submit" className="w-[100%]">
                  Save
                </Button>
              </div>
            </form>
          </div>

          <EnquiryList data={enquiryList} getAllenquiry={getAllenquiry}/>
        </div>
      </div>
    );
}

