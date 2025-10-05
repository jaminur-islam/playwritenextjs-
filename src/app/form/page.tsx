"use client";
import Link from "next/link";
import React, { useState } from "react";

type Props = object;

export default function Formpage({}: Props) {
  const [formData, setFormData] = useState({ name: "" });
  const [submittedText, setSubmittedText] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlesubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedText(formData.name);
    console.log(formData);
  };

  return (
    <div className="container px-20 py-20 flex flex-col gap-20">
      <Link href="/">Go Back</Link>
      <form onSubmit={handlesubmit} className="flex items-end gap-5">
        <label htmlFor="name" className="flex flex-col gap-2">
          Name
          <input
            type="text"
            name="name"
            id="name"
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
      {submittedText && (
        <div className="mt-5 p-4 bg-gray-100 rounded-md">
          <h3 className="text-lg font-semibold mb-2">Submitted Text:</h3>
          <p className="text-gray-700">{submittedText}</p>
        </div>
      )}
    </div>
  );
}
