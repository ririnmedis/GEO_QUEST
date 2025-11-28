import React from 'react';
import { router } from '@inertiajs/react';

const GeoQuest: React.FC = () => {
    const handleStart = (): void => {
        router.visit('/about'); // Mengarahkan ke halaman About
    };

    return (
        <div className="flex justify-between items-center w-full h-screen px-16 bg-white">
            {/* Kiri: Maskot dan karakter bangun datar */}
            <div className="relative w-2/3 h-full flex justify-center items-center">
                {/* Maskot */}
                <div className="relative">
                    <img src="/maskot.png" alt="Maskot GeoQuest" className="w-48 h-48 z-10" />
                    
                    {/* Karakter bangun datar melingkari maskot */}
                    <div className="absolute bg-pink-300 w-16 h-16 clip-triangle flex justify-center items-center hover:scale-105 transition-transform top-[-100px] left-1/2 transform -translate-x-1/2">
                        {/* Segitiga */}
                    </div>
                    <div className="absolute bg-green-300 w-16 h-16 rounded-full flex justify-center items-center hover:scale-105 transition-transform top-[0px] left-[0px] transform translate-x-[-100px] translate-y-[-50px]">
                        {/* Lingkaran */}
                    </div>
                    <div className="absolute bg-blue-300 w-16 h-16 rounded-md flex justify-center items-center hover:scale-105 transition-transform top-[0px] right-[0px] transform translate-x-[100px] translate-y-[-50px]">
                        {/* Persegi */}
                    </div>
                    <div className="absolute bg-yellow-300 w-16 h-16 clip-parallelogram flex justify-center items-center hover:scale-105 transition-transform top-[50%] left-[-100px] transform -translate-y-1/2">
                        {/* Jajar Genjang */}
                    </div>
                    <div className="absolute bg-purple-300 w-16 h-16 clip-trapezoid flex justify-center items-center hover:scale-105 transition-transform bottom-[20px] left-[0px] transform translate-x-[-100px] translate-y-[50px]">
                        {/* Trapesium */}
                    </div>
                    <div className="absolute bg-red-300 w-16 h-16 clip-rhombus flex justify-center items-center hover:scale-105 transition-transform bottom-[20px] right-[0px] transform translate-x-[100px] translate-y-[50px]">
                        {/* Belah Ketupat */}
                    </div>
                    <div className="absolute bg-teal-300 w-16 h-8 rounded-t-full flex justify-center items-center hover:scale-105 transition-transform bottom-[-60px] left-1/2 transform -translate-x-1/2">
                        {/* Setengah Lingkaran */}
                    </div>
                    <div className="absolute bg-orange-300 w-20 h-12 rounded-full flex justify-center items-center hover:scale-105 transition-transform top-[50%] right-[-100px] transform -translate-y-1/2">
                        {/* Oval */}
                    </div>
                </div>
            </div>

            {/* Kanan: Teks dan tombol */}
            <div className="w-1/3 text-center">
                <h1 className="text-5xl font-bold text-black">GeoQuest</h1>
                <p className="text-2xl text-gray-600 mt-4">Ayo, mengenal<br />bangun datar!</p>
                <button
                    className="mt-8 px-8 py-4 bg-pink-300 text-white font-bold rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-transform"
                    onClick={handleStart}
                >
                    MULAI
                </button>
            </div>
        </div>
    );
};

export default GeoQuest;