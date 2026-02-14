import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();

  if (!user) return <div className="text-center py-20">Please login</div>;

  return (
    <div className="bg-gray-50 min-h-screen pt-20 pb-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

        <div className="bg-white rounded-2xl shadow-sm p-8">
           <div className="flex items-center space-x-6 mb-8">
             <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center">
               <span className="text-3xl font-bold text-indigo-600">{user.username.charAt(0).toUpperCase()}</span>
             </div>
             <div>
               <h2 className="text-2xl font-bold text-gray-900">{user.username}</h2>
               <p className="text-gray-500">Member</p>
             </div>
           </div>

           <div className="space-y-6">
             <div className="flex items-center p-4 bg-gray-50 rounded-lg">
               <User className="w-6 h-6 text-gray-400 mr-4" />
               <div>
                  <p className="text-sm text-gray-500">Username</p>
                  <p className="font-medium text-gray-900">{user.username}</p>
               </div>
             </div>
             <div className="flex items-center p-4 bg-gray-50 rounded-lg">
               <Mail className="w-6 h-6 text-gray-400 mr-4" />
               <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium text-gray-900">{user.email || "No email provided"}</p>
               </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
