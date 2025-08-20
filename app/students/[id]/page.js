'use client';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Layout from '../../../components/Layout';
import { useAuth } from '../../../hooks/useAuth';

export default function StudentProfilePage({ params }) {
  const { isAuthenticated } = useAuth();
  const students = useSelector(state => state.students.list);
  const router = useRouter();

  const student = students.find(s => s.id === params.id);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    if (isAuthenticated && !student) {
      router.push('/students');
    }
  }, [student, isAuthenticated, router]);

  if (!isAuthenticated || !student) {
    return <div>Loading...</div>;
  }

  return (
    <Layout currentPage="student-profile">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/students"
            className="text-indigo-600 hover:text-indigo-800 flex items-center mb-4"
          >
            ← Back to Student List
          </Link>
          <h2 className="text-3xl font-bold text-gray-900">Student Profile</h2>
        </div>

        {/* Profile Card */}
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="md:flex">
            {/* Profile Image Section */}
            <div className="md:flex-shrink-0 bg-gray-50 p-8 flex items-center justify-center">
              {student.profileImage ? (
                <img
                  src={student.profileImage}
                  alt={student.name}
                  className="w-48 h-48 rounded-full object-cover border-4 border-white shadow-lg"
                />
              ) : (
                <div className="w-48 h-48 rounded-full bg-gray-300 flex items-center justify-center border-4 border-white shadow-lg">
                  <span className="text-gray-600 text-6xl font-bold">
                    {student.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>

            {/* Student Details Section */}
            <div className="p-8 flex-1">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{student.name}</h3>
                  <p className="text-gray-600">Roll Number: {student.rollNumber}</p>
                </div>
                <div className="flex space-x-3">
                  <Link
                    href={`/students/${student.id}/edit`}
                    className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  >
                    Edit Profile
                  </Link>
                </div>
              </div>

              {/* Student Information Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">Class</label>
                    <p className="text-gray-900 font-semibold">{student.class}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">Age</label>
                    <p className="text-gray-900">{student.age} years old</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">Gender</label>
                    <p className="text-gray-900">{student.gender}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">Email</label>
                    <p className="text-gray-900">
                      <a href={`mailto:${student.email}`} className="text-indigo-600 hover:text-indigo-800">
                        {student.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">Contact Number</label>
                    <p className="text-gray-900">
                      <a href={`tel:${student.contactNumber}`} className="text-indigo-600 hover:text-indigo-800">
                        {student.contactNumber}
                      </a>
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">Address</label>
                    <p className="text-gray-900">{student.address}</p>
                  </div>

                  {student.createdAt && (
                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-1">Added On</label>
                      <p className="text-gray-900">
                        {new Date(student.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex space-x-4">
                <Link
                  href={`/students/${student.id}/edit`}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  Edit Student
                </Link>
                <Link
                  href="/students"
                  className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Back to List
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}