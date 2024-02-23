import React from 'react';
import Layout from '../layout/dashboard-layout';

interface DummyPageProps {
    title: string;
}

const DummyPage: React.FC<DummyPageProps> = ({ title }) => {
    return (
        <Layout
            pageTitle={title}
        >
            <div className="min-h-screen flex flex-col">
                <div className="m-auto">
                    <h1 className="text-4xl">{title}</h1>
                </div>
            </div>
        </Layout>
    );
};

export default DummyPage;
