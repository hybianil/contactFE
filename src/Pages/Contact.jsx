import React, { useEffect, useState } from "react";
import { deleteData, editData, getData } from "../services/AllApi";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { FaUserEdit, FaUserCircle } from "react-icons/fa";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { Axios } from "axios"
const Contact = () => {
  const [data, setdata] = useState([]);
  const [edit, setedit] = useState({});
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const getContact = async () => {
    let apiResponse = await getData();
    console.log("API RESPONSE:", apiResponse);

    if (apiResponse && Array.isArray(apiResponse.data)) {
      setdata(apiResponse.data);
    } else {
      setdata([]);
    }
  };

  useEffect(() => {
    getContact();
  }, []);

  const deleteContact = async (id) => {
    await deleteData(id);
    alert("Contact deleted Successfully!!");
    getContact();
  };

  const onEditClick = (contactDet) => {
    setedit(contactDet);
  };

  const EditContact = async () => {
    let reqBody = {
      name: edit.name,
      email: edit.email,
      phno: edit.phno,
    };

    await editData(edit.id, reqBody);
    handleClose();
    getContact();
  };

  return (
    <div>
      <h1 className="text-center mt-4">
        <a
          className="text-light me-5 p-3 btn btn-outline-dark"
          style={{ borderRadius: "10px", backgroundColor: "#610000" }}
        >
          Contact Manager Application
        </a>
      </h1>

      <h2 className="text-white mb-3">Contacts List</h2>
      <table className="table table-danger table-hover text-white container">
        <thead className="thead-dark">
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>EMAIL</th>
            <th>PHONE NO</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {Array.isArray(data) &&
            data.map((eachdata) => (
              <tr key={eachdata.id}>
                <td>
                  <FaUserCircle /> {eachdata.id}
                </td>
                <td>{eachdata.name}</td>
                <td>{eachdata.email}</td>
                <td>{eachdata.phno}</td>
                <td>
                  <Button
                    style={{ backgroundColor: "#610000", borderColor: "#610000" }}
                    size="sm"
                    className="me-2"
                    onClick={() => {
                      handleShow();
                      onEditClick(eachdata);
                    }}
                  >
                    <FaUserEdit />
                  </Button>

                  <Button
                    style={{ backgroundColor: "#610000", borderColor: "#610000" }}
                    size="sm"
                    onClick={() => deleteContact(eachdata.id)}
                  >
                    <RiDeleteBin5Fill />
                  </Button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Contact</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Name"
            value={edit.name || ""}
            onChange={(e) => setedit({ ...edit, name: e.target.value })}
          />
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Email"
            value={edit.email || ""}
            onChange={(e) => setedit({ ...edit, email: e.target.value })}
          />
          <input
            type="text"
            className="form-control"
            placeholder="Phone no"
            value={edit.phno || ""}
            onChange={(e) => setedit({ ...edit, phno: e.target.value })}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button style={{ backgroundColor: "#610000" }} onClick={EditContact}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Contact;
