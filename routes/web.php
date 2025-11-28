<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('welcome'); // Renamed to 'welcome' to avoid conflict

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::get('geoquest', function () {
        return Inertia::render('GeoQuest');
    })->name('geoquest');
});

// Route untuk halaman About
Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

// Route untuk halaman Home
Route::get('/home', function () {
    return Inertia::render('Home');
})->name('home');

// Route untuk halaman BangunDatarIntro
Route::get('/bangun-datar-intro', function () {
    return Inertia::render('BangunDatarIntro');
})->name('bangun-datar-intro');

// Route untuk halaman BangunDatarCiri
Route::get('/bangun-datar-ciri', function () {
    return Inertia::render('BangunDatarCiri');
})->name('bangun-datar-ciri');

// Route untuk halaman PilihanMateriQuiz
Route::get('/pilihan-materi-quiz', function () {
    return Inertia::render('PilihanMateriQuiz');
})->name('pilihan-materi-quiz');

// Route untuk halaman MacamBangunDatar
Route::get('/macam-bangun-datar', function () {
    return Inertia::render('MacamBangunDatar');
})->name('macam-bangun-datar');

// Route untuk halaman Materi Persegi
Route::get('/quiz', function () {
    return Inertia::render('Quiz');
})->name('materi-persegi');

// Route untuk halaman Materi Persegi Panjang
Route::get('/materi-persegi-panjang', function () {
    return Inertia::render('MateriPersegiPanjang');
})->name('materi-persegi-panjang');

// Route untuk halaman Materi Segitiga
Route::get('/materi-segitiga', function () {
    return Inertia::render('MateriSegitiga');
})->name('materi-segitiga');

// Route untuk halaman Materi Lingkaran
Route::get('/materi-lingkaran', function () {
    return Inertia::render('MateriLingkaran');
})->name('materi-lingkaran');

// Route untuk halaman Materi Trapesium
Route::get('/materi-trapesium', function () {
    return Inertia::render('MateriTrapesium');
})->name('materi-trapesium');

// Route untuk halaman Materi Jajar Genjang
Route::get('/materi-jajar-genjang', function () {
    return Inertia::render('MateriJajarGenjang');
})->name('materi-jajar-genjang');

// Route untuk halaman Materi Belah Ketupat
Route::get('/materi-belah-ketupat', function () {
    return Inertia::render('MateriBelahKetupat');
})->name('materi-belah-ketupat');

// Route untuk halaman Level Quiz
Route::get('/level-quiz', function () {
    return Inertia::render('LevelQuiz'); // Buat file jika belum ada
})->name('level.quiz');
Route::get('/soal-level1.1', function () {
    return Inertia::render('SoalLevel11');
})->name('soal.level1.1');

Route::get('/soal-level2.1', function () {
    return Inertia::render('soal-level2.1');
})->name('soal.level2.1');

Route::get('/soal-level3.1', function () {
    return Inertia::render('SoalLevel31');
})->name('soal.level3.1');

// Route untuk halaman soal-level1-2
Route::get('/soal-level1-2', function () {
    return Inertia::render('SoalLevel12'); // Ubah ke 'SoalLevel12' jika file diubah nama
})->name('soal.level1-2');

Route::get('/soal-level1-1', function () {
    return Inertia::render('SoalLevel11');
});

Route::get('/soal-level1-2', function () {
    return Inertia::render('SoalLevel12');
});

Route::get('/soal-level1-3', function () {
    return Inertia::render('SoalLevel13');
});

// Route untuk halaman Quiz Congrats
Route::get('/quiz-congrats', function () {
    return Inertia::render('quiz-congrats');
})->name('quiz.congrats');

require __DIR__.'/settings.php';
