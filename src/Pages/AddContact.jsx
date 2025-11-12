import React, { useState } from "react";
import { createData } from "../Services/AllApi";

const AddContact = () => {
  const [inputVal, setinputVal] = useState({ name: "", email: "", phno: "" });

  const createContact = async () => {
    let apiResponse = await createData(inputVal);
    console.log(apiResponse);
    alert("New user created");
  };

  return (
    <div className="container mt-5 d-flex justify-content-center" style={{ maxWidth: "400px" }}>
      <div className="card shadow" style={{ width: "100%", borderRadius: "12px" }}>
        <div className="card-body">
          <input
            type="text"
            placeholder="Name"
            className="form-control"
            onChange={(e) => setinputVal({ ...inputVal, name: e.target.value })}
          />
          <br />

          <input
            type="text"
            placeholder="Email"
            className="form-control"
            onChange={(e) => setinputVal({ ...inputVal, email: e.target.value })}
          />
          <br />

          <input
            type="text"
            placeholder="Phone Number"
            className="form-control"
            onChange={(e) => setinputVal({ ...inputVal, phno: e.target.value })}
          />
          <br />

          <button
            onClick={createContact}
            className="btn w-100"
            style={{
              backgroundColor: "#610000",
              color: "white",
              borderRadius: "10px",
              padding: "10px 0",
            }}
          >
            Add Contact
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddContact;


