import React from 'react';
import { User, Mail } from 'lucide-react';

interface UserCardProps {
  name: string;
  email: string;
  avatar?: string;
  role?: string;
}

const UserCard: React.FC<UserCardProps> = ({ name, email, avatar, role = 'Member' }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6 max-w-sm mx-auto">
      <div className="flex items-center space-x-4">
        {/* Avatar */}
        <div className="flex-shrink-0">
          {avatar ? (
            <img
              src={avatar}
              alt={name}
              className="w-16 h-16 rounded-full object-cover ring-4 ring-blue-100"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center ring-4 ring-blue-100">
              <User className="w-8 h-8 text-white" />
            </div>
          )}
        </div>

        {/* User Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 truncate">{name}</h3>
          <div className="flex items-center space-x-2 mt-1">
            <Mail className="w-4 h-4 text-gray-400" />
            <p className="text-sm text-gray-600 truncate">{email}</p>
          </div>
          <span className="inline-block mt-2 px-3 py-1 text-xs font-medium text-blue-700 bg-blue-100 rounded-full">
            {role}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex space-x-3">
        <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 text-sm font-medium">
          View Profile
        </button>
        <button className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors duration-200 text-sm font-medium">
          Message
        </button>
      </div>
    </div>
  );
};

export default UserCard;