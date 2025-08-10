import { useAuth } from '../contexts/AuthContext'
import { FiUser, FiMail, FiCalendar, FiCheckCircle, FiXCircle } from 'react-icons/fi'

const Dashboard = () => {
  const { user } = useAuth()

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, {user?.name}!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* User Profile Card */}
        <div className="card">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
              <FiUser className="w-8 h-8 text-primary-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{user?.name}</h2>
              <p className="text-gray-600">{user?.email}</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Account Status:</span>
              <div className="flex items-center space-x-2">
                {user?.isVerified ? (
                  <>
                    <FiCheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-green-600 font-medium">Verified</span>
                  </>
                ) : (
                  <>
                    <FiXCircle className="w-5 h-5 text-red-500" />
                    <span className="text-red-600 font-medium">Not Verified</span>
                  </>
                )}
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Member Since:</span>
              <span className="text-gray-900 font-medium">
                {formatDate(user?.createdAt)}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Last Login:</span>
              <span className="text-gray-900 font-medium">
                {formatDate(user?.lastLogin)}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Actions Card */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            {!user?.isVerified && (
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FiMail className="w-5 h-5 text-yellow-600" />
                  <div>
                    <p className="text-yellow-800 font-medium">Email Verification Required</p>
                    <p className="text-yellow-700 text-sm">
                      Please check your email and verify your account to access all features.
                    </p>
                  </div>
                </div>
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-3">
              <button className="p-3 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors duration-200">
                <div className="text-center">
                  <FiUser className="w-6 h-6 text-primary-600 mx-auto mb-2" />
                  <span className="text-sm font-medium text-primary-700">Edit Profile</span>
                </div>
              </button>
              
              <button className="p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors duration-200">
                <div className="text-center">
                  <FiLock className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                  <span className="text-sm font-medium text-gray-700">Change Password</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card mt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-900">Successfully logged in</p>
              <p className="text-xs text-gray-500">{formatDate(user?.lastLogin)}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-900">Account created</p>
              <p className="text-xs text-gray-500">{formatDate(user?.createdAt)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
