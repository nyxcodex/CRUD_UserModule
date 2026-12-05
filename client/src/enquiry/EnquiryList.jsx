import { Table, TableHead, TableHeadCell, TableBody, TableRow, TableCell } from "flowbite-react";
import axios from "axios";
import Swal from "sweetalert2";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8020";

const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}[char]));

export function EnquiryList({ data = [], getAllenquiry }) {
  const editRow = async (item) => {
    const result = await Swal.fire({
      title: "Edit enquiry",
      html: `
        <input id="swal-name" class="swal2-input" placeholder="Name" value="${escapeHtml(item.name)}">
        <input id="swal-email" class="swal2-input" type="email" placeholder="Email" value="${escapeHtml(item.email)}">
        <input id="swal-phone" class="swal2-input" placeholder="Phone" value="${escapeHtml(item.phone)}">
        <textarea id="swal-message" class="swal2-textarea" placeholder="Message">${escapeHtml(item.message)}</textarea>
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: "Save changes",
      preConfirm: () => {
        const values = {
          name: document.getElementById("swal-name").value.trim(),
          email: document.getElementById("swal-email").value.trim(),
          phone: document.getElementById("swal-phone").value.trim(),
          message: document.getElementById("swal-message").value.trim(),
        };
        if (Object.values(values).some((value) => !value)) {
          Swal.showValidationMessage("Please fill in all fields");
          return false;
        }
        if (!/^\S+@\S+\.\S+$/.test(values.email)) {
          Swal.showValidationMessage("Enter a valid email address");
          return false;
        }
        return values;
      },
    });

    if (!result.isConfirmed) return;
    try {
      await axios.put(`${API_URL}/api/website/enquiry/update/${item._id}`, result.value);
      await getAllenquiry();
      await Swal.fire("Updated", "Enquiry updated successfully", "success");
    } catch (error) {
      const message = error.response?.data?.message || "Could not update enquiry";
      await Swal.fire("Update failed", message, "error");
    }
  };

  const deleteRow = async (item) => {
    const result = await Swal.fire({
      title: "Delete this enquiry?",
      text: `The enquiry from ${item.name} will be permanently deleted.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it",
      confirmButtonColor: "#d33",
      cancelButtonText: "Cancel",
    });
    if (!result.isConfirmed) return;

    try {
      await axios.delete(`${API_URL}/api/website/enquiry/delete/${item._id}`);
      await getAllenquiry();
      await Swal.fire("Deleted", "Enquiry deleted successfully", "success");
    } catch (error) {
      const message = error.response?.data?.message || "Could not delete enquiry";
      await Swal.fire("Delete failed", message, "error");
    }
  };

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
            {data.length ? data.map((item, index) => (
              <TableRow key={item._id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <TableCell>{index + 1}</TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.email}</TableCell>
                <TableCell>{item.phone}</TableCell>
                <TableCell>{item.message}</TableCell>
                <TableCell>
                  <button type="button" onClick={() => editRow(item)} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    Edit
                  </button>
                </TableCell>
                <TableCell>
                  <button type="button" onClick={() => deleteRow(item)} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
                    Delete
                  </button>
                </TableCell>
              </TableRow>
            )) : (
              <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <TableCell colSpan={7} className="text-center">No Enquiry Found</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default EnquiryList;
