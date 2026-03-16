document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Scroll Animations ---
    const revealElements = document.querySelectorAll('.reveal, .fade-in-up');
    const revealOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));

    // --- 2. Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // --- 3. Login System ---
    const PASSWORDS = {
        "ano": "Halo, Arkan! ✨",
        "mpruy": "Halo, Samiya! ✨"
    };

    const loginOverlay = document.getElementById('loginOverlay');
    const loginBtn = document.getElementById('loginBtn');
    const loginPassword = document.getElementById('loginPassword');
    const loginError = document.getElementById('loginError');
    const floatingAddBtn = document.getElementById('floatingAddBtn');
    const musicPlayer = document.getElementById('musicPlayer');
    const userGreeting = document.getElementById('userGreeting');

    function updateGreeting() {
        const loggedInUser = sessionStorage.getItem('loggedInUser');
        if (loggedInUser && PASSWORDS[loggedInUser]) {
            if (userGreeting) userGreeting.innerText = PASSWORDS[loggedInUser];
        }
    }

    // Cek apakah sudah login di sesi ini
    if (sessionStorage.getItem('isLoggedIn') === 'true') {
        if (loginOverlay) loginOverlay.style.display = 'none';
        if (floatingAddBtn) floatingAddBtn.style.display = 'block';
        if (musicPlayer) musicPlayer.style.display = 'flex';
        updateGreeting();
        autoPlayMusic(); // Tetap coba autoplay jika sudah login
    } else {
        if (loginOverlay) loginOverlay.style.display = 'flex';
        if (floatingAddBtn) floatingAddBtn.style.display = 'none';
        if (musicPlayer) musicPlayer.style.display = 'none';
    }

    loginBtn.addEventListener('click', () => {
        const pwd = loginPassword.value.toLowerCase();
        if (PASSWORDS[pwd]) {
            sessionStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('loggedInUser', pwd);
            updateGreeting();
            autoPlayMusic(); // Pemicu musik dengan interaksi klik login

            loginOverlay.style.opacity = '0';
            setTimeout(() => {
                loginOverlay.style.display = 'none';
                floatingAddBtn.style.display = 'block';
                if(musicPlayer) musicPlayer.style.display = 'flex';
            }, 500);
        } else {
            loginError.style.display = 'block';
        }
    });

    // Enter key to login
    loginPassword.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            loginBtn.click();
        }
    });

    // --- Sistem Playlist Musik ---
    const playlist = [
        { src: 'music.mp3', title: 'Bercinta lewat kata - Donne Maula' },
        { src: 'music2.mp3', title: 'Love Epiphany - Reality Club' }
    ];
    let currentSongIndex = 0;

    function updateMusicInfo() {
        const bgMusic = document.getElementById('bgMusic');
        const musicTitle = document.getElementById('musicTitle');
        const musicToggleBtn = document.getElementById('musicToggleBtn');
        
        if (bgMusic && musicTitle) {
            bgMusic.src = playlist[currentSongIndex].src;
            musicTitle.innerText = playlist[currentSongIndex].title;
            
            // Tampilkan judul sebentar saat ganti lagu
            musicTitle.classList.add('show');
            setTimeout(() => musicTitle.classList.remove('show'), 6000);
        }
    }

    // --- Fungsi Putar Musik Agresif ---
    function autoPlayMusic() {
        const bgMusic = document.getElementById('bgMusic');
        const musicToggleBtn = document.getElementById('musicToggleBtn');
        const musicTitle = document.getElementById('musicTitle');

        if (!bgMusic) return;

        // Coba putar dengan suara
        bgMusic.play().then(() => {
            onMusicStarted(musicToggleBtn, musicTitle);
        }).catch(() => {
            // Jika diblokir, putar secara MUTED (diizinkan browser)
            bgMusic.muted = true;
            bgMusic.play().then(() => {
                onMusicStarted(musicToggleBtn, musicTitle);
                console.log("Musik diputar tanpa suara (muted) menanti klik user");
            });
        });
    }

    function onMusicStarted(btn, title) {
        if(btn) {
            btn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            btn.classList.remove('blinking');
        }
        if (title) {
            title.classList.add('show');
            setTimeout(() => title.classList.remove('show'), 6000);
        }
    }

    // Unmute otomatis saat ada interaksi apa pun
    const unlockAudio = () => {
        const bgMusic = document.getElementById('bgMusic');
        if (bgMusic && bgMusic.muted) {
            bgMusic.muted = false;
        }
        window.removeEventListener('click', unlockAudio);
        window.removeEventListener('scroll', unlockAudio);
        window.removeEventListener('touchstart', unlockAudio);
    };

    window.addEventListener('click', unlockAudio);
    window.addEventListener('scroll', unlockAudio);
    window.addEventListener('touchstart', unlockAudio);

    // Jalankan segera saat loading
    autoPlayMusic();

    // --- 4. Add Content Modal & Logic ---
    const addModal = document.getElementById('addModal');
    const closeAddModal = document.getElementById('closeAddModal');
    const inputType = document.getElementById('inputType');
    const titleGroup = document.getElementById('titleGroup');
    const tagGroup = document.getElementById('tagGroup');
    const descGroup = document.getElementById('descGroup');
    const imageGroup = document.getElementById('imageGroup');
    const saveBtn = document.getElementById('saveBtn');
    const inputImage = document.getElementById('inputImage');
    const dateGroup = document.getElementById('dateGroup');

    // Detail Modal
    const storyDetailModal = document.getElementById('storyDetailModal');
    const closeStoryDetail = document.getElementById('closeStoryDetail');
    const storyDetailBody = document.getElementById('storyDetailBody');
    const backToJournal = document.getElementById('backToJournal');

    floatingAddBtn.addEventListener('click', () => {
        addModal.style.display = 'flex';
    });

    closeStoryDetail.addEventListener('click', () => {
        storyDetailModal.style.display = 'none';
    });

    backToJournal.addEventListener('click', () => {
        storyDetailModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === storyDetailModal) storyDetailModal.style.display = 'none';
    });

    // Tombol clear semua local storage untuk hapus semua foto/cerita tanpa re-code (Opsional). Hidden secret button :)
    // Digunakan kalau ingin bersih-bersih Storage User.
    window.clearAllData = function() {
        if(confirm("Yakin hapus SEMUA isi jurnal (galeri, cerita, wishlist)?")) {
            localStorage.setItem('savedPhotos', '[]');
            localStorage.setItem('savedStories', '[]');
            localStorage.setItem('savedWishlists', '[]');
            refreshUI();
        }
    }

    closeAddModal.addEventListener('click', () => {
        addModal.style.display = 'none';
    });

    // Ganti form berdasarkan tipe
    inputType.addEventListener('change', () => {
        const val = inputType.value;
        const titleLabel = document.querySelector('label[for="inputTitle"]');
        const inputTitle = document.getElementById('inputTitle');

        if (val === 'cerita') {
            imageGroup.style.display = 'block';
            titleGroup.style.display = 'block';
            tagGroup.style.display = 'block';
            descGroup.style.display = 'block';
            dateGroup.style.display = 'block';
            titleLabel.innerText = "Judul Cerita";
            inputTitle.placeholder = "Contoh: Ngopi Sore, Jalan-jalan...";
        } else if (val === 'cerita_saja') {
            imageGroup.style.display = 'none';
            titleGroup.style.display = 'block';
            tagGroup.style.display = 'block';
            descGroup.style.display = 'block';
            dateGroup.style.display = 'block';
            titleLabel.innerText = "Judul Cerita";
            inputTitle.placeholder = "Contoh: Ngopi Sore, Jalan-jalan...";
        } else if (val === 'wishlist') {
            imageGroup.style.display = 'none';
            titleGroup.style.display = 'block';
            tagGroup.style.display = 'none';
            descGroup.style.display = 'none';
            dateGroup.style.display = 'none';
            titleLabel.innerText = "Isi Wishlist";
            inputTitle.placeholder = "Contoh: Pergi kulineran...";
        } else {
            // foto
            imageGroup.style.display = 'block';
            titleGroup.style.display = 'none';
            tagGroup.style.display = 'none';
            descGroup.style.display = 'none';
            dateGroup.style.display = 'none';
        }
    });

    // Load data lama dari LocalStorage
    function loadSavedData() {
        const savedPhotos = JSON.parse(localStorage.getItem('savedPhotos') || '[]');
        const savedStories = JSON.parse(localStorage.getItem('savedStories') || '[]');
        const savedWishlists = JSON.parse(localStorage.getItem('savedWishlists') || '[]');
        
        const galleryGrid = document.getElementById('galleryGrid');
        const storyList = document.getElementById('storyList');
        const wishlistContainer = document.getElementById('wishlistContainer');

        // Render Tambahan Foto
        if(savedPhotos.length > 0) {
             savedPhotos.forEach((photo, index) => {
                const div = document.createElement('div');
                div.className = 'gallery-item';
                div.style.position = 'relative';
                const isVideo = photo.startsWith('data:video');
                const mediaTag = isVideo 
                    ? `<video src="${photo}" muted autoplay loop playsinline loading="lazy"></video>` 
                    : `<img src="${photo}" alt="Added Photo" loading="lazy">`;
                    
                div.innerHTML = `
                    ${mediaTag}
                    <button class="delete-btn" onclick="deletePhoto(${index})" title="Hapus Media"><i class="fa-solid fa-trash"></i></button>
                `;
                galleryGrid.appendChild(div);
            });
        }
       

        // Render Tambahan Cerita (Urutkan berdasarkan Tanggal)
        if(savedStories.length > 0) {
            // Urutkan: TERLAMA di atas (Ascending) agar membentuk alur cerita kronologis
            const sortedStories = [...savedStories].sort((a, b) => {
                const dateA = a.date ? new Date(a.date) : new Date(0);
                const dateB = b.date ? new Date(b.date) : new Date(0);
                return dateA - dateB;
            });

            sortedStories.forEach((story, index) => {
                // Cari index asli untuk keperluan hapus data
                const originalIndex = savedStories.findIndex(s => s === story);
                
                const div = document.createElement('div');
                div.className = 'story-card';
                div.style.position = 'relative';

                // Klik kartu untuk melihat cerita lengkap di Pop-up
                div.addEventListener('click', (e) => {
                    if (e.target.closest('.delete-btn')) return;
                    
                    const dateFormatted = story.date ? new Date(story.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
                    
                    storyDetailBody.innerHTML = `
                        <div class="detail-media">
                             ${story.image && story.image.startsWith('data:video') 
                                ? `<video src="${story.image}" controls autoplay loop playsinline></video>` 
                                : (story.image ? `<img src="${story.image}" alt="${story.title}">` : '')}
                        </div>
                        <div class="detail-header">
                            <span class="story-tag">${story.tag}</span>
                            <span style="font-style: italic; color: var(--text-muted);">By: ${story.author || 'Anonim'}</span>
                        </div>
                        <h2 class="detail-title">${story.title}</h2>
                        <div class="detail-desc">${story.desc.replace(/\n/g, '<br>')}</div>
                        ${story.date ? `<p style="color: var(--text-muted);"><i class="fa-regular fa-calendar-days"></i> ${dateFormatted}</p>` : ''}
                    `;
                    storyDetailModal.style.display = 'flex';
                });

                div.innerHTML = `
                    <button class="delete-btn story-delete" onclick="deleteStory(${originalIndex})" title="Hapus Cerita"><i class="fa-solid fa-trash"></i></button>
                    <div class="story-image" style="display: ${story.image ? 'block' : 'none'}">
                        ${story.image && story.image.startsWith('data:video') 
                            ? `<video src="${story.image}" muted autoplay loop playsinline loading="lazy"></video>` 
                            : (story.image ? `<img src="${story.image}" alt="${story.title}" loading="lazy">` : '')}
                    </div>
                    <div class="story-content">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                            <span class="story-tag">${story.tag}</span>
                            <span style="font-size: 0.75rem; color: var(--text-muted); font-style: italic;">By: ${story.author || 'Anonim'}</span>
                        </div>
                        <h3 class="story-title">${story.title}</h3>
                        <p class="story-desc">${story.desc}</p>
                        ${story.date ? `<small style="display: block; margin-top: 10px; color: var(--text-muted); font-family: var(--font-main);"><i class="fa-regular fa-calendar-days"></i> ${new Date(story.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</small>` : ''}
                    </div>
                `;
                storyList.appendChild(div);
            });
        }
        
        // Render Tambahan Wishlist
        if(savedWishlists.length > 0 && wishlistContainer) {
            savedWishlists.forEach((wish, index) => {
                const li = document.createElement('li');
                li.className = 'wishlist-item' + (wish.checked ? ' checked' : '');
                li.innerHTML = `
                    <label class="checkbox-container">
                        <input type="checkbox" onchange="toggleWishlist(${index})" ${wish.checked ? 'checked' : ''}>
                        <span class="checkmark"></span>
                        <span class="item-text">${wish.text}</span>
                    </label>
                    <button class="delete-btn" style="position:relative; top:0; right:0; margin-left:15px; display:inline-block; width:25px; height:25px; font-size:0.75rem;" onclick="deleteWishlist(${index})" title="Hapus Wishlist"><i class="fa-solid fa-trash"></i></button>
                `;
                li.style.display = 'flex';
                li.style.alignItems = 'center';
                li.style.justifyContent = 'space-between';
                wishlistContainer.appendChild(li);
            });
        }
        
    }

    // --- Fungsi Update UI tanpa Reload (Agar lagu tetap memutar) ---
    function refreshUI() {
        const galleryGrid = document.getElementById('galleryGrid');
        const storyList = document.getElementById('storyList');
        const wishlistContainer = document.getElementById('wishlistContainer');
        if (galleryGrid) galleryGrid.innerHTML = '';
        if (storyList) storyList.innerHTML = '';
        if (wishlistContainer) wishlistContainer.innerHTML = '';
        loadSavedData();
    }

    loadSavedData();

    // Fungsi Hapus Satuan (di-binding ke window agar onclick=".." di HTML string bisa jalan)
    window.deletePhoto = function(index) {
        if(confirm("Yakin ingin menghapus foto ini dari galeri?")) {
            const arr = JSON.parse(localStorage.getItem('savedPhotos') || '[]');
            arr.splice(index, 1);
            localStorage.setItem('savedPhotos', JSON.stringify(arr));
            refreshUI();
        }
    };

    window.deleteStory = function(index) {
        if(confirm("Yakin ingin menghapus cerita ini?")) {
            const arr = JSON.parse(localStorage.getItem('savedStories') || '[]');
            arr.splice(index, 1);
            localStorage.setItem('savedStories', JSON.stringify(arr));
            refreshUI();
        }
    };

    window.deleteWishlist = function(index) {
        if(confirm("Yakin ingin menghapus wishlist ini?")) {
            const arr = JSON.parse(localStorage.getItem('savedWishlists') || '[]');
            arr.splice(index, 1);
            localStorage.setItem('savedWishlists', JSON.stringify(arr));
            refreshUI();
        }
    };

    window.toggleWishlist = function(index) {
        const arr = JSON.parse(localStorage.getItem('savedWishlists') || '[]');
        const isChecking = !arr[index].checked;
        
        if (isChecking) {
            // Jika mencentang, tampilkan popup lalu hapus item
            const wishlistOverlay = document.getElementById('wishlistSuccessOverlay');
            if (wishlistOverlay) {
                wishlistOverlay.style.display = 'flex';
                // Tunggu 2.5 detik, mulai animasi keluar
                setTimeout(() => {
                    wishlistOverlay.style.animation = 'fadeOutBg 0.5s forwards';
                    const successBox = document.getElementById('wishlistSuccessBox');
                    if (successBox) successBox.style.animation = 'popOut 0.5s forwards';
                    
                    // Setelah animasi selesai, hapus dari localStorage dan update UI
                    setTimeout(() => {
                        arr.splice(index, 1);
                        localStorage.setItem('savedWishlists', JSON.stringify(arr));
                        wishlistOverlay.style.display = 'none';
                        refreshUI();
                    }, 500);
                }, 2500);
            } else {
                arr.splice(index, 1);
                localStorage.setItem('savedWishlists', JSON.stringify(arr));
                refreshUI();
            }
        } else {
            arr[index].checked = false;
            localStorage.setItem('savedWishlists', JSON.stringify(arr));
            refreshUI();
        }
    };

    // Fungsi convert File ke Base64 (untuk simpan di localStorage)
    function getBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    }

    saveBtn.addEventListener('click', async () => {
        const val = inputType.value;
        const file = inputImage.files[0];
        
        if ((val === 'foto' || val === 'cerita') && !file) {
            alert("Pilih foto/video terlebih dahulu!");
            return;
        }

        const author = document.getElementById('inputAuthor').value;
        if (!author) {
            alert("Pilih siapa penulisnya terlebih dahulu!");
            return;
        }

        // --- Cek batas localStorage agar tidak crash (maks sekitar ~5MB) ---
        if(file && file.size > 2 * 1024 * 1024) { 
            alert("Peringatan: Ukuran file agak besar (" + (file.size/1024/1024).toFixed(2) + " MB). Karena belum terhubung ke database asli, kalau browser macet sebaiknya kompres foto/videonya dulu!");
        }

        saveBtn.innerText = "Menyimpan...";
        saveBtn.disabled = true;

        try {
            let base64Image = null;
            if (file) {
                base64Image = await getBase64(file);
            }

            if (val === 'wishlist') {
                const title = document.getElementById('inputTitle').value || 'Tanpa Keterangan';
                const wishlistArr = JSON.parse(localStorage.getItem('savedWishlists') || '[]');
                wishlistArr.push({ text: title, checked: false });
                localStorage.setItem('savedWishlists', JSON.stringify(wishlistArr));
            } else {
                if (val === 'foto' || val === 'cerita') {
                    // Semua foto yang diupload selalu masuk ke Galeri Foto
                    const photosArr = JSON.parse(localStorage.getItem('savedPhotos') || '[]');
                    if (base64Image) {
                        photosArr.push(base64Image);
                        localStorage.setItem('savedPhotos', JSON.stringify(photosArr));
                    }
                }

                if (val === 'cerita' || val === 'cerita_saja') {
                    const title = document.getElementById('inputTitle').value || 'Tanpa Judul';
                    const tag = document.getElementById('inputTag').value || 'Memori';
                    const desc = document.getElementById('inputDesc').value || '';
                    const date = document.getElementById('inputDate').value;
                    const author = document.getElementById('inputAuthor').value;
                    
                    const storiesArr = JSON.parse(localStorage.getItem('savedStories') || '[]');
                    storiesArr.unshift({ image: base64Image, title, tag, desc, date, author });
                    localStorage.setItem('savedStories', JSON.stringify(storiesArr));
                }
            }

            // Hapus form setelah disimpan supaya bersih
            inputImage.value = '';
            document.getElementById('inputTitle').value = '';
            document.getElementById('inputTag').value = '';
            document.getElementById('inputDesc').value = '';
            document.getElementById('inputDate').value = '';
            document.getElementById('inputAuthor').value = '';

            addModal.style.display = 'none';

            // Tampilkan popup sukses simpan
            const saveOverlay = document.getElementById('saveSuccessOverlay');
            if (saveOverlay) {
                saveOverlay.style.display = 'flex';
                setTimeout(() => {
                    saveOverlay.style.animation = 'fadeOutBg 0.5s forwards';
                    const saveBox = document.getElementById('saveSuccessBox');
                    if (saveBox) saveBox.style.animation = 'popOut 0.5s forwards';
                    
                    setTimeout(() => {
                        saveOverlay.style.display = 'none';
                        refreshUI(); 
                    }, 500);
                }, 2500);
            } else {
                refreshUI(); 
            }

        } catch (e) {
            console.error(e);
            alert("Gagal menyimpan file. Memory browser mungkin penuh.");
        } finally {
            saveBtn.innerText = "Simpan Momen";
            saveBtn.disabled = false;
        }
    });

    // --- 9. Music Player Logic ---
    const musicToggleBtn = document.getElementById('musicToggleBtn');
    const musicNextBtn = document.getElementById('musicNextBtn');
    const bgMusic = document.getElementById('bgMusic');

    if (musicToggleBtn && bgMusic) {
        musicToggleBtn.addEventListener('click', () => {
            if (bgMusic.paused) {
                bgMusic.play().then(() => {
                    musicToggleBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                    musicToggleBtn.classList.remove('blinking');
                }).catch(err => console.log("Gagal putar musik"));
            } else {
                bgMusic.pause();
                musicToggleBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
            }
        });

        if (musicNextBtn) {
            musicNextBtn.addEventListener('click', () => {
                currentSongIndex = (currentSongIndex + 1) % playlist.length;
                updateMusicInfo();
                bgMusic.play();
                musicToggleBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            });
        }

        // Otomatis lagu selanjutnya
        bgMusic.addEventListener('ended', () => {
            currentSongIndex = (currentSongIndex + 1) % playlist.length;
            updateMusicInfo();
            bgMusic.play();
        });
    }
});
