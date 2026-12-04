import React from 'react'
import {Table, TableHead, TableHeadCell, TableBody, TableRow, TableCell} from "flowbite-react";

export function EnquiryList() {    
    return (
        <div className="bg-gray-200 p-4">
            <h2 className="text-[20px] font-bold mb-4">Enquiry List</h2>
            <div className="overflow-x-auto">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableHeadCell>Sr No.</TableHeadCell>
                    <TableHeadCell>Name</TableHeadCell>
                    <TableHeadCell>Email</TableHeadCell>
                    <TableHeadCell>Phone</TableHeadCell>
                    <TableHeadCell>Message</TableHeadCell>
                    <TableHeadCell>Edit</TableHeadCell>
                    <TableHeadCell>Delete</TableHeadCell>
                  </TableRow>
                </TableHead>

                <TableBody className="divide-y">
                  <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                    <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                      1
                    </TableCell>
                    <TableCell>Dishita</TableCell>
                    <TableCell>dg@gmail.com</TableCell>
                    <TableCell>9999999999</TableCell>
                    <TableCell>Hello!! How are you?</TableCell>
                    <TableCell>
                      <a
                        href="#"
                        className="font-medium text-primary-600 hover:underline dark:text-primary-500"
                      >
                        Edit
                      </a>
                    </TableCell>
                    <TableCell>
                      <a
                        href="#"
                        className="font-medium text-red-600 hover:underline dark:text-red-500"
                      >
                        Delete
                      </a>
                    </TableCell>
                    </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>
    )
}

export default EnquiryList
