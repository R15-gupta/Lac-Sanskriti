document.addEventListener('DOMContentLoaded', () => {
        // Smooth scroll for navbar links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href').slice(1);
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    e.preventDefault();
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Highlight active nav link on scroll
        const sections = ['home-section', 'products-section', 'about-section','gallery-section'];
        window.addEventListener('scroll', () => {
            let current = '';
            const scrollY = window.scrollY + 70; // Offset for navbar
            sections.forEach(id => {
                const section = document.getElementById(id);
                if (section && section.offsetTop <= scrollY) {
                    current = id;
                }
            });
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        });
    // Array of image data based on provided directory
    const galleryData = [
        {
            src: 'images/tree.png',
            title: 'The Origin: Lac Tree',
            shortDesc: 'Source of the resin.',
            fullDesc: 'Lac is a resinous secretion produced by tiny scale insects as they feed on the sap of certain host trees, like this magnificent one. The transformation from raw sap to hardened resin is nature\'s magic.'
        },
        {
            src: 'images/daana.jpg',
            title: 'Lac Granules (Daana)',
            shortDesc: 'Raw crushed and washed lac.',
            fullDesc: 'Once scraped from the tree branches, the sticklac is crushed and washed to yield seedlac (Daana). This raw form holds the vibrant red dye and pure resin that will be processed into beautiful artifacts.'
        },
        
        {
            src: 'images/man.webp',
            title: 'Master Craftsman',
            shortDesc: 'Passing down the tradition.',
            fullDesc: 'Generations of knowledge reside in the hands of the master craftsman. Here, an artisan meticulously shapes and colors the lac dough, preparing it to be molded into intricate jewelry.'
        },
        {
            src: 'images/bang.webp',
            title: 'Exquisite Details',
            shortDesc: 'Ornamentation and flair.',
            fullDesc: 'Every bead and gemstone is pressed into the lac while it is still warm and yielding. This allows for incredibly intricate designs that are securely held without the need for additional glues.'
        },
        {
            src: 'images/ba.jpg',
            title: 'Colorful Arrays',
            shortDesc: 'Dyes and pigments.',
            fullDesc: 'Different natural and synthetic pigments are blended into the hot lac to create a breathtaking spectrum of colors. No two batches are exactly alike, making each piece unique.'
        },
        {
            src: 'images/plate.webp',
            title: 'Decorative Pooja Thali',
            shortDesc: 'Functional art.',
            fullDesc: 'Beyond jewelry, lac is used to decorate ceremonial plates (Thalis). The rich textures and auspicious colors make these items highly prized during festivals and religious offerings.'
        },
        {
            src: 'images/sindoor.jpg',
            title: 'Sindoor Dani',
            shortDesc: 'Sacred containers.',
            fullDesc: 'Beautifully crafted small containers made from or adorned with lac are traditionally used to hold Sindoor (vermilion powder), carrying immense cultural and matrimonial significance.'
        },
        {
            src: 'images/ele.webp',
            title: 'Lac Elephant Figurine',
            shortDesc: 'Sculptural mastery.',
            fullDesc: 'The versatility of lac allows artisans to sculpt beautiful animal figurines, bringing mythological and cultural icons to life with spectacular hues and embedded embellishments.'
        }
    ];

    const galleryContainer = document.getElementById('image-gallery');
    const modal = document.getElementById('info-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const closeBtn = document.querySelector('.close-btn');

    // Populate Gallery
    galleryData.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'gallery-item';
        itemElement.innerHTML = `
            <div class="gallery-img-wrapper">
                <img src="${item.src}" alt="${item.title}" loading="lazy">
            </div>
            <div class="gallery-overlay">
                <h3>${item.title}</h3>
                <p>Click to discover more</p>
            </div>
        `;
        
        // Add click event to open modal with staggered animation
        itemElement.addEventListener('click', () => {
            openModal(item);
        });

        // Initialize display with a small delay for staggered entrance effect
        itemElement.style.animation = `fadeInUp 0.8s ease-out ${index * 0.1}s backwards`;
        galleryContainer.appendChild(itemElement);
    });

    // Smooth Scroll for Explore Button
    document.getElementById('explore-btn').addEventListener('click', () => {
        document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' });
    });

    // Modal Operations
    function openModal(itemData) {
        modalImg.src = itemData.src;
        modalTitle.textContent = itemData.title;
        modalDesc.textContent = itemData.fullDesc;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore background scrolling
        // Allow time for exit animation before resetting src if needed
        setTimeout(() => {
            if (!modal.classList.contains('active')) {
                 modalImg.src = '';
            }
        }, 400); 
    }

    closeBtn.addEventListener('click', closeModal);

    // Close on clicking outside modal content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
});
