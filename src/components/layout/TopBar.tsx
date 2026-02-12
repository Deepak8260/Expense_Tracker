import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { LogOut, User, Settings, ChevronDown } from 'lucide-react';
import { getInitials } from '../../lib/utils';
import { toast } from 'sonner';
import { supabase } from '../../lib/supabase';

interface UserProfile {
    full_name: string | null;
    email: string;
}

export default function TopBar() {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [profileLoading, setProfileLoading] = useState(true);

    useEffect(() => {
        if (user) {
            fetchProfile();
        }

        // Listen for profile updates from Settings page
        const handleProfileUpdate = () => {
            fetchProfile();
        };

        window.addEventListener('profile-updated', handleProfileUpdate);
        return () => window.removeEventListener('profile-updated', handleProfileUpdate);
    }, [user]);

    const fetchProfile = async () => {
        if (!user) return;

        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('full_name')
                .eq('id', user.id)
                .single();

            if (data) {
                setProfile({
                    full_name: data.full_name,
                    email: user.email || '',
                });
            }
        } finally {
            setProfileLoading(false);
        }
    };

    const handleSignOut = async () => {
        try {
            await signOut();
            toast.success('Signed out successfully');
            navigate('/login');
        } catch (error: any) {
            toast.error('Failed to sign out');
        }
    };

    return (
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6">
            <div className="flex items-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    {profileLoading ? (
                        <span className="inline-block h-6 w-32 bg-gray-200 rounded animate-pulse"></span>
                    ) : (
                        `Welcome back, ${profile?.full_name?.split(' ')[0] || 'User'}`
                    )}
                </h2>
            </div>

            <div className="relative">
                <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center space-x-3 hover:bg-gray-50 rounded-lg px-3 py-2 transition-colors"
                >
                    <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-white">
                            {getInitials(profile?.full_name || user?.email || 'U')}
                        </span>
                    </div>
                    <div className="hidden md:block text-left">
                        <p className="text-sm font-medium text-gray-900">
                            {profile?.full_name || 'User'}
                        </p>
                        <p className="text-xs text-gray-500">{profile?.email || user?.email}</p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>

                {dropdownOpen && (
                    <>
                        <div
                            className="fixed inset-0 z-10"
                            onClick={() => setDropdownOpen(false)}
                        />
                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                            <button
                                onClick={() => {
                                    navigate('/settings');
                                    setDropdownOpen(false);
                                }}
                                className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                <User className="w-4 h-4 mr-3" />
                                Profile
                            </button>
                            <button
                                onClick={() => {
                                    navigate('/settings');
                                    setDropdownOpen(false);
                                }}
                                className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                <Settings className="w-4 h-4 mr-3" />
                                Settings
                            </button>
                            <hr className="my-1 border-gray-200" />
                            <button
                                onClick={handleSignOut}
                                className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                            >
                                <LogOut className="w-4 h-4 mr-3" />
                                Sign Out
                            </button>
                        </div>
                    </>
                )}
            </div>
        </header>
    );
}
