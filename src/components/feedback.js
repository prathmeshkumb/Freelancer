import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
// import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import Header from "./header";
import DownHeaders from "./down-header";
import Footer from "./footer";
export default function Feedback() {
  return (
    <>
    <Header />
    <DownHeaders />
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <h2 className="mb-4 fw-bold text-dark">Projects Awaiting Feedback</h2>
        <div className="alert alert-light border rounded shadow-sm text-center">
          You have no projects awaiting feedback.
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
}

