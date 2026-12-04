import React from 'react';
import {
  Button,
  Label,
  TextInput,
  Checkbox,
  Textarea,
  Table,
  TableHead,
  TableHeadCell,
  TableBody,
  TableRow,
  TableCell,
} from "flowbite-react";
import EnquiryList from './enquiry/EnquiryList';


let saveEnquiry = (e) => {
    alert('Enquiry Saved')
    e.preventDefault()
}

export default function Enquiry() {
    return (
      <div>
        <h1 className="text-[40px] text-center py-6 font-bold">User Enquiry</h1>

        <div className="grid grid-cols-[30%_auto] gap-10">
          <div className="bg-gray-200 p-4">
            <h2 className="text-[20px] font-bold">Enquiry Form</h2>
            <form actions="">
              <div className="py-3">
                <label htmlfor="name" value="Your Name" />
                <TextInput
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="py-3">
                <label htmlfor="email" value="Your Email" />
                <TextInput
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="py-3">
                <label htmlfor="phone" value="Your Phone" />
                <TextInput
                  type="text"
                  name="phone"
                  placeholder="Enter your phone"
                  required
                />
              </div>
              <div className="py-3">
                <label htmlfor="message" value="Your Message" />
                <Textarea
                  name="message"
                  placeholder="Enter your message"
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

            <EnquiryList />

        </div>
      </div>
    );
}

