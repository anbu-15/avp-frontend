import React from 'react';
import Card from '../components/ui/Card';
import { Construction } from 'lucide-react';

const PlaceholderPage = ({ title }) => {
    return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-6">
            <Card className="p-12 flex flex-col items-center max-w-md w-full">
                <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-500 mb-6">
                    <Construction size={40} />
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
                    {title}
                </h1>
                <p className="text-gray-400">
                    This module is currently under development. <br />
                    Check back soon for updates!
                </p>
            </Card>
        </div>
    );
};

export default PlaceholderPage;
