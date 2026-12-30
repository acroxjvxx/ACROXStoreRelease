(() => {
    const WALLPAPERS = [
        {
            id: 'wp-skull-live',
            name: 'Skull Live Wallpaper',
            category: 'wallpaper_animati',
            price: 1500,
            badge: '🎬 ANIMATO',
            type: 'video',
            ext: 'mp4',
            driveId: '15Eh4e0yR2vMe2fyBrg5f7T_3mOYys7Vo',
            viewUrl: 'https://drive.google.com/file/d/15Eh4e0yR2vMe2fyBrg5f7T_3mOYys7Vo/view?usp=sharing',
            downloadUrl: 'https://drive.google.com/uc?export=download&id=15Eh4e0yR2vMe2fyBrg5f7T_3mOYys7Vo',
            poster: 'https://drive.google.com/thumbnail?id=15ACo-FNwulD4fGLIvBwEMfroFV9jA5F-&sz=w1000',
            desc: 'Sfondo animato in loop con teschio ad alta risoluzione.'
        },
        {
            id: 'wp-animated-2',
            name: 'Dead By DayLight',
            category: 'wallpaper_animati',
            price: 800,
            badge: '🎬 ANIMATO',
            type: 'video',
            ext: 'mp4',
            driveId: '19IX697n2m3RjZzkzgx91yI4cgzdBG7Zk',
            viewUrl: 'https://drive.google.com/file/d/19IX697n2m3RjZzkzgx91yI4cgzdBG7Zk/view?usp=drive_link',
            downloadUrl: 'https://drive.google.com/uc?export=download&id=19IX697n2m3RjZzkzgx91yI4cgzdBG7Zk',
            poster: 'https://drive.google.com/thumbnail?id=1ycLHas6qVQu51bU1VkE8TVr9UlU4vQjA&sz=w1000',
            desc: 'Sfondo animato in loop ad alta risoluzione.'
        },
        {
            id: 'wp-anime-eyes',
            name: 'AnimeEyes',
            category: 'wallpaper_animati',
            price: 1200,
            badge: '🎬 ANIMATO',
            type: 'video',
            ext: 'mp4',
            driveId: '1FTOPvocj7mVqa5bpKBEoenL-xLvBM4FM',
            viewUrl: 'https://drive.google.com/file/d/1FTOPvocj7mVqa5bpKBEoenL-xLvBM4FM/view?usp=sharing',
            downloadUrl: 'https://drive.google.com/uc?export=download&id=1FTOPvocj7mVqa5bpKBEoenL-xLvBM4FM',
            poster: 'https://drive.google.com/thumbnail?id=1yibkOXw3ugb2cj_hrxIC_tAeGcm9oKmY&sz=w1000',
            desc: 'Sfondo animato in loop ad alta risoluzione.'
        },
        {
            id: 'wp-moonlit-highway-drive',
            name: 'Moonlit Highway Drive',
            category: 'wallpaper_animati',
            price: 800,
            badge: '🎬 ANIMATO',
            type: 'video',
            ext: 'mp4',
            driveId: '1Hp65PYu41lPua1lt1BaglzYL4V9Kko6N',
            viewUrl: 'https://drive.google.com/file/d/1Hp65PYu41lPua1lt1BaglzYL4V9Kko6N/view?usp=sharing',
            downloadUrl: 'https://drive.google.com/uc?export=download&id=1Hp65PYu41lPua1lt1BaglzYL4V9Kko6N',
            poster: 'https://drive.google.com/thumbnail?id=1g5CIip9ZPHlfipACf0TwOn31Nv2ysUdk&sz=w1000',
            desc: 'Sfondo animato in loop con atmosfera notturna in autostrada.'
        },
        {
            id: 'wp-vibrant-nebula-burst',
            name: 'Vibrant Nebula Burst in Deep Space',
            category: 'wallpaper_animati',
            price: 1500,
            badge: '🎬 ANIMATO',
            type: 'video',
            ext: 'mp4',
            driveId: '13kZPwuQCUn4sEqNYsPEAWVH658pi3zi_',
            viewUrl: 'https://drive.google.com/file/d/13kZPwuQCUn4sEqNYsPEAWVH658pi3zi_/view?usp=sharing',
            downloadUrl: 'https://drive.google.com/uc?export=download&id=13kZPwuQCUn4sEqNYsPEAWVH658pi3zi_',
            poster: 'https://drive.google.com/thumbnail?id=1ewzzbNBPaXx4Lo29m_Viga3xmhbkLzjd&sz=w1000',
            desc: 'Sfondo animato in loop con esplosione di nebulosa nello spazio profondo.'
        },
        {
            id: 'wp-animated-6',
            name: 'Dark Heart of Space',
            category: 'wallpaper_animati',
            price: 1000,
            badge: '🎬 ANIMATO',
            type: 'video',
            ext: 'mp4',
            driveId: '1RHY6-TlEzWyaQ-etpKDF64-yCLa-oABG',
            viewUrl: 'https://drive.google.com/file/d/1RHY6-TlEzWyaQ-etpKDF64-yCLa-oABG/view?usp=sharing',
            downloadUrl: 'https://drive.google.com/uc?export=download&id=1RHY6-TlEzWyaQ-etpKDF64-yCLa-oABG',
            poster: 'https://drive.google.com/thumbnail?id=15_We2B1rQngfUIlWKfF1BouH3X8xgqTZ&sz=w1000',
            desc: 'Sfondo animato in loop ad alta risoluzione.'
        },
        {
            id: 'wp-animated-7',
            name: 'White Toyota Drifting',
            category: 'wallpaper_animati',
            price: 1000,
            badge: '🎬 ANIMATO',
            type: 'video',
            ext: 'mp4',
            driveId: '1nG8zIsaDxPMudA0c_41wX2fp_pOY3cmY',
            viewUrl: 'https://drive.google.com/file/d/1nG8zIsaDxPMudA0c_41wX2fp_pOY3cmY/view?usp=sharing',
            downloadUrl: 'https://drive.google.com/uc?export=download&id=1nG8zIsaDxPMudA0c_41wX2fp_pOY3cmY',
            poster: 'https://drive.google.com/thumbnail?id=1Pcmc0-WU6PWJFxUYK73KNkaXMpfpLk9a&sz=w1000',
            desc: 'Sfondo animato in loop ad alta risoluzione.'
        },
        {
            id: 'wp-animated-8',
            name: 'JDM Girl by the Sea',
            category: 'wallpaper_animati',
            price: 1000,
            badge: '🎬 ANIMATO',
            type: 'video',
            ext: 'mp4',
            driveId: '1XalqihIIUFyaP0cy1BYCKudDcgDE86rw',
            viewUrl: 'https://drive.google.com/file/d/1XalqihIIUFyaP0cy1BYCKudDcgDE86rw/view?usp=sharing',
            downloadUrl: 'https://drive.google.com/uc?export=download&id=1XalqihIIUFyaP0cy1BYCKudDcgDE86rw',
            poster: 'https://drive.google.com/thumbnail?id=1TqJStF32x7J7_cmD5QBlpKLCcNeUrjZe&sz=w1000',
            desc: 'Sfondo animato in loop ad alta risoluzione.'
        },
        {
            id: 'wp-animated-9',
            name: 'Giraffe The Last of Us',
            category: 'wallpaper_animati',
            price: 600,
            badge: '🎬 ANIMATO',
            type: 'video',
            ext: 'mp4',
            driveId: '1Xy3Sb4Xm9O7rbvGt_vibEPWo1i3lBvmc',
            viewUrl: 'https://drive.google.com/file/d/1Xy3Sb4Xm9O7rbvGt_vibEPWo1i3lBvmc/view?usp=sharing',
            downloadUrl: 'https://drive.google.com/uc?export=download&id=1Xy3Sb4Xm9O7rbvGt_vibEPWo1i3lBvmc',
            poster: 'https://drive.google.com/thumbnail?id=1ESl2-urdV23pJyb3LIJ6yuaBH527wJ1m&sz=w1000',
            desc: 'Sfondo animato in loop ad alta risoluzione.'
        },
        {
            id: 'wp-animated-10',
            name: 'Shimiko - Blue Archive',
            category: 'wallpaper_animati',
            price: 1000,
            badge: '🎬 ANIMATO',
            type: 'video',
            ext: 'mp4',
            driveId: '1s-78eXL7DZ9sxcYzwnKCLdeo3zPDTM2s',
            viewUrl: 'https://drive.google.com/file/d/1s-78eXL7DZ9sxcYzwnKCLdeo3zPDTM2s/view?usp=sharing',
            downloadUrl: 'https://drive.google.com/uc?export=download&id=1s-78eXL7DZ9sxcYzwnKCLdeo3zPDTM2s',
            poster: 'https://drive.google.com/thumbnail?id=1EWUuwkdCs5mLjmC_U9HvCZjGnA17s03z&sz=w1000',
            desc: 'Sfondo animato in loop ad alta risoluzione.'
        },
        {
            id: 'wp-doom-wallpaper',
            name: 'Doctor Doom Dark green Wallpaper',
            category: 'wallpaper_statici',
            price: 300,
            badge: '🖼️ Statico',
            type: 'image',
            ext: 'jpg',
            driveId: '1BiVuTofg4uAVBJBmWdp9ktUaIp_NmLQb',
            downloadUrl: 'https://drive.google.com/uc?export=download&id=1BiVuTofg4uAVBJBmWdp9ktUaIp_NmLQb',
            src: 'https://drive.google.com/thumbnail?id=1BiVuTofg4uAVBJBmWdp9ktUaIp_NmLQb&sz=w1000',
            desc: 'Wallpaper statico ad alta risoluzione per desktop.'
        },
        {
            id: 'wp-aurora-borealis-winter',
            name: 'Aurora Borealis Winter Wallpaper',
            category: 'wallpaper_statici',
            price: 300,
            badge: '🖼️ Statico',
            type: 'image',
            ext: 'jpg',
            driveId: '10b4Qxah88yB8VaTEStxrJe8SlFwVT0VG',
            downloadUrl: 'https://drive.google.com/uc?export=download&id=10b4Qxah88yB8VaTEStxrJe8SlFwVT0VG',
            src: 'https://drive.google.com/thumbnail?id=10b4Qxah88yB8VaTEStxrJe8SlFwVT0VG&sz=w1000',
            desc: 'Wallpaper statico invernale con aurora boreale ad alta risoluzione.'
        },
        {
            id: 'wp-planet-earth',
            name: 'Planet Earth Wallpaper',
            category: 'wallpaper_statici',
            price: 300,
            badge: '🖼️ Statico',
            type: 'image',
            ext: 'jpg',
            driveId: '18NG-ARkQ3QJz4RMttqrLf7mATcgP3an2',
            viewUrl: 'https://drive.google.com/file/d/18NG-ARkQ3QJz4RMttqrLf7mATcgP3an2/view?usp=sharing',
            downloadUrl: 'https://drive.google.com/uc?export=download&id=18NG-ARkQ3QJz4RMttqrLf7mATcgP3an2',
            src: 'https://drive.google.com/thumbnail?id=18NG-ARkQ3QJz4RMttqrLf7mATcgP3an2&sz=w1000',
            desc: 'Wallpaper statico ad alta risoluzione con il pianeta Terra.'
        }
    ];

    window.ACROX_WALLPAPERS = WALLPAPERS;

    const INSTALLED_KEY = 'acrox_installed_wallpapers';
    const ACTIVE_KEY = 'acrox_active_wallpaper';
    const SHOP_MONEY_KEY = typeof window.SHOP_MONEY_KEY === 'string' ? window.SHOP_MONEY_KEY : 'acrox_torneo_money';
    const PURCHASED_PREFIX = typeof window.PURCHASED_PREFIX === 'string' ? window.PURCHASED_PREFIX : 'acrox_purchased_';

    // Traccia i download attivi per consentire l'annullamento
    const activeDownloads = new Map();

    // Stato modale acquisto elegante
    let purchaseResolver = null;
    let purchaseInstallCallback = null;

    function ensurePurchaseModal() {
        if (!document.getElementById('acrox-wp-modal-style')) {
            const style = document.createElement('style');
            style.id = 'acrox-wp-modal-style';
            style.textContent = `
                #acrox-wp-purchase-modal {
                    display: none;
                    position: fixed;
                    inset: 0;
                    background: rgba(5, 6, 12, 0.78);
                    backdrop-filter: blur(14px);
                    z-index: 100000;
                    align-items: center;
                    justify-content: center;
                    padding: 16px;
                }
                #acrox-wp-purchase-modal.show { display: flex; }
                #acrox-wp-purchase-modal .wp-modal-box {
                    position: relative;
                    width: min(420px, 94vw);
                    padding: 26px 24px 22px;
                    border-radius: 24px;
                    background: linear-gradient(165deg, rgba(28, 30, 44, 0.97) 0%, rgba(14, 15, 23, 0.99) 100%);
                    border: 1px solid rgba(139, 92, 246, 0.38);
                    box-shadow: 0 28px 70px rgba(0, 0, 0, 0.88), 0 0 0 1px rgba(255, 255, 255, 0.05) inset;
                    color: #fff;
                    text-align: center;
                    animation: wpModalPop 0.2s cubic-bezier(0.22, 1, 0.36, 1);
                }
                @keyframes wpModalPop {
                    from { opacity: 0; transform: translateY(12px) scale(0.96); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                #acrox-wp-purchase-modal .wp-modal-close {
                    position: absolute;
                    top: 14px;
                    right: 14px;
                    width: 32px;
                    height: 32px;
                    border-radius: 10px;
                    border: 1px solid rgba(255, 255, 255, 0.12);
                    background: rgba(255, 255, 255, 0.05);
                    color: #94a3b8;
                    font-weight: 700;
                    cursor: pointer;
                }
                #acrox-wp-purchase-modal .wp-modal-close:hover { background: rgba(255, 255, 255, 0.14); color: #fff; }
                #acrox-wp-purchase-modal .wp-modal-badge {
                    display: inline-block;
                    padding: 4px 12px;
                    border-radius: 999px;
                    font-size: 11px;
                    font-weight: 800;
                    letter-spacing: 0.05em;
                    color: #c4b5fd;
                    background: rgba(139, 92, 246, 0.2);
                    border: 1px solid rgba(139, 92, 246, 0.38);
                    margin-bottom: 14px;
                }
                #acrox-wp-purchase-modal .wp-modal-badge.success {
                    color: #6ee7b7;
                    background: rgba(16, 185, 129, 0.2);
                    border-color: rgba(16, 185, 129, 0.42);
                }
                #acrox-wp-purchase-modal .wp-modal-preview {
                    width: 100%;
                    height: 150px;
                    border-radius: 16px;
                    overflow: hidden;
                    margin-bottom: 14px;
                    border: 1px solid rgba(255, 255, 255, 0.09);
                    background: rgba(9, 10, 15, 0.75);
                }
                #acrox-wp-purchase-modal .wp-modal-preview img { width: 100%; height: 100%; object-fit: cover; display: block; }
                #acrox-wp-purchase-modal .wp-modal-icon { font-size: 2.6rem; margin-bottom: 8px; }
                #acrox-wp-purchase-modal .wp-modal-title { font-size: 1.2rem; font-weight: 800; margin: 0 0 6px; }
                #acrox-wp-purchase-modal .wp-modal-sub { font-size: 0.86rem; color: #94a3b8; margin: 0 0 16px; line-height: 1.45; }
                #acrox-wp-purchase-modal .wp-modal-summary {
                    background: rgba(10, 11, 16, 0.75);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    border-radius: 16px;
                    padding: 12px 16px;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    margin-bottom: 18px;
                    text-align: left;
                }
                #acrox-wp-purchase-modal .wp-sum-row { display: flex; justify-content: space-between; align-items: center; font-size: 0.88rem; color: #cbd5e1; }
                #acrox-wp-purchase-modal .wp-sum-row strong { color: #fbbf24; font-weight: 800; }
                #acrox-wp-purchase-modal .wp-sum-row.highlight span { color: #fff; font-weight: 700; }
                #acrox-wp-purchase-modal .wp-sum-row.highlight strong { color: #34d399; font-size: 0.98rem; }
                #acrox-wp-purchase-modal .wp-sum-divider { height: 1px; background: rgba(255, 255, 255, 0.08); }
                #acrox-wp-purchase-modal .wp-modal-actions { display: grid; grid-template-columns: 1fr 1.35fr; gap: 10px; }
                #acrox-wp-purchase-modal .wp-modal-actions.single { grid-template-columns: 1fr; }
                #acrox-wp-purchase-modal .wp-btn-cancel {
                    padding: 12px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.12);
                    background: rgba(255, 255, 255, 0.06); color: #e2e8f0; font-weight: 700; cursor: pointer;
                }
                #acrox-wp-purchase-modal .wp-btn-cancel:hover { background: rgba(255, 255, 255, 0.12); }
                #acrox-wp-purchase-modal .wp-btn-confirm {
                    padding: 12px; border-radius: 12px; border: none;
                    background: linear-gradient(135deg, #23a55a, #10b981); color: #fff; font-weight: 800; cursor: pointer;
                    box-shadow: 0 10px 24px rgba(16, 185, 129, 0.3);
                }
                #acrox-wp-purchase-modal .wp-btn-install {
                    padding: 12px; border-radius: 12px; border: none;
                    background: linear-gradient(135deg, #06b6d4, #0284c7); color: #fff; font-weight: 800; cursor: pointer;
                }
                #acrox-wp-purchase-modal .wp-btn-done {
                    padding: 12px; border-radius: 12px; border: none;
                    background: linear-gradient(135deg, #8b5cf6, #6d28d9); color: #fff; font-weight: 800; cursor: pointer;
                }
            `;
            document.head.appendChild(style);
        }

        let modal = document.getElementById('acrox-wp-purchase-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'acrox-wp-purchase-modal';
            modal.innerHTML = `
                <div class="wp-modal-box" role="dialog" aria-modal="true">
                    <button type="button" class="wp-modal-close" aria-label="Chiudi">✕</button>
                    <div class="wp-modal-badge">⚡ CONFERMA ACQUISTO</div>
                    <div class="wp-modal-preview"><img src="" alt="" /></div>
                    <div class="wp-modal-icon" style="display:none;">🎉</div>
                    <h3 class="wp-modal-title"></h3>
                    <p class="wp-modal-sub"></p>
                    <div class="wp-modal-summary">
                        <div class="wp-sum-row"><span>Costo articolo</span><strong class="wp-price-val">0 🪙</strong></div>
                        <div class="wp-sum-row"><span>Saldo attuale</span><strong class="wp-before-val">0 🪙</strong></div>
                        <div class="wp-sum-divider"></div>
                        <div class="wp-sum-row highlight"><span>Saldo dopo l'acquisto</span><strong class="wp-after-val">0 🪙</strong></div>
                    </div>
                    <div class="wp-modal-actions confirm-row">
                        <button type="button" class="wp-btn-cancel">Annulla</button>
                        <button type="button" class="wp-btn-confirm">⚡ Conferma e paga</button>
                    </div>
                    <div class="wp-modal-actions done-row" style="display:none;">
                        <button type="button" class="wp-btn-install" style="display:none;">📥 Installa ora</button>
                        <button type="button" class="wp-btn-done">Fantastico ✓</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);

            const close = (result) => {
                modal.classList.remove('show');
                purchaseInstallCallback = null;
                if (purchaseResolver) {
                    const r = purchaseResolver;
                    purchaseResolver = null;
                    r(result);
                }
            };

            modal.addEventListener('click', (e) => {
                if (e.target === modal) close(false);
            });
            modal.querySelector('.wp-modal-close').onclick = () => close(false);
            modal.querySelector('.wp-btn-cancel').onclick = () => close(false);
            modal.querySelector('.wp-btn-confirm').onclick = () => close(true);
            modal.querySelector('.wp-btn-done').onclick = () => close(true);
            modal.querySelector('.wp-btn-install').onclick = () => {
                const cb = purchaseInstallCallback;
                close(true);
                if (typeof cb === 'function') cb();
            };

            window.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && modal.classList.contains('show')) close(false);
            });
        }
        return modal;
    }

    function openPurchaseConfirmModal({ title, price, balance, poster }) {
        const modal = ensurePurchaseModal();
        return new Promise((resolve) => {
            purchaseResolver = resolve;
            purchaseInstallCallback = null;

            const badge = modal.querySelector('.wp-modal-badge');
            badge.textContent = price === 0 ? '🎁 RISCATTO GRATUITO' : '⚡ CONFERMA ACQUISTO';
            badge.classList.remove('success');

            const preview = modal.querySelector('.wp-modal-preview');
            const icon = modal.querySelector('.wp-modal-icon');
            if (poster) {
                preview.querySelector('img').src = poster;
                preview.querySelector('img').alt = title;
                preview.style.display = 'block';
                icon.style.display = 'none';
            } else {
                preview.style.display = 'none';
                icon.textContent = '🛒';
                icon.style.display = 'block';
            }

            modal.querySelector('.wp-modal-title').textContent = title;
            modal.querySelector('.wp-modal-sub').textContent = price === 0
                ? 'Vuoi aggiungere questo wallpaper gratuitamente alla tua collezione?'
                : 'Controlla il riepilogo prima di completare il pagamento.';

            modal.querySelector('.wp-modal-summary').style.display = 'flex';
            modal.querySelector('.wp-price-val').textContent = price === 0 ? 'GRATIS' : `${price} 🪙`;
            modal.querySelector('.wp-before-val').textContent = `${balance} 🪙`;
            modal.querySelector('.wp-after-val').textContent = `${Math.max(0, balance - price)} 🪙`;

            modal.querySelector('.confirm-row').style.display = 'grid';
            modal.querySelector('.done-row').style.display = 'none';
            modal.classList.add('show');
        });
    }

    function openPurchaseSuccessModal({ title, price, newBalance, onInstall }) {
        const modal = ensurePurchaseModal();
        purchaseInstallCallback = onInstall || null;

        const badge = modal.querySelector('.wp-modal-badge');
        badge.textContent = '✅ ACQUISTO COMPLETATO';
        badge.classList.add('success');

        modal.querySelector('.wp-modal-preview').style.display = 'none';
        const icon = modal.querySelector('.wp-modal-icon');
        icon.textContent = '🎉';
        icon.style.display = 'block';

        modal.querySelector('.wp-modal-title').textContent = title;
        modal.querySelector('.wp-modal-sub').textContent = price === 0
            ? 'Wallpaper riscattato! Puoi installarlo subito.'
            : `Hai pagato ${price} 🪙. Saldo residuo: ${newBalance} 🪙.`;

        modal.querySelector('.wp-modal-summary').style.display = 'none';
        modal.querySelector('.confirm-row').style.display = 'none';

        const doneRow = modal.querySelector('.done-row');
        const installBtn = modal.querySelector('.wp-btn-install');
        if (typeof onInstall === 'function') {
            installBtn.style.display = 'block';
            doneRow.classList.remove('single');
        } else {
            installBtn.style.display = 'none';
            doneRow.classList.add('single');
        }
        doneRow.style.display = 'grid';
        modal.classList.add('show');
    }

    async function acquistaWallpaperConPopup(item, btn) {
        if (isPurchased(item)) {
            updateButtonState(btn, item);
            return;
        }

        const currentMoney = parseInt(localStorage.getItem(SHOP_MONEY_KEY) || '0', 10);
        if (currentMoney < item.price) {
            if (typeof window.mostraFondiInsufficientiModal === 'function') {
                window.mostraFondiInsufficientiModal(item.price - currentMoney, item.price, currentMoney);
            } else {
                alert(`Fondi insufficienti: ti servono ${item.price} 🪙 (hai ${currentMoney} 🪙).`);
            }
            return;
        }

        const confirmed = await openPurchaseConfirmModal({
            title: item.name,
            price: item.price,
            balance: currentMoney,
            poster: item.poster || item.src || ''
        });
        if (!confirmed) return;

        const latestMoney = parseInt(localStorage.getItem(SHOP_MONEY_KEY) || '0', 10);
        if (latestMoney < item.price) {
            if (typeof window.mostraFondiInsufficientiModal === 'function') {
                window.mostraFondiInsufficientiModal(item.price - latestMoney, item.price, latestMoney);
            }
            return;
        }

        const newBalance = latestMoney - item.price;
        localStorage.setItem(SHOP_MONEY_KEY, String(newBalance));
        if (typeof window.salvaSaldoMonete === 'function') {
            window.salvaSaldoMonete(newBalance);
        } else if (typeof window.initShopMoney === 'function') {
            window.initShopMoney();
        }

        localStorage.setItem(PURCHASED_PREFIX + item.name, 'true');
        updateButtonState(btn, item);
        if (typeof window.filterShopProducts === 'function') {
            window.filterShopProducts();
        }

        openPurchaseSuccessModal({
            title: item.name,
            price: item.price,
            newBalance,
            onInstall: async () => {
                const ok = await window.installaWallpaper(item, btn);
                if (ok) updateButtonState(btn, item);
            }
        });
    }

    function getInstalledMap() {
        try { return JSON.parse(localStorage.getItem(INSTALLED_KEY) || '{}'); } catch { return {}; }
    }

    function saveInstalledMap(map) {
        localStorage.setItem(INSTALLED_KEY, JSON.stringify(map));
    }

    function isPurchased(item) {
        return localStorage.getItem(PURCHASED_PREFIX + item.name) === 'true';
    }

    function formatBytes(bytes) {
        if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
        const units = ['B', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
        const value = bytes / Math.pow(1024, i);
        return `${value >= 100 || i === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[i]}`;
    }

    function formatDuration(seconds) {
        if (!Number.isFinite(seconds) || seconds < 0) return '--';
        const s = Math.ceil(seconds);
        if (s < 60) return `${s}s`;
        const m = Math.floor(s / 60);
        const remS = s % 60;
        if (m < 60) return `${m}m ${remS}s`;
        const h = Math.floor(m / 60);
        const remM = m % 60;
        return `${h}h ${remM}m`;
    }

    function ensureProgressUI(actionsGroup, itemId) {
        let box = actionsGroup.querySelector(`.wp-download-progress[data-wp-id="${itemId}"]`);
        if (!box) {
            box = document.createElement('div');
            box.className = 'wp-download-progress';
            box.setAttribute('data-wp-id', itemId);
            box.style.cssText = 'width:100%;margin-top:8px;font-size:12px;line-height:1.35;color:#cbd5e1;';
            box.innerHTML = `
                <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px;">
                    <span class="wp-dl-stats">Preparazione...</span>
                    <span class="wp-dl-eta">--</span>
                </div>
                <div style="width:100%;height:6px;background:rgba(148,163,184,0.22);border-radius:999px;overflow:hidden;">
                    <div class="wp-dl-bar" style="width:0%;height:100%;background:linear-gradient(90deg,#06b6d4,#3b82f6);transition:width 0.15s ease;"></div>
                </div>
            `;
            actionsGroup.appendChild(box);
        }
        return box;
    }

    function removeProgressUI(actionsGroup, itemId) {
        const box = actionsGroup?.querySelector(`.wp-download-progress[data-wp-id="${itemId}"]`);
        if (box) box.remove();
    }

    function ensureCancelButton(actionsGroup, itemId, onCancel) {
        let cancelBtn = actionsGroup.querySelector(`.btn-wp-cancel[data-wp-id="${itemId}"]`);
        if (!cancelBtn) {
            cancelBtn = document.createElement('button');
            cancelBtn.type = 'button';
            cancelBtn.className = 'btn-shop-action btn-wp-cancel';
            cancelBtn.setAttribute('data-wp-id', itemId);
            cancelBtn.textContent = '✖ Annulla';
            cancelBtn.style.cssText = 'background:linear-gradient(135deg,#ef4444,#b91c1c);color:#fff;margin-left:6px;';
            actionsGroup.appendChild(cancelBtn);
        }
        cancelBtn.disabled = false;
        cancelBtn.onclick = onCancel;
        return cancelBtn;
    }

    function removeCancelButton(actionsGroup, itemId) {
        const cancelBtn = actionsGroup?.querySelector(`.btn-wp-cancel[data-wp-id="${itemId}"]`);
        if (cancelBtn) cancelBtn.remove();
    }

    function createAbortError() {
        const err = new Error('Download annullato dall’utente');
        err.code = 'DOWNLOAD_CANCELLED';
        return err;
    }

    function downloadFileWithProgress(url, destPath, controller, onProgress, redirects = 0) {
        return new Promise((resolve, reject) => {
            if (controller.cancelled) return reject(createAbortError());
            if (redirects > 6) return reject(new Error('Troppi redirect'));

            const https = window.require('https');
            const fs = window.require('fs');

            const req = https.get(url, (res) => {
                controller.currentReq = req;

                if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location) {
                    res.resume();
                    return downloadFileWithProgress(res.headers.location, destPath, controller, onProgress, redirects + 1)
                        .then(resolve)
                        .catch(reject);
                }

                if (res.statusCode !== 200) {
                    res.resume();
                    return reject(new Error(`HTTP ${res.statusCode}`));
                }

                const contentType = String(res.headers['content-type'] || '').toLowerCase();
                if (contentType.includes('text/html')) {
                    res.resume();
                    return reject(new Error('Risposta HTML da Google Drive'));
                }

                const totalHeader = Number(res.headers['content-length']);
                const totalBytes = Number.isFinite(totalHeader) && totalHeader > 0 ? totalHeader : null;

                const file = fs.createWriteStream(destPath);
                controller.currentStream = file;

                let receivedBytes = 0;
                let lastTime = performance.now();
                let lastBytes = 0;
                let smoothedSpeed = 0;

                const cleanupPartial = () => {
                    try { file.destroy(); } catch {}
                    try { if (fs.existsSync(destPath)) fs.unlinkSync(destPath); } catch {}
                };

                controller.abort = () => {
                    controller.cancelled = true;
                    try { req.destroy(); } catch {}
                    try { res.destroy(); } catch {}
                    cleanupPartial();
                    reject(createAbortError());
                };

                res.on('data', (chunk) => {
                    if (controller.cancelled) return;
                    receivedBytes += chunk.length;

                    const now = performance.now();
                    const dt = (now - lastTime) / 1000;
                    if (dt >= 0.25) {
                        const instantSpeed = (receivedBytes - lastBytes) / dt;
                        smoothedSpeed = smoothedSpeed > 0
                            ? smoothedSpeed * 0.7 + instantSpeed * 0.3
                            : instantSpeed;
                        lastTime = now;
                        lastBytes = receivedBytes;
                    }

                    const remainingBytes = totalBytes ? Math.max(0, totalBytes - receivedBytes) : null;
                    const etaSeconds = remainingBytes !== null && smoothedSpeed > 0
                        ? remainingBytes / smoothedSpeed
                        : null;

                    if (typeof onProgress === 'function') {
                        onProgress({
                            receivedBytes,
                            totalBytes,
                            percent: totalBytes ? Math.min(100, (receivedBytes / totalBytes) * 100) : null,
                            speedBytesPerSec: smoothedSpeed,
                            etaSeconds
                        });
                    }
                });

                res.pipe(file);

                file.on('finish', () => {
                    if (controller.cancelled) {
                        cleanupPartial();
                        return reject(createAbortError());
                    }
                    file.close(() => resolve(destPath));
                });

                file.on('error', (err) => {
                    if (controller.cancelled) {
                        cleanupPartial();
                        return reject(createAbortError());
                    }
                    cleanupPartial();
                    reject(err);
                });

                req.on('error', (err) => {
                    if (controller.cancelled) {
                        cleanupPartial();
                        return reject(createAbortError());
                    }
                    cleanupPartial();
                    reject(err);
                });
            });

            controller.currentReq = req;
            controller.abort = () => {
                controller.cancelled = true;
                try { req.destroy(); } catch {}
                try { if (fs.existsSync(destPath)) fs.unlinkSync(destPath); } catch {}
                reject(createAbortError());
            };

            req.on('error', (err) => {
                if (controller.cancelled) return reject(createAbortError());
                reject(err);
            });
        });
    }

    window.annullaDownloadWallpaper = function (itemId) {
        const ctrl = activeDownloads.get(itemId);
        if (ctrl && typeof ctrl.abort === 'function') {
            ctrl.abort();
        }
        activeDownloads.delete(itemId);
    };

    window.installaWallpaper = async function (item, btnEl) {
        if (!navigator.onLine) {
            alert('⚠️ Nessuna connessione internet! Connettiti a una rete per scaricare e installare lo sfondo.');
            return false;
        }
        if (typeof window.require !== 'function') {
            alert('Download locale disponibile solo nell’app desktop Electron.');
            return false;
        }

        if (activeDownloads.has(item.id)) {
            return false;
        }

        const actionsGroup = btnEl?.closest('.product-actions-group');
        const controller = {
            cancelled: false,
            currentReq: null,
            currentStream: null,
            abort: () => { controller.cancelled = true; }
        };
        activeDownloads.set(item.id, controller);

        try {
            const fs = window.require('fs');
            const path = window.require('path');
            const dir = path.join(process.cwd(), 'wallpapers');
            if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

            const ext = item.ext || (item.type === 'video' ? 'mp4' : 'jpg');
            const destPath = path.join(dir, `${item.id}.${ext}`);

            if (btnEl) {
                btnEl.disabled = true;
                btnEl.textContent = '⏳ Download...';
            }

            let progressBox = null;
            let statsEl = null;
            let etaEl = null;
            let barEl = null;

            if (actionsGroup) {
                progressBox = ensureProgressUI(actionsGroup, item.id);
                statsEl = progressBox.querySelector('.wp-dl-stats');
                etaEl = progressBox.querySelector('.wp-dl-eta');
                barEl = progressBox.querySelector('.wp-dl-bar');

                ensureCancelButton(actionsGroup, item.id, (e) => {
                    e.preventDefault();
                    const cancelBtn = actionsGroup.querySelector(`.btn-wp-cancel[data-wp-id="${item.id}"]`);
                    if (cancelBtn) {
                        cancelBtn.disabled = true;
                        cancelBtn.textContent = '⏳ Annullamento...';
                    }
                    window.annullaDownloadWallpaper(item.id);
                });
            }

            await downloadFileWithProgress(item.downloadUrl, destPath, controller, (p) => {
                if (!progressBox) return;
                if (p.totalBytes) {
                    statsEl.textContent = `${formatBytes(p.receivedBytes)} / ${formatBytes(p.totalBytes)} (${p.percent.toFixed(0)}%)`;
                    barEl.style.width = `${p.percent.toFixed(1)}%`;
                } else {
                    statsEl.textContent = `${formatBytes(p.receivedBytes)} scaricati`;
                    barEl.style.width = '100%';
                }

                const speedText = p.speedBytesPerSec > 0 ? `${formatBytes(p.speedBytesPerSec)}/s` : '--';
                const etaText = p.etaSeconds !== null ? `~${formatDuration(p.etaSeconds)}` : 'calcolo...';
                etaEl.textContent = `${speedText} · ${etaText}`;
            });

            const fileUrl = `file:///${destPath.replace(/\\/g, '/')}`;
            const installed = getInstalledMap();
            installed[item.id] = fileUrl;
            saveInstalledMap(installed);

            activeDownloads.delete(item.id);
            removeProgressUI(actionsGroup, item.id);
            removeCancelButton(actionsGroup, item.id);

            if (btnEl) {
                btnEl.disabled = false;
                btnEl.textContent = '🖼️ Applica Sfondo';
            }
            return fileUrl;
        } catch (err) {
            activeDownloads.delete(item.id);
            removeProgressUI(actionsGroup, item.id);
            removeCancelButton(actionsGroup, item.id);

            if (err && err.code === 'DOWNLOAD_CANCELLED') {
                if (btnEl) {
                    btnEl.disabled = false;
                    updateButtonState(btnEl, item);
                }
                return false;
            }

            console.error(err);
            alert('❌ Impossibile scaricare il file da Google Drive. Controlla la connessione e i permessi del link.');
            if (btnEl) {
                btnEl.disabled = false;
                btnEl.textContent = '📥 Installa';
            }
            return false;
        }
    };

    window.applicaWallpaper = function (item) {
        const installed = getInstalledMap();
        const localPath = installed[item.id];
        if (!localPath) return false;
        localStorage.setItem(ACTIVE_KEY, JSON.stringify({
            id: item.id,
            type: item.type,
            localPath
        }));
        if (typeof window.refreshAppearance === 'function') window.refreshAppearance();
        return true;
    };

    const SECTION_META = {
        wallpaper_animati: { label: 'Wallpaper animati', color: '#06b6d4' },
        wallpaper_statici: { label: 'Wallpaper statici', color: '#14b8a6' }
    };

    function ensureSectionHeader(grid, category) {
        if (grid.querySelector(`.shop-section-header[data-section-category="${category}"]`)) return;
        const meta = SECTION_META[category] || { label: category, color: '#06b6d4' };
        const header = document.createElement('div');
        header.className = 'shop-section-header';
        header.setAttribute('data-section-category', category);
        header.innerHTML = `<span class="cat-dot" style="background: ${meta.color};"></span><span>${meta.label}</span>`;
        const emptyMsg = document.getElementById('shop-empty-category');
        grid.insertBefore(header, emptyMsg || null);
    }

    function updateButtonState(btn, item) {
        const installed = getInstalledMap();
        let activeId = null;
        try { activeId = JSON.parse(localStorage.getItem(ACTIVE_KEY) || '{}').id; } catch {}

        const actionsGroup = btn.closest('.product-actions-group');
        if (!activeDownloads.has(item.id)) {
            removeProgressUI(actionsGroup, item.id);
            removeCancelButton(actionsGroup, item.id);
        }

        if (!isPurchased(item)) {
            btn.textContent = item.price === 0 ? '⚡ Riscatta Gratis' : `⚡ Acquista Ora (${item.price} 🪙)`;
            btn.className = 'btn-shop-action buy-now';
            btn.style.background = '';
            btn.disabled = false;
            btn.onclick = () => acquistaWallpaperConPopup(item, btn);
        } else if (!installed[item.id]) {
            btn.textContent = '📥 Installa';
            btn.className = 'btn-shop-action buy-now';
            btn.style.background = 'linear-gradient(135deg, #06b6d4, #0284c7)';
            btn.disabled = false;
            btn.onclick = async () => {
                const ok = await window.installaWallpaper(item, btn);
                if (ok) updateButtonState(btn, item);
            };
        } else if (activeId === item.id) {
            btn.textContent = '✨ In uso';
            btn.className = 'btn-shop-action purchased';
            btn.style.background = '';
            btn.disabled = true;
            btn.onclick = null;
        } else {
            btn.textContent = '🖼️ Applica Sfondo';
            btn.className = 'btn-shop-action buy-now';
            btn.style.background = 'linear-gradient(135deg, #8b5cf6, #6d28d9)';
            btn.disabled = false;
            btn.onclick = () => {
                window.applicaWallpaper(item);
                document.querySelectorAll('.btn-shop-action').forEach(b => {
                    const match = WALLPAPERS.find(w => `btn-buy-${w.id}` === b.id);
                    if (match) updateButtonState(b, match);
                });
            };
        }
    }

    function renderExtraProducts() {
        const grid = document.getElementById('shop-products-grid');
        if (!grid) return;
        const emptyMsg = document.getElementById('shop-empty-category');

        WALLPAPERS.forEach((item) => {
            const btnId = `btn-buy-${item.id}`;
            if (document.getElementById(btnId)) return;

            ensureSectionHeader(grid, item.category);

            const card = document.createElement('div');
            card.className = 'product-card';
            card.setAttribute('data-name', item.name.toLowerCase());
            card.setAttribute('data-category', item.category);
            card.setAttribute('data-price', String(item.price));

            const badge = document.createElement('div');
            badge.className = 'product-badge';
            badge.textContent = item.badge || 'NEW';

            const imgBox = document.createElement('div');
            imgBox.className = 'product-image-box';
            const img = document.createElement('img');
            img.src = item.poster || item.src;
            img.alt = item.name;
            img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
            imgBox.appendChild(img);

            const infoBox = document.createElement('div');
            infoBox.className = 'product-info-box';
            const priceLabel = item.price === 0 ? 'GRATIS' : `${item.price} 🪙`;

            infoBox.innerHTML = `
                <div class="product-title-row">
                    <h3 class="product-title"></h3>
                    <span class="product-price">${priceLabel}</span>
                </div>
                <p class="product-desc"></p>
                <div class="product-actions-group">
                    <button class="btn-shop-action buy-now" id="${btnId}"></button>
                </div>
            `;
            infoBox.querySelector('.product-title').textContent = item.name;
            infoBox.querySelector('.product-desc').textContent = item.desc || '';

            const btn = infoBox.querySelector(`#${btnId}`);
            updateButtonState(btn, item);

            card.append(badge, imgBox, infoBox);
            grid.insertBefore(card, emptyMsg || null);
        });

        if (typeof window.filterShopProducts === 'function') {
            window.filterShopProducts();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', renderExtraProducts);
    } else {
        renderExtraProducts();
    }
})();