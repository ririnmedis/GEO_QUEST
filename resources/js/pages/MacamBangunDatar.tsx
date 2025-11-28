import React from 'react';
import { Head, Link } from '@inertiajs/react';

const MacamBangunDatar: React.FC = () => {
    return (
        <>
            <Head title="Macam Bangun Datar - GeoQuest" />
            <div style={{ minHeight: '100vh', backgroundColor: '#fcfaef', padding: '20px' }}>
                <h1>Macam Bangun Datar</h1>
                <p>Konten tentang macam bangun datar...</p>
                <Link href="/pilihan-materi-quiz">Kembali</Link>
            </div>
        </>
    );
};

export default MacamBangunDatar;