// پیدا کردن دکمه تغییر تم در HTML
const themeToggleBtn = document.getElementById('theme-toggle');
// پیدا کردن تگ اصلی بدنه سایت
const htmlElement = document.documentElement;

// بررسی اینکه آیا کاربر قبلا تم تاریک رو انتخاب کرده بوده یا نه
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    htmlElement.setAttribute('data-theme', 'dark');
    themeToggleBtn.innerHTML = '☀️ روشن';
}

// عملیاتی که با کلیک روی دکمه انجام میشه
themeToggleBtn.addEventListener('click', () => {
    // اگر تم فعلی تاریک بود، روشنش کن
    if (htmlElement.getAttribute('data-theme') === 'dark') {
        htmlElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeToggleBtn.innerHTML = '🌙 تاریک';
    } 
    // در غیر این صورت تاریکش کن
    else {
        htmlElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.innerHTML = '☀️ روشن';
    }
});
// =========================================
// --- منطق پاپ‌آپ ورود و ثبت‌نام ---
// =========================================

const openLoginBtn = document.getElementById('open-login-btn');
const loginModal = document.getElementById('login-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const guestBtn = document.getElementById('guest-btn');

// تابع باز کردن پاپ‌آپ
openLoginBtn.addEventListener('click', (e) => {
    e.preventDefault(); // جلوگیری از رفتار پیش‌فرض لینک
    loginModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // جلوگیری از اسکرول شدن صفحه وقتی پاپ‌آپ بازه
});

// تابع بستن پاپ‌آپ
const closeModal = () => {
    loginModal.classList.remove('active');
    document.body.style.overflow = 'auto'; // برگرداندن اسکرول صفحه
};

// بستن با دکمه ضربدر
closeModalBtn.addEventListener('click', closeModal);

// بستن با دکمه مهمان
guestBtn.addEventListener('click', closeModal);

// بستن پاپ‌آپ وقتی کاربر روی فضای تاریک بیرون باکس کلیک میکنه
window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        closeModal();
    }
});
// تا پایان لاگین پیج
// =========================================
// =========================================
// --- منطق پلیر صوتی پیشرفته مموری باکس ---
// =========================================

// =========================================
// --- منطق کامل پلیر صوتی پیشرفته مموری باکس ---
// =========================================

// =========================================
// --- منطق کامل و نهایی پلیر صوتی مموری باکس ---
// =========================================

document.addEventListener('DOMContentLoaded', () => {
    // دریافت تمام المان‌های پلیر
    const newPlayerBar = document.getElementById('new-audio-player');
    const playPauseBtn = document.getElementById('main-play-pause');
    const skipBackBtn = document.getElementById('skip-back');
    const skipForwardBtn = document.getElementById('skip-forward');
    const prevEpisodeBtn = document.getElementById('prev-episode-btn');
    const nextEpisodeBtn = document.getElementById('next-episode-btn');
    const muteBtn = document.getElementById('mute-btn');
    const closePlayerBtn = document.getElementById('close-new-player');
    const playerTitle = document.getElementById('new-player-title');
    const currentTimeEl = document.getElementById('current-wave-time');
    const totalTimeEl = document.getElementById('total-wave-time');
    const volumeIcon = document.getElementById('volume-icon');
    const volumeSlider = document.getElementById('volume-slider');

    // اگر پلیر کلا تو صفحه نیست، بقیه کدها اجرا نشن تا ارور نده
    if (!newPlayerBar) {
        console.error("⚠️ پلیر اصلی در صفحه یافت نشد!");
        return;
    }

    // تنظیمات کتابخانه Wavesurfer
    const wavesurfer = WaveSurfer.create({
        container: '#waveform',
        waveColor: 'rgba(150, 150, 150, 0.4)',
        progressColor: '#FF7F50',
        barWidth: 3,
        barGap: 2,
        barRadius: 3,
        height: 40,
        cursorWidth: 2,
        cursorColor: '#FF7F50',
        normalize: true
    });

    const formatTime = (seconds) => {
        if (isNaN(seconds)) return "0:00";
        const min = Math.floor(seconds / 60);
        const sec = Math.floor(seconds % 60);
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    };

    // مدیریت پلی‌لیست اپیزودها
    const allEpisodes = Array.from(document.querySelectorAll('.episode-play'));
    let currentEpisodeIndex = 0;

    const playEpisodeByIndex = (index) => {
        if (index >= 0 && index < allEpisodes.length) {
            currentEpisodeIndex = index;
            const btn = allEpisodes[index];
            const audioSrc = btn.getAttribute('data-audio');
            const title = btn.getAttribute('data-title');
            
            if (playerTitle) playerTitle.textContent = title;
            newPlayerBar.classList.add('show');
            if (playPauseBtn) playPauseBtn.innerHTML = '⏳';
            wavesurfer.load(audioSrc);
        }
    };

    // کلیک روی دکمه‌های "بشنوید" در صفحه
    allEpisodes.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            playEpisodeByIndex(index);
        });
    });

    // رویدادهای Wavesurfer
    wavesurfer.on('ready', () => {
        if (totalTimeEl) totalTimeEl.textContent = formatTime(wavesurfer.getDuration());
        wavesurfer.play();
    });

    wavesurfer.on('audioprocess', () => {
        if (currentTimeEl) currentTimeEl.textContent = formatTime(wavesurfer.getCurrentTime());
    });
    wavesurfer.on('seeking', () => {
        if (currentTimeEl) currentTimeEl.textContent = formatTime(wavesurfer.getCurrentTime());
    });

    wavesurfer.on('play', () => { if (playPauseBtn) playPauseBtn.innerHTML = '⏸'; });
    wavesurfer.on('pause', () => { if (playPauseBtn) playPauseBtn.innerHTML = '▶'; });

    // ۱. دکمه مرکزی پلی / پاز
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', () => wavesurfer.playPause());
    }

    // ۲. دکمه‌های پرش ۱۵ ثانیه
    if (skipBackBtn) skipBackBtn.addEventListener('click', () => wavesurfer.skip(-15));
    if (skipForwardBtn) skipForwardBtn.addEventListener('click', () => wavesurfer.skip(15));

    // ۳. دکمه‌های سوییچ بین اپیزودها
    if (nextEpisodeBtn) {
        nextEpisodeBtn.addEventListener('click', () => {
            let nextIndex = currentEpisodeIndex + 1;
            if (nextIndex >= allEpisodes.length) { nextIndex = 0; }
            playEpisodeByIndex(nextIndex);
        });
    }

    if (prevEpisodeBtn) {
        prevEpisodeBtn.addEventListener('click', () => {
            let prevIndex = currentEpisodeIndex - 1;
            if (prevIndex < 0) { prevIndex = allEpisodes.length - 1; }
            playEpisodeByIndex(prevIndex);
        });
    }

    // ۴. مدیریت صدا و نوار عمودی
    let isMuted = false;
    let previousVolume = 1;

    if (volumeSlider && muteBtn && volumeIcon) {
        const updateVolumeVisuals = (value) => {
            const percentage = value * 100;
            volumeSlider.style.background = `linear-gradient(to right, var(--accent-color) ${percentage}%, rgba(150, 150, 150, 0.3) ${percentage}%)`;
        };

        volumeSlider.addEventListener('input', (e) => {
            const vol = parseFloat(e.target.value);
            wavesurfer.setVolume(vol);
            updateVolumeVisuals(vol);
            
            if (vol === 0) {
                isMuted = true;
                muteBtn.classList.add('muted');
                volumeIcon.innerHTML = '<line x1="1" y1="1" x2="23" y2="23"></line><path d="M9 9v6a3 3 0 0 0 6 0v-2"></path>';
            } else {
                isMuted = false;
                muteBtn.classList.remove('muted');
                volumeIcon.innerHTML = '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>';
            }
        });

        muteBtn.addEventListener('click', () => {
            isMuted = !isMuted;
            if (isMuted) {
                previousVolume = volumeSlider.value;
                wavesurfer.setVolume(0);
                volumeSlider.value = 0;
                updateVolumeVisuals(0);
                muteBtn.classList.add('muted');
                volumeIcon.innerHTML = '<line x1="1" y1="1" x2="23" y2="23"></line><path d="M9 9v6a3 3 0 0 0 6 0v-2"></path>';
            } else {
                const restoreVolume = previousVolume > 0 ? previousVolume : 1;
                wavesurfer.setVolume(restoreVolume);
                volumeSlider.value = restoreVolume;
                updateVolumeVisuals(restoreVolume);
                muteBtn.classList.remove('muted');
                volumeIcon.innerHTML = '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>';
            }
        });

        updateVolumeVisuals(volumeSlider.value);
    } else {
        console.error("⚠️ المان‌های تنظیم صدا در HTML پیدا نشدند.");
    }

    // ۵. بستن پلیر
    if (closePlayerBtn) {
        closePlayerBtn.addEventListener('click', () => {
            wavesurfer.pause();
            newPlayerBar.classList.remove('show');
        });
    } else {
        console.error("⚠️ دکمه کلوز پلیر در HTML پیدا نشد.");
    }
    // دریافت المان‌های منوی همبرگری
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

// کلیک روی دکمه همبرگری
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// بسته شدن منو هنگام کلیک روی لینک‌های داخل آن
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});
// اسکرول نرم و بسته شدن هوشمند منو
document.querySelectorAll('.nav-menu a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        
        // اگر لینک فقط # نبود
        if (targetId !== '#') {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);

            // بستن منوی همبرگری
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');

            // اسکرول نرم به بخش مربوطه
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});
});
