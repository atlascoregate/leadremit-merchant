import React from 'react';
import Image from 'next/image';
import { copyToClipboard } from '@/util/utils';

interface KeyDisplayProps {
    label: string;
    value: string;
}

const KeyDisplay: React.FC<KeyDisplayProps> = ({ label, value }) => {
    return (
        <div className="flex items-center rounded-lg p-2">
            <span className="bg-[#D3D3D3] sarepayPrimary font-semibold rounded-l-lg px-3 py-2">{label}</span>
            <span className="bg-[#EEEEEE] text-gray-700 font-mono flex-1 px-3 py-2">{value}</span>
            <span className="bg-[#D3D3D3] p-2 rounded-r-lg cursor-pointer" onClick={() => copyToClipboard(value)}>
                <Image src="/images/dashboard/copy.svg" alt="Copy Icon" width={20} height={20} />
            </span>
        </div>
    );
};

export default KeyDisplay;
