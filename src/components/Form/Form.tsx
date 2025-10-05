/* eslint-disable @typescript-eslint/no-empty-object-type */
"use client";
import Link from "next/link";
import { useState } from "react";

interface IFormProps {}

const Form: React.FunctionComponent<IFormProps> = (props) => {
  const [formData, setFormData] = useState({ name: "" });
  const [submittedText, setSubmittedText] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlesubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedText(formData.name);
    setFormData({ name: "" });
    console.log(formData);
  };

  return (
    <div>
      <Link href="/">Go Back</Link>
      <form onSubmit={handlesubmit} className="flex items-end gap-5">
        <label htmlFor="name" className="flex flex-col gap-2">
          Name
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Enter your name"
            value={formData.name || ""}
            onChange={handleChange}
            className="border border-gray-300 rounded-md px-3 py-2 h-10"
          />
        </label>
        <button
          type="submit"
          className="bg-blue-500 text-white rounded-md px-3 py-2 h-10 hover:bg-blue-600 transition"
        >
          Submit
        </button>
      </form>
      <div data-testId="submitted-text">
        {submittedText && (
          <div data-testId="text" className="mt-5 p-4 bg-gray-100 rounded-md">
            <h3 className="text-lg font-semibold mb-2">Submitted Text:</h3>
            <p className="text-gray-700">{submittedText}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Form;
