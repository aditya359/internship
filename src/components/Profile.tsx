import React from 'react';

interface ProfileProps {
  name: string;
  email: string;
}

const Profile: React.FC<ProfileProps> = ({ name, email }) => {
  return (
    <section className="bg-white rounded-xl shadow-lg p-6 sm:p-8 w-full max-w-3xl space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">User Profile</h2>

      <div className="flex items-center gap-4 flex-wrap">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-gray-900">{name}</p>
          <p className="text-sm text-gray-600">Role: Operations Manager</p>
        </div>
        <div className="ml-auto w-full sm:w-auto">
          <button className="w-full sm:w-auto px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Edit Profile</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <p><span className="font-medium">Name:</span> {name}</p>
          <p><span className="font-medium">Email:</span> {email}</p>
          <p><span className="font-medium">Phone:</span> +1 (555) 123-4567</p>
          <p><span className="font-medium">Company:</span> SimplerTechnologies</p>
        </div>
        <div className="space-y-3">
          <p className="font-semibold text-gray-900">Notifications & Preferences</p>
          <label className="flex items-center justify-between p-3 border rounded-lg">
            <span>Email notifications</span>
            <input type="checkbox" defaultChecked className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
          </label>
          <label className="flex items-center justify-between p-3 border rounded-lg">
            <span>Monthly reports</span>
            <input type="checkbox" className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
          </label>
          <label className="flex items-center justify-between p-3 border rounded-lg">
            <span>Security alerts</span>
            <input type="checkbox" defaultChecked className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
          </label>
        </div>
      </div>

      <div className="rounded-lg border p-4 bg-gray-50">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-900">Subscription Plan</p>
            <p className="text-sm text-gray-600">Pro — Billed monthly</p>
          </div>
          <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Upgrade</button>
        </div>
      </div>

      <p className="text-gray-500 text-sm">Use the avatar menu (top-right) to logout.</p>
    </section>
  );
};

export default Profile;
