import React from 'react';

const Contact: React.FC = () => {
  return (
    <section className="bg-white rounded-xl shadow-lg p-6 sm:p-8 w-full max-w-3xl space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Request a Demo</h2>
      <p className="text-gray-600">Tell us a bit about your needs and we’ll reach out shortly.</p>

      <form className="grid grid-cols-1 gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input type="text" placeholder="Full name" className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          <input type="email" placeholder="Work email" className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input type="text" placeholder="Company" className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          <input type="text" placeholder="Phone" className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
        </div>
        <textarea placeholder="What are you looking to improve?" rows={4} className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"></textarea>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input type="checkbox" className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
            I agree to be contacted about my request.
          </label>
          <button type="button" className="w-full sm:w-auto px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Submit</button>
        </div>
      </form>

      <div className="text-sm text-gray-500">Or email us at support@example.com</div>
    </section>
  );
};

export default Contact;
