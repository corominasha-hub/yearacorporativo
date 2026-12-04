// Yeara Vidal - Modern Corporate Law Firm JavaScript Logic

// =====================================================================
//  CONFIGURACIÓN DEL SITIO — editar solo estos valores
// =====================================================================
const SITE_CONFIG = {
    // ID del formulario de Formspree (formspree.io → New Form → copiar el ID, ej. 'xoqpznpk').
    // Mientras esté vacío, el formulario abre el correo del visitante con el mensaje
    // ya redactado y dirigido a CONTACT_EMAIL, así ninguna consulta se pierde.
    FORMSPREE_ID: 'xbgyrwab',
    CONTACT_EMAIL: 'ingrid@yearacorporativo.com',

    // Número de WhatsApp Business en formato internacional, solo dígitos (ej. '18095406229').
    // Mientras esté vacío, el botón flotante de WhatsApp no se muestra.
    WHATSAPP_NUMBER: '18095434277',

    // Google Tag Manager (formato 'GTM-XXXXXXX'). Las etiquetas (GA4, etc.) se configuran en tagmanager.google.com.
    GTM_ID: '',   // contenedor creado: 'GTM-WPHCV4B3' (no activar a la vez que GA4_ID para no duplicar datos)
    // Opcional: ID de Google Analytics 4 directo (formato 'G-XXXXXXXXXX'), solo si no se usa GTM.
    GA4_ID: 'G-VBSXBY8B63'
};

// Medición: GTM o GA4, cargados después de la página para no afectar la velocidad
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
if (SITE_CONFIG.GTM_ID || SITE_CONFIG.GA4_ID) {
    window.gtag = gtag;
    if (SITE_CONFIG.GTM_ID) window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    if (SITE_CONFIG.GA4_ID) { gtag('js', new Date()); gtag('config', SITE_CONFIG.GA4_ID); }
    window.addEventListener('load', () => {
        const s = document.createElement('script');
        s.async = true;
        s.src = SITE_CONFIG.GTM_ID
            ? 'https://www.googletagmanager.com/gtm.js?id=' + SITE_CONFIG.GTM_ID
            : 'https://www.googletagmanager.com/gtag/js?id=' + SITE_CONFIG.GA4_ID;
        document.head.appendChild(s);
    });
}
// Eventos de contacto. En GTM se usan como "Evento personalizado" con estos nombres:
// contact_whatsapp, contact_phone, contact_email y generate_lead (formulario enviado).
function trackEvent(name, params) {
    if (!(SITE_CONFIG.GTM_ID || SITE_CONFIG.GA4_ID)) return;
    if (SITE_CONFIG.GA4_ID && !SITE_CONFIG.GTM_ID) gtag('event', name, params);
    else window.dataLayer.push(Object.assign({ event: name }, params));
}
window.trackEvent = trackEvent;
document.addEventListener('click', (ev) => {
    const a = ev.target.closest && ev.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    const where = (a.closest('[class]') || a).className.toString().split(' ')[0] || 'link';
    const p = { link_location: where, page_path: location.pathname };
    if (/wa\.me|whatsapp/i.test(href)) trackEvent('contact_whatsapp', p);
    else if (href.startsWith('tel:')) trackEvent('contact_phone', p);
    else if (href.startsWith('mailto:')) trackEvent('contact_email', p);
}, { capture: true });

document.addEventListener('DOMContentLoaded', () => {
    // Mapa: se carga solo cuando la persona lo pide (portada más rápida)
    document.querySelectorAll('.map-facade').forEach((box) => {
        const btn = box.querySelector('.map-btn');
        if (!btn) return;
        btn.addEventListener('click', () => {
            const f = document.createElement('iframe');
            f.src = box.dataset.src; f.title = box.dataset.title;
            f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; f.allowFullscreen = true;
            box.innerHTML = ''; box.appendChild(f);
        });
    });

    
    // 1. Dynamic Copyright Year (Recommendation #15)
    const currentYearEl = document.getElementById('current-year');
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }

    // 2. Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            mobileMenuToggle.classList.toggle('active');
            mobileMenuToggle.setAttribute('aria-expanded', navMenu.classList.contains('open') ? 'true' : 'false');
            
            // Hamburger to Close icon animation
            const spans = mobileMenuToggle.querySelectorAll('span');
            if (mobileMenuToggle.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking a link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                mobileMenuToggle.classList.remove('active');
                mobileMenuToggle.querySelectorAll('span').forEach(span => span.style.transform = 'none');
                mobileMenuToggle.querySelectorAll('span')[1].style.opacity = '1';
            });
        });
    }

    // 3. Hero Image Slider (Recommendation #2)
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    // Modern dynamic slide transition helper
    function nextSlide() {
        let next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function startSlideShow() {
        stopSlideShow();
        slideInterval = setInterval(nextSlide, 6000); // 6 seconds per slide
    }

    function stopSlideShow() {
        if (slideInterval) {
            clearInterval(slideInterval);
        }
    }

    if (slides.length > 0 && dots.length > 0) {
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                startSlideShow(); // reset timer on user click
            });
        });
        startSlideShow();

        const heroEl = document.querySelector('.hero-slider');
        if (heroEl) {
            // Pausar al pasar el cursor
            heroEl.addEventListener('mouseenter', stopSlideShow);
            heroEl.addEventListener('mouseleave', startSlideShow);

            // Deslizar con el dedo en móvil
            let touchX = null;
            heroEl.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
            heroEl.addEventListener('touchend', (e) => {
                if (touchX === null) return;
                const dx = e.changedTouches[0].clientX - touchX;
                if (Math.abs(dx) > 50) {
                    showSlide((currentSlide + (dx < 0 ? 1 : slides.length - 1)) % slides.length);
                    startSlideShow();
                }
                touchX = null;
            }, { passive: true });
        }

        // No avanzar mientras la pestaña está oculta
        document.addEventListener('visibilitychange', () => {
            document.hidden ? stopSlideShow() : startSlideShow();
        });
    }


    // 5. Formulario de contacto
    //    - Con FORMSPREE_ID: envío directo (AJAX) a Formspree.
    //    - Sin FORMSPREE_ID: abre el cliente de correo con el mensaje prellenado.
    const contactForm = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-msg-success');
    const errorMsg = document.getElementById('form-msg-error');
    const submitBtn = document.getElementById('btn-submit-form');

    const t = (key) => (translations[activeLang] && translations[activeLang][key]) || translations.es[key] || '';

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            successMsg.style.display = 'none';
            errorMsg.style.display = 'none';

            // Validación
            const fields = ['name', 'email', 'subject', 'message'].map(id => document.getElementById(id));
            let valid = true;
            fields.forEach(f => {
                const ok = f.value.trim() !== '' && (f.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
                f.classList.toggle('is-invalid', !ok);
                f.setAttribute('aria-invalid', ok ? 'false' : 'true');
                if (!ok) valid = false;
            });
            const consent = document.getElementById('consent');
            if (consent && !consent.checked) valid = false;
            if (!valid) {
                errorMsg.textContent = t('msg_invalid');
                errorMsg.style.display = 'block';
                return;
            }

            // Anti-spam: si el campo trampa tiene contenido, es un bot
            const honeypot = contactForm.querySelector('input[name="_gotcha"]');
            if (honeypot && honeypot.value) return;

            const data = {
                name: document.getElementById('name').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: (document.getElementById('phone') || {}).value || '',
                area: (document.getElementById('area') || {}).value || '',
                subject: document.getElementById('subject').value.trim(),
                message: document.getElementById('message').value.trim(),
                language: activeLang
            };

            // Campos adicionales (p. ej. formulario empresarial de YV Recupera)
            const extras = [...contactForm.querySelectorAll('[data-extra-label]')]
                .filter(el => (el.type !== 'radio' || el.checked) && String(el.value || '').trim() !== '')
                .map(el => [el.getAttribute('data-extra-label'), String(el.value).trim(), el.name]);
            // Se envían con el atributo name (empresa, cargo, sector…), que son los campos declarados en Formspree
            extras.forEach(([, v, n]) => { if (n) data[n] = v; });
            const prefix = contactForm.getAttribute('data-subject-prefix') || 'Consulta Web';

            // Respaldo sin Formspree: abrir correo prellenado
            if (!SITE_CONFIG.FORMSPREE_ID) {
                const extraLines = extras.map(([k, v]) => `${k}: ${v}`).join('\n');
                const body = `Nombre: ${data.name}\nCorreo: ${data.email}\nTeléfono: ${data.phone}\nÁrea: ${data.area}\n${extraLines ? extraLines + '\n' : ''}\n${data.message}`;
                window.location.href = `mailto:${SITE_CONFIG.CONTACT_EMAIL}?subject=${encodeURIComponent(prefix + ': ' + data.subject)}&body=${encodeURIComponent(body)}`;
                successMsg.textContent = t('msg_mailto');
                successMsg.style.display = 'block';
                return;
            }

            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = t('btn_sending');

            fetch(`https://formspree.io/f/${SITE_CONFIG.FORMSPREE_ID}`, {
                method: 'POST',
                body: JSON.stringify({ ...data, _subject: `${prefix} [${data.area}]: ${data.subject}`, _replyto: data.email }),
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }
            })
            .then(response => {
                if (response.ok) {
                    successMsg.textContent = t('msg_success');
                    successMsg.style.display = 'block';
                    contactForm.reset();
                    successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    trackEvent('generate_lead', { form_name: prefix, lead_area: data.area, page_path: location.pathname });
                } else {
                    throw new Error('HTTP ' + response.status);
                }
            })
            .catch(error => {
                errorMsg.textContent = t('msg_error');
                errorMsg.style.display = 'block';
                console.error('Error al enviar el formulario:', error);
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
            });
        });

        contactForm.querySelectorAll('.form-control').forEach(f => {
            f.addEventListener('input', () => f.classList.remove('is-invalid'));
        });
    }

    // 6. Language Switcher (ES / EN) (Recommendation #4, #13)
    const langEsBtn = document.getElementById('lang-es');
    const langEnBtn = document.getElementById('lang-en');
    
    const translations = {
        es: {
            phone_label: "+1 (809) 540-6229",
            logo_subtitle: "Corporativo",
            nav_home: "Inicio",
            nav_about: "Nosotros",
            nav_practice: "Áreas de Práctica",
            nav_team: "Equipo",
            nav_contact: "Contacto",
            slide1_title: "Compromiso y Excelencia Legal",
            slide1_desc: "Ofrecemos soluciones integrales y asesoría especializada para el éxito comercial de su empresa en la República Dominicana.",
            cta_consultation: "Agendar Consulta",
            slide2_title: "Líderes en Inversión Extranjera",
            slide2_desc: "Guía estratégica y asesoramiento especializado para empresas internacionales que buscan establecerse y crecer localmente.",
            slide2_cta: "Conocer Más",
            slide3_title: "Propiedad Intelectual",
            slide3_desc: "Protección y gestión eficaz de sus marcas, patentes y derechos de autor a nivel corporativo nacional e internacional.",
            slide3_cta: "Áreas de Práctica",
            about_title: "Sobre Nuestra Firma",
            about_p1: "En Yeara Vidal, nos especializamos en brindar asesoramiento legal de primer nivel para empresas locales e internacionales. Contamos con una sólida trayectoria en estructuraciones comerciales, inversiones extranjeras y protección regulatoria.",
            about_p2: "Entendemos que el mundo de los negocios exige respuestas rápidas, efectivas y con un profundo conocimiento de la legislación local. Nuestro compromiso es acompañarle en cada etapa del desarrollo corporativo de su negocio.",
            feat1_title: "Seguridad Jurídica",
            feat1_desc: "Prevención y gestión de riesgos legales.",
            feat2_title: "Atención Ágil",
            feat2_desc: "Respuestas rápidas y personalizadas.",
            exp_badge: "Años de Trayectoria",
            practice_title: "Áreas de Práctica",
            practice_subtitle: "Ofrecemos un portafolio completo de servicios legales comerciales adaptados a las exigencias de los mercados globales.",
            area1_title: "Banca y Finanzas",
            area1_desc: "Asesoría integral en estructuración de créditos, financiamientos de proyectos corporativos, regulaciones bancarias nacionales e internacionales.",
            more_info: "Más Información",
            area2_title: "Corporativo y Societario",
            area2_desc: "Constitución de sociedades comerciales, fusiones y adquisiciones, acuerdos de accionistas, y secretaría corporativa permanente.",
            area3_title: "Derecho Tributario",
            area3_desc: "Planificación fiscal estratégica, defensa del contribuyente ante la administración tributaria e impuestos nacionales.",
            area4_title: "Inmobiliaria y Turismo",
            area4_desc: "Asesoramiento integral en compraventas, estructuración de fideicomisos inmobiliarios, y licencias para proyectos turísticos.",
            area5_title: "Litigios y Conflictos",
            area5_desc: "Representación en tribunales civiles y comerciales, resolución de disputas de socios, y arbitraje comercial alternativo.",
            area6_title: "Planificación de Negocios",
            area6_desc: "Asesoramiento previo al ingreso al mercado dominicano, estructuración corporativa idónea y gestión de riesgos.",
            area7_title: "Propiedad Intelectual",
            area7_desc: "Registro de marcas, nombres comerciales y patentes. Defensa ante infracciones y gestión de derechos de autor.",
            area8_title: "Regulaciones y Licencias",
            area8_desc: "Obtención de registros sanitarios, licencias medioambientales, y cumplimiento corporativo regulatorio.",
            cta_title: "Expertos en Asesoramiento Legal y Comercial",
            cta_desc: "Especialistas en guiar e impulsar inversiones extranjeras seguras en la República Dominicana.",
            cta_btn_text: "Iniciar Consulta Legal",
            team_title: "Nuestro Equipo",
            team_subtitle: "Abogados y profesionales con alta formación y experiencia dedicados a proteger sus intereses.",
            team1_role: "Presidente - Gerente General",
            team2_role: "Socio - Director de Litigios",
            team3_role: "Socia",
            team4_role: "Abogada Senior",
            team5_role: "Abogado Asociado",
            team6_role: "Asistente Legal",
            contact_title: "Contáctenos",
            contact_subtitle: "Póngase en contacto con nosotros para recibir una evaluación personalizada de sus necesidades legales.",
            send_message_title: "Enviar un Mensaje",
            label_name: "Nombre Completo",
            label_email: "Correo Electrónico",
            label_subject: "Asunto",
            label_message: "Mensaje",
            btn_send: "Enviar Mensaje",
            info_tel: "Contacto Telefónico",
            info_dir: "Dirección de la Firma",
            view_maps: "Ver en Google Maps",
            info_member: "Membresías Profesionales",
            footer_desc: "Firma boutique especializada en consultoría comercial, regulaciones y servicios legales de excelencia para inversionistas y corporaciones.",
            footer_quick_links: "Enlaces Rápidos",
            footer_contact_title: "Contacto Directo",
            copyright_rights: "Todos los derechos reservados.",
            skip_link: "Saltar al contenido",
            hero_call: "Llamar ahora",
            eyebrow_about: "La Firma",
            eyebrow_areas: "Servicios",
            eyebrow_team: "Profesionales",
            eyebrow_contact: "Hablemos",
            eyebrow_process: "Cómo Trabajamos",
            step1_title: "Consulta inicial",
            step1_desc: "Escuchamos su proyecto, identificamos sus necesidades y el marco legal aplicable.",
            step2_title: "Estrategia y estructura",
            step2_desc: "Diseñamos la estructura societaria, contractual y fiscal más conveniente.",
            step3_title: "Registros y licencias",
            step3_desc: "Gestionamos constituciones, registros y permisos ante las instituciones competentes.",
            step4_title: "Acompañamiento continuo",
            step4_desc: "Le asistimos en el cumplimiento y crecimiento de su negocio a largo plazo.",
            team_view: "Ver perfil",
            since_label: "Desde",
            hours_label: "Horario:",
            hours_value: "Lunes a viernes, 8:30 a. m. – 5:30 p. m.",
            mab_call: "Llamar",
            mab_write: "Escribir",
            stat_areas: "Áreas de Práctica",
            stat_lang: "Atención Bilingüe",
            stat_inta: "Miembro Internacional",
            label_phone: "Teléfono / WhatsApp",
            label_area: "Área de Interés",
            opt_general: "Consulta general",
            opt_fdi: "Inversión extranjera",
            consent_text: "He leído y acepto la",
            form_disclaimer: "El envío de este formulario no crea una relación abogado-cliente. No incluya información confidencial en su primer mensaje.",
            msg_invalid: "Por favor complete los campos obligatorios, use un correo válido y acepte la Política de Privacidad.",
            msg_mailto: "Se abrió su programa de correo con el mensaje listo. Solo debe presionar Enviar.",
            btn_sending: "Enviando...",
            wa_message: "Hola, me gustaría solicitar información sobre sus servicios legales.",
            privacy_policy: "Política de Privacidad",
            terms: "Aviso Legal",
            msg_success: "¡Su mensaje se ha enviado exitosamente! Nos comunicaremos con usted a la brevedad.",
            msg_error: "Ocurrió un error al enviar el mensaje. Por favor, intente de nuevo.",
            tab_education: "Educación",
            tab_experience: "Experiencia / Ocupación"
        },
        en: {
            phone_label: "+1 (809) 540-6229",
            logo_subtitle: "Corporate Law",
            nav_home: "Home",
            nav_about: "About Us",
            nav_practice: "Practice Areas",
            nav_team: "Team",
            nav_contact: "Contact",
            slide1_title: "Commitment and Legal Excellence",
            slide1_desc: "We offer comprehensive solutions and specialized consulting for the business success of your company in the Dominican Republic.",
            cta_consultation: "Schedule Consultation",
            slide2_title: "Foreign Investment Leaders",
            slide2_desc: "Strategic guidance and specialized advice for international companies seeking to establish and grow locally.",
            slide2_cta: "Learn More",
            slide3_title: "Intellectual Property",
            slide3_desc: "Effective protection and management of your trademarks, patents, and copyrights at a national and international corporate level.",
            slide3_cta: "Practice Areas",
            about_title: "About Our Firm",
            about_p1: "At Yeara Vidal, we specialize in providing top-tier legal advice for local and international companies. We have a solid track record in corporate structures, foreign investment, and regulatory protection.",
            about_p2: "We understand that the business world demands fast, effective answers with deep knowledge of local legislation. Our commitment is to accompany you in each phase of your corporate business development.",
            feat1_title: "Legal Security",
            feat1_desc: "Legal risk prevention and management.",
            feat2_title: "Agile Service",
            feat2_desc: "Fast and personalized answers.",
            exp_badge: "Years of Experience",
            practice_title: "Practice Areas",
            practice_subtitle: "We offer a complete portfolio of commercial legal services tailored to global market demands.",
            area1_title: "Banking and Finance",
            area1_desc: "Comprehensive advice in credit structures, corporate project financing, and national/international banking regulations.",
            more_info: "More Info",
            area2_title: "Corporate & Business Law",
            area2_desc: "Incorporation of commercial companies, mergers & acquisitions, shareholder agreements, and permanent corporate secretary services.",
            area3_title: "Tax Law",
            area3_desc: "Strategic tax planning, taxpayer defense before the tax administration, and national corporate taxation.",
            area4_title: "Real Estate & Tourism",
            area4_desc: "Comprehensive advice in real estate sales, real estate trusts structure, and licenses/permits for tourism projects.",
            area5_title: "Litigation & Dispute Resolution",
            area5_desc: "Representation in civil and commercial courts, resolution of shareholder disputes, and alternative commercial arbitration.",
            area6_title: "Business Planning",
            area6_desc: "Guidance prior to entering the Dominican market, identifying the ideal corporate structure and managing risks.",
            area7_title: "Intellectual Property",
            area7_desc: "Registration of trademarks, trade names, and patents. Defense against infringements and copyright management.",
            area8_title: "Regulations and Licenses",
            area8_desc: "Obtaining sanitary registrations, environmental licenses, and regulatory corporate compliance.",
            cta_title: "Experts in Legal and Commercial Advice",
            cta_desc: "Specialists in guiding and driving secure foreign investments in the Dominican Republic.",
            cta_btn_text: "Start Legal Consultation",
            team_title: "Our Team",
            team_subtitle: "Attorneys and professionals with extensive background and experience dedicated to protecting your interests.",
            team1_role: "President - General Manager",
            team2_role: "Partner - Litigation Director",
            team3_role: "Partner",
            team4_role: "Senior Attorney",
            team5_role: "Associate Attorney",
            team6_role: "Legal Assistant",
            contact_title: "Contact Us",
            contact_subtitle: "Get in touch with us to receive a personalized evaluation of your legal needs.",
            send_message_title: "Send a Message",
            label_name: "Full Name",
            label_email: "Email Address",
            label_subject: "Subject",
            label_message: "Message",
            btn_send: "Send Message",
            info_tel: "Telephone Contact",
            info_dir: "Firm Address",
            view_maps: "View on Google Maps",
            info_member: "Professional Memberships",
            footer_desc: "Boutique firm specialized in corporate consulting, regulations, and legal services of excellence for investors and corporations.",
            footer_quick_links: "Quick Links",
            footer_contact_title: "Direct Contact",
            copyright_rights: "All rights reserved.",
            skip_link: "Skip to content",
            hero_call: "Call now",
            eyebrow_about: "The Firm",
            eyebrow_areas: "Services",
            eyebrow_team: "Professionals",
            eyebrow_contact: "Let's Talk",
            eyebrow_process: "How We Work",
            step1_title: "Initial consultation",
            step1_desc: "We listen to your project and identify your needs and the applicable legal framework.",
            step2_title: "Strategy and structure",
            step2_desc: "We design the most suitable corporate, contractual and tax structure.",
            step3_title: "Registrations and licenses",
            step3_desc: "We handle incorporations, registrations and permits before the competent authorities.",
            step4_title: "Ongoing support",
            step4_desc: "We support your business's compliance and growth over the long term.",
            team_view: "View profile",
            since_label: "Since",
            hours_label: "Office hours:",
            hours_value: "Monday to Friday, 8:30 a.m. – 5:30 p.m. (AST)",
            mab_call: "Call",
            mab_write: "Write",
            stat_areas: "Practice Areas",
            stat_lang: "Bilingual Service",
            stat_inta: "International Member",
            label_phone: "Phone / WhatsApp",
            label_area: "Area of Interest",
            opt_general: "General inquiry",
            opt_fdi: "Foreign investment",
            consent_text: "I have read and accept the",
            form_disclaimer: "Submitting this form does not create an attorney-client relationship. Please do not include confidential information in your first message.",
            msg_invalid: "Please complete the required fields, use a valid email and accept the Privacy Policy.",
            msg_mailto: "Your email program has opened with the message ready. Just press Send.",
            btn_sending: "Sending...",
            wa_message: "Hello, I would like to request information about your legal services.",
            privacy_policy: "Privacy Policy",
            terms: "Legal Notice",
            msg_success: "Your message has been sent successfully! We will contact you shortly.",
            msg_error: "An error occurred while sending your message. Please try again.",
            tab_education: "Education",
            tab_experience: "Experience / Path"
        }
    };

    let currentOpenMember = null;
    let currentOpenArea = null;
    // Traducciones adicionales de otras páginas (p. ej. recupera-i18n.js)
    if (window.EXTRA_TRANSLATIONS) {
        Object.keys(window.EXTRA_TRANSLATIONS).forEach(lang => {
            translations[lang] = Object.assign(translations[lang] || {}, window.EXTRA_TRANSLATIONS[lang]);
        });
    }

    let activeLang = 'es';

    function applyTranslations(lang) {
        activeLang = lang;
        document.querySelectorAll('[data-translate]').forEach(el => {
            const key = el.getAttribute('data-translate');
            if (translations[lang] && translations[lang][key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = translations[lang][key];
                } else {
                    el.textContent = translations[lang][key];
                }
            }
        });

        // Sync open team biography modal translations
        if (currentOpenMember) {
            populateTeamModal(currentOpenMember);
        }

        // Sync open practice area modal translations
        if (currentOpenArea) {
            populateAreaModal(currentOpenArea);
        }
    }

    // Cada idioma tiene su propia URL (/ y /en/). El botón de idioma lleva a la
    // versión equivalente de la página; el contenido ya viene en HTML en ese idioma.
    const rootEl = document.documentElement;
    const pageLang = rootEl.getAttribute('data-page-lang') || 'es';
    const altUrl = { es: rootEl.getAttribute('data-alt-es'), en: rootEl.getAttribute('data-alt-en') };
    activeLang = pageLang;
    if (pageLang !== 'es') applyTranslations(pageLang);

    function goToLang(lang) {
        try { localStorage.setItem('yv_lang', lang); } catch (e) {}
        if (lang === pageLang) return;
        if (altUrl[lang]) {
            window.location.href = altUrl[lang] + window.location.hash;
        } else {
            applyTranslations(lang);
            rootEl.lang = lang;
            if (langEsBtn && langEnBtn) {
                langEsBtn.classList.toggle('active', lang === 'es');
                langEnBtn.classList.toggle('active', lang === 'en');
            }
        }
    }
    if (langEsBtn && langEnBtn) {
        langEsBtn.addEventListener('click', () => goToLang('es'));
        langEnBtn.addEventListener('click', () => goToLang('en'));
    }

    // 6b. Compatibilidad con el sitio anterior (WordPress)
    //     - ?lang=en  → versión en inglés de la página
    //     - ?page_id=2649|2250|834|3103  → Nosotros | Áreas | Equipo | Contacto
    //     No se cambia el idioma automáticamente: cada URL muestra siempre su idioma.
    (function initFromUrl() {
        const params = new URLSearchParams(window.location.search);
        const legacyPages = { '2649': 'nosotros', '2250': 'areas', '834': 'equipo', '3103': 'contacto' };
        const target = legacyPages[params.get('page_id')];
        if (params.get('lang') === 'en' && pageLang !== 'en' && altUrl.en) {
            window.location.replace(altUrl.en + (target ? '#' + target : window.location.hash));
            return;
        }
        if (params.has('page_id') || params.has('lang')) {
            const clean = window.location.pathname + (target ? '#' + target : window.location.hash);
            window.history.replaceState(null, '', clean);
        }
        if (target) {
            const el = document.getElementById(target);
            if (el) setTimeout(() => el.scrollIntoView(), 50);
        }
    })();

    // 7. Scroll Spy (highlight nav link on scroll)
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            if (link.dataset.staticActive) return;
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // 8. Team Member Biographies Modal Logic (Click, Tab and Translations)
    const teamBios = {
        ingrid: {
            name: "Ingrid Yeara Vidal",
            photo: "images/ingrid-Yeara.jpg",
            roleKey: "team1_role",
            email: "ingrid@yearacorporativo.com",
            linkedin: "https://www.linkedin.com/pub/ingrid-yeara/2b/3a0/634/en",
            es: {
                education: `
                    <div class="bio-section-title">Estudios Superiores</div>
                    <p>Graduada en Licenciatura en Derecho por la Universidad Nacional Pedro Henríquez Ureña (UNPHU) en 1983.</p>
                    <div class="bio-section-title">Especialidades y Diplomados</div>
                    <ul>
                        <li>Postgrado en Derecho Corporativo, Universidad Nacional Pedro Henríquez Ureña (UNPHU), 1987.</li>
                        <li>Diplomado en Derecho Inmobiliario, Universidad Nacional Pedro Henríquez Ureña (UNPHU), 2008.</li>
                        <li>Diplomado en Tributación Corporativa, Gaceta Judicial, 2008.</li>
                        <li>Diplomado en Legislación Inmobiliaria, Reglamentos y Jurisprudencia en la República Dominicana, UNPHU, 2008.</li>
                    </ul>
                `,
                experience: `
                    <div class="bio-section-title">Ocupación Actual</div>
                    <p>Presidente y Gerente General de Yeara Vidal & Asociados.</p>
                    <div class="bio-section-title">Trayectoria Profesional</div>
                    <p>Es socia fundadora de la firma de abogados YEARA VIDAL & ASOCIADOS, con más de 30 años de destacada trayectoria en el ejercicio legal. Se especializa en asesoría jurídica integral para inversiones extranjeras, estructuración corporativa, derecho migratorio, propiedad intelectual, régimen fiscal, y marcos regulatorios específicos para los sectores turístico, cinematográfico y de zonas francas.</p>
                `
            },
            en: {
                education: `
                    <div class="bio-section-title">Higher Education</div>
                    <p>Graduated with a Bachelor of Laws (LL.B.) from the Universidad Nacional Pedro Henríquez Ureña (UNPHU) in 1983.</p>
                    <div class="bio-section-title">Specialties and Diplomas</div>
                    <ul>
                        <li>Postgraduate degree in Corporate Law, Universidad Nacional Pedro Henríquez Ureña (UNPHU), 1987.</li>
                        <li>Diploma in Real Estate Law, Universidad Nacional Pedro Henríquez Ureña (UNPHU), 2008.</li>
                        <li>Diploma in Corporate Taxation, Gaceta Judicial, 2008.</li>
                        <li>Diploma in Real Estate Legislation, Regulations and Jurisprudence in the Dominican Republic, UNPHU, 2008.</li>
                    </ul>
                `,
                experience: `
                    <div class="bio-section-title">Current Occupation</div>
                    <p>President and General Manager of Yeara Vidal & Associates.</p>
                    <div class="bio-section-title">Professional Path</div>
                    <p>She is the founding partner of the law firm YEARA VIDAL & ASOCIADOS, with over 30 years of distinguished experience in legal practice. She specializes in providing comprehensive legal counsel for foreign investments, corporate structuring, immigration law, intellectual property, taxation, and specialized regulatory frameworks for the tourism, film, and free zone sectors.</p>
                `
            }
        },
        alfredo: {
            name: "Alfredo González",
            photo: "images/Alfredo-Gonzales.jpg",
            roleKey: "team2_role",
            email: "agonzalez@yearacorporativo.com",
            linkedin: "https://www.linkedin.com/pub/lic-alfredo-gonzalez-perez/60/40b/1aa",
            es: {
                education: `
                    <div class="bio-section-title">Estudios Superiores</div>
                    <p>Graduado en Licenciatura en Derecho por la Universidad Mundial Dominicana en 1989.</p>
                    <p>Cuenta con un Postgrado en Derecho Penal (Universidad Autónoma de Santo Domingo, UASD) y una Maestría en Derecho de la Administración del Estado (doble titulación por la Universidad de Salamanca y el Instituto Global de Altos Estudios en Ciencias Sociales, IGLOBAL).</p>
                    <div class="bio-section-title">Diplomados y Cursos</div>
                    <ul>
                        <li>Diplomado en Relaciones Internacionales y Diplomacia, Universidad Autónoma de Santo Domingo (UASD).</li>
                        <li>Diplomado en Administración de Justicia, Universidad Autónoma de Santo Domingo (UASD).</li>
                        <li>Curso especializado en Recursos Extraordinarios, Unidad Jurídica Dominicana (JURIDOMU).</li>
                        <li>Cursos en Derecho Penal y Teoría Técnica y Procedimiento de Hábeas Corpus, Asociación Dominicana de Abogados.</li>
                    </ul>
                `,
                experience: `
                    <div class="bio-section-title">Ocupación Actual</div>
                    <p>Socio y Director del Departamento de Litigios de la firma desde el año 2013.</p>
                    <div class="bio-section-title">Trayectoria Profesional y Judicial</div>
                    <p>Posee una distinguida carrera judicial en la República Dominicana, habiéndose desempeñado como:</p>
                    <ul>
                        <li>Juez de Paz del Municipio de Jaragua, Provincia Bahoruco (1987-1990).</li>
                        <li>Juez de Paz de la Segunda Circunscripción del Distrito Nacional (1990-1991).</li>
                        <li>Juez de Paz de la Primera Circunscripción del Distrito Nacional (1991-1992).</li>
                        <li>Juez de la Cuarta Cámara Civil y Comercial del Juzgado de Primera Instancia del Distrito Nacional (1992-1997).</li>
                    </ul>
                `
            },
            en: {
                education: `
                    <div class="bio-section-title">Higher Education</div>
                    <p>Graduated with a Bachelor of Laws (LL.B.) from the Universidad Mundial Dominicana in 1989.</p>
                    <p>He holds a Postgraduate degree in Criminal Law (Universidad Autónoma de Santo Domingo, UASD) and a Master's degree in Law of State Administration (joint degree from the University of Salamanca and IGLOBAL).</p>
                    <div class="bio-section-title">Diplomas and Courses</div>
                    <ul>
                        <li>Diploma in International Relations and Diplomacy, Universidad Autónoma de Santo Domingo (UASD).</li>
                        <li>Diploma in Judicial Administration, Universidad Autónoma de Santo Domingo (UASD).</li>
                        <li>Specialized course in Extraordinary Remedies, Unidad Jurídica Dominicana (JURIDOMU).</li>
                        <li>Criminal Law and Habeas Corpus Technical Theory and Procedure, Dominican Bar Association.</li>
                    </ul>
                `,
                experience: `
                    <div class="bio-section-title">Current Occupation</div>
                    <p>Partner and Director of the Litigation Department since 2013.</p>
                    <div class="bio-section-title">Professional and Judicial Path</div>
                    <p>Has a distinguished judicial career in the Dominican Republic, having served as:</p>
                    <ul>
                        <li>Justice of the Peace of the Municipality of Jaragua, Bahoruco Province (1987-1990).</li>
                        <li>Justice of the Peace for the Second District of the National District (1990-1991).</li>
                        <li>Justice of the Peace for the First District of the National District (1991-1992).</li>
                        <li>Judge of the Fourth Civil and Commercial Chamber of the Court of First Instance of the National District (1992-1997).</li>
                    </ul>
                `
            }
        },
        karla: {
            name: "Karla Corominas Yeara",
            photo: "images/karla-corominas.jpg",
            roleKey: "team3_role",
            email: "kcorominas@yearacorporativo.com",
            linkedin: "https://do.linkedin.com/in/kcorominas",
            es: {
                education: `
                    <div class="bio-section-title">Estudios Superiores</div>
                    <p>Licenciada en Derecho por la Universidad Iberoamericana (UNIBE) en 2010.</p>
                    <p>Maestría en Práctica Legal de la Pontificia Universidad Católica Madre y Maestra (PUCMM) en 2013.</p>
                    <div class="bio-section-title">Estudios Internacionales y Membresías</div>
                    <ul>
                        <li>Fordham Law Summer Institute, Nueva York, EE. UU. (2011).</li>
                        <li>Miembro de la Asociación Internacional de Marcas (INTA - International Trademark Association).</li>
                        <li>Miembro del Colegio de Abogados de la República Dominicana (CARD).</li>
                        <li>Formación continua en contratación civil y comercial, derecho de seguros, derecho procesal y ejecución penal.</li>
                    </ul>
                    <p>Habla fluidamente español e inglés.</p>
                `,
                experience: `
                    <div class="bio-section-title">Ocupación Actual</div>
                    <p>Socia de Yeara Vidal & Asociados.</p>
                    <div class="bio-section-title">Trayectoria Profesional</div>
                    <p>Se incorporó a Yeara Vidal & Asociados en el año 2010 y fue promovida a Socia de la firma en 2012. Cuenta con más de 15 años de experiencia legal especializada, concentrando su práctica en litigios corporativos, resolución alternativa de conflictos, propiedad intelectual, fusiones y adquisiciones, estructuración y financiamiento de proyectos, y derecho de seguros.</p>
                `
            },
            en: {
                education: `
                    <div class="bio-section-title">Higher Education</div>
                    <p>Bachelor of Laws (LL.B.) from Universidad Iberoamericana (UNIBE) in 2010.</p>
                    <p>Master's degree in Legal Practice from Pontificia Universidad Católica Madre y Maestra (PUCMM) in 2013.</p>
                    <div class="bio-section-title">International Studies and Memberships</div>
                    <ul>
                        <li>Fordham Law Summer Institute, New York, USA (2011).</li>
                        <li>Member of the International Trademark Association (INTA).</li>
                        <li>Member of the Dominican Bar Association (CARD).</li>
                        <li>Advanced training in civil and commercial contracts, insurance law, procedural law, and criminal execution.</li>
                    </ul>
                    <p>Fluent in Spanish and English.</p>
                `,
                experience: `
                    <div class="bio-section-title">Current Occupation</div>
                    <p>Partner at Yeara Vidal & Associates.</p>
                    <div class="bio-section-title">Professional Path</div>
                    <p>She joined Yeara Vidal & Associates in 2010 and became a Partner in 2012. She has over 15 years of specialized legal experience, focusing her practice on corporate litigation, alternative dispute resolution, intellectual property, mergers and acquisitions, project finance structures, and insurance law.</p>
                `
            }
        },
        lissette: {
            name: "Lissette Dotel",
            photo: "images/Lissette-Dotel.jpg",
            roleKey: "team4_role",
            email: "lissette@yearacorporativo.com",
            linkedin: "https://www.linkedin.com/pub/licda-lissette-paol-dotel-reyes/a5/64b/b45/en",
            es: {
                education: `
                    <div class="bio-section-title">Estudios Superiores</div>
                    <p>Graduada en Licenciatura en Derecho por la Universidad Iberoamericana (UNIBE), Santo Domingo en 2010.</p>
                    <div class="bio-section-title">Diplomados y Especializaciones</div>
                    <ul>
                        <li>Diplomado en Corretaje Inmobiliario.</li>
                        <li>Diplomado en Alta Gerencia Inmobiliaria.</li>
                        <li>Diplomado en Derecho Migratorio.</li>
                        <li>Diplomado en la Ley General de Sociedades Comerciales.</li>
                    </ul>
                    <p>Se especializa en derecho comercial, migratorio, contratos, garantías, seguros, sociedades y derecho civil.</p>
                `,
                experience: `
                    <div class="bio-section-title">Ocupación Actual</div>
                    <p>Abogada Senior del Departamento de Litigios de la firma.</p>
                    <div class="bio-section-title">Trayectoria Profesional</div>
                    <p>Pertenece al staff de la firma desde el año 2011. Cuenta con más de 14 años de experiencia en la práctica legal, integrando el Departamento de Litigios de la firma, donde asiste y asesora a clientes en materias de derecho civil, penal y laboral. Se encarga de representar a clientes nacionales e internacionales en transacciones corporativas clave como fusiones, adquisiciones, escisiones y reestructuraciones.</p>
                `
            },
            en: {
                education: `
                    <div class="bio-section-title">Higher Education</div>
                    <p>Graduated with a Bachelor of Laws (LL.B.) from Universidad Iberoamericana (UNIBE), Santo Domingo in 2010.</p>
                    <div class="bio-section-title">Diplomas and Specializations</div>
                    <ul>
                        <li>Diploma in Real Estate Brokerage.</li>
                        <li>Diploma in Senior Real Estate Management.</li>
                        <li>Diploma in Immigration Law.</li>
                        <li>Diploma in the General Law of Commercial Societies.</li>
                    </ul>
                    <p>She specializes in commercial law, immigration, contracts, guarantees, insurance, corporate law, and civil law.</p>
                `,
                experience: `
                    <div class="bio-section-title">Current Occupation</div>
                    <p>Senior Attorney in the Litigation Department.</p>
                    <div class="bio-section-title">Professional Path</div>
                    <p>She has been part of the firm since 2011. She has over 14 years of professional experience in legal practice, serving in the Litigation Department where she assists and advises clients in civil, criminal, and labor law matters. She represents national and international clients in major corporate transactions such as mergers, acquisitions, spin-offs, and restructurings.</p>
                `
            }
        },
        francis: {
            name: "Francis Checo",
            photo: "images/Francis-Checo.jpg",
            roleKey: "team5_role",
            email: "fcheco@yearacorporativo.com",
            linkedin: "https://linkedin.com",
            es: {
                education: `
                    <div class="bio-section-title">Estudios Superiores</div>
                    <p>Graduado en Licenciatura en Derecho por la Universidad Tecnológica de Santiago (UTESA) en 2010.</p>
                    <div class="bio-section-title">Diplomados y Programas Especiales</div>
                    <ul>
                        <li>Diplomado en Técnicas de Litigación en el Proceso Penal, Colegio de Abogados de la República Dominicana (CARD), 2010.</li>
                        <li>Diplomado en Derecho Procesal Penal, Colegio de Abogados de la República Dominicana (CARD), 2011.</li>
                        <li>Diplomado en Fórmulas Modernas de Litigación Oral en el Proceso Penal, Renovación Gremial, 2008.</li>
                        <li>Programa Especializado sobre Funciones y Atribuciones del Congreso Nacional y la Cámara de Diputados, 2007.</li>
                        <li>Programa de Herramientas para la Elaboración de Leyes, Cámara de Diputados, 2007.</li>
                    </ul>
                `,
                experience: `
                    <div class="bio-section-title">Ocupación Actual</div>
                    <p>Abogado Asociado del Departamento de Litigios de la firma.</p>
                    <div class="bio-section-title">Trayectoria Profesional</div>
                    <p>Se integró a la firma en el año 2013, sirviendo en el Departamento de Litigios y asistiendo en derecho civil, penal y laboral. Cuenta con más de 14 años de práctica profesional. Previamente trabajó en el sector financiero (2006-2008) y ha brindado asesoría jurídica continua para Effie Business Corp., S.A. (Hermanos Antún Batlle) desde el 2010 hasta el presente.</p>
                `
            },
            en: {
                education: `
                    <div class="bio-section-title">Higher Education</div>
                    <p>Graduated with a Bachelor of Laws (LL.B.) from Universidad Tecnológica de Santiago (UTESA) in 2010.</p>
                    <div class="bio-section-title">Diplomas and Special Programs</div>
                    <ul>
                        <li>Diploma in Criminal Litigation Techniques, Dominican Bar Association (CARD), 2010.</li>
                        <li>Diploma in Criminal Procedural Law, Dominican Bar Association (CARD), 2011.</li>
                        <li>Diploma in Modern Methods of Oral Litigation in Criminal Proceedings, Renovación Gremial, 2008.</li>
                        <li>Specialized Program on Functions and Powers of the National Congress and the Chamber of Deputies, 2007.</li>
                        <li>Legislative Drafting Tools Program, Chamber of Deputies, 2007.</li>
                    </ul>
                `,
                experience: `
                    <div class="bio-section-title">Current Occupation</div>
                    <p>Associate Attorney in the Litigation Department.</p>
                    <div class="bio-section-title">Professional Path</div>
                    <p>He joined the firm in 2013, working in the Litigation Department assisting clients in civil, criminal, and labor law. He has over 14 years of professional legal experience. Previously, he worked in the financial sector (2006-2008) and has served as a legal advisor for Effie Business Corp., S.A. (Hermanos Antún Batlle) since 2010.</p>
                `
            }
        },
        yordana: {
            name: "Yordana Cordero",
            photo: "images/Yordana-Cordero.jpg",
            roleKey: "team6_role",
            email: "ycordero@yearacorporativo.com",
            linkedin: "https://www.linkedin.com/pub/yordana-elizabeth-cordero-alcantara/99/116/94a/en",
            es: {
                education: `
                    <div class="bio-section-title">Estudios Superiores</div>
                    <p>Graduada en Licenciatura en Derecho por la Universidad Acción Pro-Educación y Cultura (UNAPEC).</p>
                    <p>Fue galardonada reiteradamente como Estudiante de Mérito Académico a lo largo de su carrera universitaria.</p>
                    <div class="bio-section-title">Diplomados y Talleres Especializados</div>
                    <ul>
                        <li>Taller de Derechos Humanos (Encuentro Jurídico, Academia de Derechos Humanos, ADH, y Fundación Comunidad Esperanza y Justicia Internacional, FUNCEJI, 2013).</li>
                        <li>Diplomado en Derecho Penal Laboral, FUNJEPRO, 2013.</li>
                        <li>Diplomado en Acción de Amparo, CIDEPROFA, 2012.</li>
                        <li>Diplomados especializados en Medidas de Coerción, Saneamiento y Registro Inmobiliario, Propiedad Intelectual, y Técnicas de Litigación Penal, FUNJEPRO.</li>
                    </ul>
                `,
                experience: `
                    <div class="bio-section-title">Ocupación Actual</div>
                    <p>Asistente Legal de la firma.</p>
                    <div class="bio-section-title">Trayectoria Profesional</div>
                    <p>Se unió a la firma en el año 2014. Brinda asistencia legal integral y soporte de alta calidad en investigaciones jurídicas, redacción de contratos, constitución y mantenimiento de sociedades comerciales, trámites migratorios y gestiones ante entidades gubernamentales y regulatorias.</p>
                `
            },
            en: {
                education: `
                    <div class="bio-section-title">Higher Education</div>
                    <p>Graduated with a Bachelor of Laws (LL.B.) from Universidad Acción Pro-Educación y Cultura (UNAPEC).</p>
                    <p>Consistently recognized as an Academic Merit Student throughout her law studies.</p>
                    <div class="bio-section-title">Diplomas and Specialized Workshops</div>
                    <ul>
                        <li>Human Rights Workshop (ADH / FUNCEJI, 2013).</li>
                        <li>Diploma in Criminal Labor Law, FUNJEPRO, 2013.</li>
                        <li>Diploma in Action of Amparo, CIDEPROFA, 2012.</li>
                        <li>Specialized training in Coercive Measures, Real Estate Sanitation & Registration, Intellectual Property, and Criminal Litigation, FUNJEPRO.</li>
                    </ul>
                `,
                experience: `
                    <div class="bio-section-title">Current Occupation</div>
                    <p>Legal Assistant of the firm.</p>
                    <div class="bio-section-title">Professional Path</div>
                    <p>She joined the firm in 2014. She provides comprehensive legal assistance and high-quality support in legal research, contract drafting, incorporation and maintenance of commercial entities, immigration procedures, and regulatory filings before government bodies.</p>
                `
            }
        }
    };

    // DOM Elements for Team Modal
    const teamModal = document.getElementById('team-modal');
    const teamCloseBtn = document.getElementById('btn-team-close');
    const teamCards = document.querySelectorAll('.team-card');

    const modalImg = document.getElementById('team-modal-img');
    const modalName = document.getElementById('team-modal-name');
    const modalRole = document.getElementById('team-modal-role');
    const modalEmail = document.getElementById('team-modal-email');
    const modalEmailLink = document.getElementById('team-modal-email-link');
    const modalLinkedin = document.getElementById('team-modal-linkedin');
    
    const tabEduContent = document.getElementById('team-modal-tab-education');
    const tabExpContent = document.getElementById('team-modal-tab-experience');
    const tabBtns = document.querySelectorAll('.team-modal-tab-btn');

    // Function to populate team modal dynamically
    function populateTeamModal(memberKey) {
        const member = teamBios[memberKey];
        if (!member) return;

        // Populate basic info
        modalImg.src = member.photo;
        modalImg.alt = member.name;
        modalName.textContent = member.name;
        
        // Translate role
        const roleText = translations[activeLang][member.roleKey] || member.roleKey;
        modalRole.textContent = roleText;
        
        modalEmail.textContent = member.email;
        modalEmailLink.href = `mailto:${member.email}`;
        
        if (member.linkedin && member.linkedin !== '#') {
            modalLinkedin.href = member.linkedin;
            modalLinkedin.style.display = 'flex';
        } else {
            modalLinkedin.style.display = 'none';
        }

        // Populate biographies tab contents
        tabEduContent.innerHTML = member[activeLang].education;
        tabExpContent.innerHTML = member[activeLang].experience;
    }

    // Event listener for team cards
    teamCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Prevent trigger if clicking the social linkedin link directly
            if (e.target.closest('.team-social-link') || e.target.closest('a')) {
                return;
            }

            const memberKey = card.getAttribute('data-member');
            if (memberKey) {
                currentOpenMember = memberKey;
                populateTeamModal(memberKey);
                
                // Reset active tab to Education when opening
                tabBtns.forEach(btn => btn.classList.remove('active'));
                tabBtns[0].classList.add('active');
                tabEduContent.classList.add('active');
                tabExpContent.classList.remove('active');

                // Open modal
                teamModal.classList.add('open');
            }
        });
    });

    // Close team modal
    if (teamCloseBtn && teamModal) {
        teamCloseBtn.addEventListener('click', () => {
            teamModal.classList.remove('open');
            currentOpenMember = null;
        });

        teamModal.addEventListener('click', (e) => {
            if (e.target === teamModal) {
                teamModal.classList.remove('open');
                currentOpenMember = null;
            }
        });

        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && teamModal.classList.contains('open')) {
                teamModal.classList.remove('open');
                currentOpenMember = null;
            }
        });
    }

    // Modal Tabs logic
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const tabName = btn.getAttribute('data-tab');
            if (tabName === 'education') {
                tabEduContent.classList.add('active');
                tabExpContent.classList.remove('active');
            } else {
                tabExpContent.classList.add('active');
                tabEduContent.classList.remove('active');
            }
        });
    });

    // 9. Practice Areas Details Modal Logic
    const practiceAreasDetails = {
        finance: {
            titleKey: "area1_title",
            icon: `
                <svg class="area-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="10" width="18" height="11" rx="2"></rect>
                    <line x1="7" y1="14" x2="7" y2="17"></line>
                    <line x1="12" y1="14" x2="12" y2="17"></line>
                    <line x1="17" y1="14" x2="17" y2="17"></line>
                    <path d="M2 10L12 3l10 7"></path>
                </svg>
            `,
            es: `
                <p>Ofrecemos asesoramiento integral en la estructuración de créditos corporativos, financiamiento de proyectos de infraestructura y energía, y cumplimiento de regulaciones bancarias nacionales e internacionales.</p>
                <p>Asistimos tanto a prestigiosas instituciones financieras como a deudores corporativos en la redacción y negociación de contratos de préstamo, fideicomisos de garantía y en todos los trámites regulatorios requeridos.</p>
                <div class="services-title">Servicios Clave en esta Área:</div>
                <ul>
                    <li>Estructuración de contratos de préstamo y facilidades de crédito corporativo.</li>
                    <li>Constitución de fideicomisos de garantía, administración y desarrollo.</li>
                    <li>Asesoría en regulaciones de la Superintendencia de Bancos y el Banco Central.</li>
                    <li>Financiamiento de proyectos de infraestructura, energía y turismo (Project Finance).</li>
                    <li>Emisión de garantías locales e internacionales.</li>
                </ul>
            `,
            en: `
                <p>We offer comprehensive advice on corporate credit structuring, project finance for infrastructure and energy, and compliance with national and international banking regulations.</p>
                <p>We assist both prestigious financial institutions and corporate debtors in drafting and negotiating loan agreements, security trusts, and in all required regulatory filings.</p>
                <div class="services-title">Key Services in this Area:</div>
                <ul>
                    <li>Structuring of loan agreements and corporate credit facilities.</li>
                    <li>Establishment of security, administration, and development trusts.</li>
                    <li>Counseling on regulations of the Superintendency of Banks and the Central Bank.</li>
                    <li>Project Finance for infrastructure, energy, and tourism developments.</li>
                    <li>Issuance of local and international guarantees.</li>
                </ul>
            `
        },
        corporate: {
            titleKey: "area2_title",
            icon: `
                <svg class="area-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                    <circle cx="12" cy="14" r="2"></circle>
                </svg>
            `,
            es: `
                <p>Brindamos soluciones corporativas integrales desde la constitución y registro de nuevas sociedades mercantiles hasta reestructuraciones societarias complejas, fusiones, adquisiciones y liquidaciones.</p>
                <p>Nuestra práctica asegura el cumplimiento continuo de la legislación comercial de la República Dominicana, ofreciendo un soporte permanente a la junta directiva y accionistas.</p>
                <div class="services-title">Servicios Clave en esta Área:</div>
                <ul>
                    <li>Constitución y registro de Sociedades Anónimas (S.A.), de Responsabilidad Limitada (S.R.L.), y Sucursales Extranjeras.</li>
                    <li>Procesos de Fusiones, Adquisiciones, Escisiones y Reorganizaciones Corporativas.</li>
                    <li>Redacción de contratos comerciales, acuerdos de accionistas y convenios de confidencialidad.</li>
                    <li>Secretaría corporativa permanente, asambleas de accionistas y actualización de registros mercantiles.</li>
                    <li>Auditorías legales (Due Diligence) para la adquisición de empresas y activos.</li>
                </ul>
            `,
            en: `
                <p>We provide comprehensive corporate solutions from the incorporation and registration of new commercial companies to complex corporate restructurings, mergers, acquisitions, and liquidations.</p>
                <p>Our practice ensures ongoing compliance with the commercial legislation of the Dominican Republic, offering permanent support to boards of directors and shareholders.</p>
                <div class="services-title">Key Services in this Area:</div>
                <ul>
                    <li>Incorporation and registration of Corporations (S.A.), Limited Liability Companies (S.R.L.), and Foreign Branches.</li>
                    <li>Mergers, Acquisitions, Spin-offs, and Corporate Reorganizations.</li>
                    <li>Drafting of commercial contracts, shareholder agreements, and non-disclosure agreements.</li>
                    <li>Permanent corporate secretary services, shareholder assemblies, and mercantile registry updates.</li>
                    <li>Legal audits (Due Diligence) for the acquisition of companies and assets.</li>
                </ul>
            `
        },
        tax: {
            titleKey: "area3_title",
            icon: `
                <svg class="area-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="19"></line>
                    <circle cx="9" cy="14" r="1.5"></circle>
                    <circle cx="15" cy="18" r="1.5"></circle>
                </svg>
            `,
            es: `
                <p>Ayudamos a optimizar la carga fiscal de su empresa mediante una planificación fiscal estratégica nacional e internacional que cumple rigurosamente con la normativa vigente en la República Dominicana.</p>
                <p>Ofrecemos representación sólida ante la Dirección General de Impuestos Internos (DGII) en disputas y fiscalizaciones, resguardando la seguridad financiera de su negocio.</p>
                <div class="services-title">Servicios Clave en esta Área:</div>
                <ul>
                    <li>Asesoría tributaria general y planificación fiscal corporativa.</li>
                    <li>Asistencia y defensa legal en fiscalizaciones y auditorías de la DGII.</li>
                    <li>Recursos contencioso-tributarios ante tribunales administrativos.</li>
                    <li>Asesoría en Precios de Transferencia y reestructuraciones patrimoniales.</li>
                    <li>Aplicación de incentivos fiscales contemplados en leyes sectoriales de inversión.</li>
                </ul>
            `,
            en: `
                <p>We help optimize your company's tax burden through strategic national and international tax planning in strict compliance with current regulations in the Dominican Republic.</p>
                <p>We offer solid representation before the Directorate General of Internal Taxes (DGII) in disputes and audits, safeguarding the financial security of your business.</p>
                <div class="services-title">Key Services in this Area:</div>
                <ul>
                    <li>General tax advice and corporate tax planning.</li>
                    <li>Assistance and legal defense during DGII tax audits and assessments.</li>
                    <li>Contentious-tax appeals before administrative courts.</li>
                    <li>Transfer Pricing advisory and estate planning.</li>
                    <li>Application of tax incentives under sector-specific investment laws.</li>
                </ul>
            `
        },
        realestate: {
            titleKey: "area4_title",
            icon: `
                <svg class="area-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 21h18"></path>
                    <path d="M5 21V7l8-4v18"></path>
                    <path d="M19 21V11l-6-3v13"></path>
                    <line x1="9" y1="9" x2="9" y2="9.01"></line>
                    <line x1="9" y1="13" x2="9" y2="13.01"></line>
                    <line x1="9" y1="17" x2="9" y2="17.01"></line>
                </svg>
            `,
            es: `
                <p>Brindamos asesoramiento completo en transacciones inmobiliarias comerciales y residenciales, incluyendo investigación exhaustiva de títulos, estructuración de fideicomisos y desarrollo de proyectos.</p>
                <p>Asimismo, gestionamos los permisos turísticos y los beneficios de incentivos fiscales contemplados en la Ley de Fomento Turístico (CONFOTUR) para inversionistas y desarrolladores.</p>
                <div class="services-title">Servicios Clave en esta Área:</div>
                <ul>
                    <li>Investigación legal de títulos de propiedad (Due Diligence Inmobiliario).</li>
                    <li>Redacción de contratos de compraventa, opción de compra y arrendamientos comerciales.</li>
                    <li>Trámites ante el Registro de Títulos y la Jurisdicción Inmobiliaria.</li>
                    <li>Estructuración legal y fiscal para proyectos bajo la Ley de CONFOTUR.</li>
                    <li>Constitución de condominios y regímenes de propiedad horizontal.</li>
                </ul>
            `,
            en: `
                <p>We provide complete advice on commercial and residential real estate transactions, including comprehensive title searches, trust structures, and project developments.</p>
                <p>We also manage tourism permits and the tax incentive benefits under the Tourism Promotion Law (CONFOTUR) for investors and developers.</p>
                <div class="services-title">Key Services in this Area:</div>
                <ul>
                    <li>Legal property title searches (Real Estate Due Diligence).</li>
                    <li>Drafting of purchase agreements, option agreements, and commercial leases.</li>
                    <li>Filings before the Title Registry and the Real Estate Jurisdiction.</li>
                    <li>Legal and tax structuring for projects under the CONFOTUR Law.</li>
                    <li>Establishment of condominiums and co-ownership regimes.</li>
                </ul>
            `
        },
        litigation: {
            titleKey: "area5_title",
            icon: `
                <svg class="area-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="12" y1="2" x2="12" y2="22"></line>
                    <line x1="5" y1="7" x2="19" y2="7"></line>
                    <path d="M5 7L2 14h6L5 7z"></path>
                    <path d="M19 7l-3 7h6l-3-7z"></path>
                    <path d="M4 22h16"></path>
                </svg>
            `,
            es: `
                <p>Representamos y defendemos con firmeza los intereses de nuestros clientes en disputas civiles, comerciales, inmobiliarias y laborales ante los tribunales de la República Dominicana.</p>
                <p>Nos especializamos en la resolución de conflictos societarios, incumplimientos de contrato, ejecuciones de garantías y arbitraje comercial alternativo, priorizando soluciones estratégicas y eficientes.</p>
                <div class="services-title">Servicios Clave en esta Área:</div>
                <ul>
                    <li>Litigios comerciales, disputas entre socios y cobro de acreencias.</li>
                    <li>Reclamaciones de responsabilidad civil contractual y extracontractual.</li>
                    <li>Resolución de conflictos de propiedad inmobiliaria y posesión.</li>
                    <li>Arbitraje comercial local e internacional.</li>
                    <li>Procesos de ejecución de garantías hipotecarias y prendarias.</li>
                </ul>
            `,
            en: `
                <p>We firmly represent and defend our clients' interests in civil, commercial, real estate, and labor disputes before the courts of the Dominican Republic.</p>
                <p>We specialize in resolving corporate conflicts, breach of contracts, enforcement of guarantees, and alternative commercial arbitration, prioritizing strategic and efficient solutions.</p>
                <div class="services-title">Key Services in this Area:</div>
                <ul>
                    <li>Commercial litigation, shareholder disputes, and debt collection.</li>
                    <li>Contractual and extra-contractual liability claims.</li>
                    <li>Resolution of real estate property and possession conflicts.</li>
                    <li>Local and international commercial arbitration.</li>
                    <li>Enforcement of mortgage and pledge guarantees.</li>
                </ul>
            `
        },
        business: {
            titleKey: "area6_title",
            icon: `
                <svg class="area-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
                </svg>
            `,
            es: `
                <p>Guiamos a inversionistas extranjeros y empresas locales en la definición de la estructura jurídica más adecuada para su modelo de negocio antes de ingresar al mercado dominicano.</p>
                <p>Analizamos riesgos regulatorios, fiscales y de mercado, diseñando planes integrales que aseguran la correcta puesta en marcha de sus operaciones comerciales bajo un marco de total seguridad jurídica.</p>
                <div class="services-title">Servicios Clave en esta Área:</div>
                <ul>
                    <li>Asesoría estratégica de ingreso al mercado (Market Entry Strategy).</li>
                    <li>Estructuración de inversiones en zonas francas y regímenes especiales.</li>
                    <li>Evaluación de riesgos legales y regulatorios sectoriales.</li>
                    <li>Redacción de contratos de distribución, agencias y franquicias.</li>
                    <li>Obtención de residencias por inversión y procesos migratorios corporativos.</li>
                </ul>
            `,
            en: `
                <p>We guide foreign investors and local companies in defining the most appropriate legal structure for their business model before entering the Dominican market.</p>
                <p>We analyze regulatory, tax, and market risks, designing comprehensive plans that ensure the correct startup of your commercial operations under a framework of total legal security.</p>
                <div class="services-title">Key Services in this Area:</div>
                <ul>
                    <li>Strategic market entry advice (Market Entry Strategy).</li>
                    <li>Structuring of investments in free zones and special regimes.</li>
                    <li>Assessment of sector-specific legal and regulatory risks.</li>
                    <li>Drafting of distribution, agency, and franchise agreements.</li>
                    <li>Obtaining residency by investment and corporate immigration processing.</li>
                </ul>
            `
        },
        intellectual: {
            titleKey: "area7_title",
            icon: `
                <svg class="area-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"></path>
                    <line x1="9" y1="18" x2="15" y2="18"></line>
                    <line x1="10" y1="22" x2="14" y2="22"></line>
                    <circle cx="12" cy="8" r="2"></circle>
                </svg>
            `,
            es: `
                <p>Protegemos sus activos intangibles más valiosos mediante el registro y mantenimiento de marcas, nombres comerciales, patentes de invención, diseños industriales y derechos de autor.</p>
                <p>Gestionamos de forma eficiente su portafolio de propiedad industrial ante la Oficina Nacional de la Propiedad Industrial (ONAPI) y defendemos sus derechos ante el plagio y la falsificación.</p>
                <div class="services-title">Servicios Clave en esta Área:</div>
                <ul>
                    <li>Registro y renovación de marcas, lemas y nombres comerciales ante ONAPI.</li>
                    <li>Registro de patentes de invención, modelos de utilidad y diseños industriales.</li>
                    <li>Registro de derechos de autor e industrias creativas ante la ONDA.</li>
                    <li>Acciones legales contra infracciones de marcas, piratería y competencia desleal.</li>
                    <li>Redacción de contratos de licencia, franquicia y transferencia de tecnología.</li>
                </ul>
            `,
            en: `
                <p>We protect your most valuable intangible assets through the registration and maintenance of trademarks, trade names, patents, industrial designs, and copyrights.</p>
                <p>We efficiently manage your industrial property portfolio before the National Office of Industrial Property (ONAPI) and defend your rights against plagiarism and counterfeiting.</p>
                <div class="services-title">Key Services in this Area:</div>
                <ul>
                    <li>Registration and renewal of trademarks, slogans, and trade names before ONAPI.</li>
                    <li>Registration of patents of invention, utility models, and industrial designs.</li>
                    <li>Registration of copyrights and creative industries before ONDA.</li>
                    <li>Legal actions against trademark infringement, piracy, and unfair competition.</li>
                    <li>Drafting of licensing, franchising, and technology transfer agreements.</li>
                </ul>
            `
        },
        regulation: {
            titleKey: "area8_title",
            icon: `
                <svg class="area-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    <polyline points="9 11 11 13 15 9"></polyline>
                </svg>
            `,
            es: `
                <p>Facilitamos la obtención y renovación de registros, licencias y autorizaciones necesarias para operar en sectores regulados de la economía en la República Dominicana.</p>
                <p>Nuestra asesoría incluye el acompañamiento ante diversas entidades estatales para asegurar el cumplimiento regulatorio estricto en aduanas, medioambiente, salud y comercio.</p>
                <div class="services-title">Servicios Clave en esta Área:</div>
                <ul>
                    <li>Trámite y renovación de Registros Sanitarios ante DIGEMAPS (Salud Pública).</li>
                    <li>Obtención de Licencias y Permisos Medioambientales ante el Ministerio de Medio Ambiente.</li>
                    <li>Asesoramiento legal para operaciones bajo el régimen de Zonas Francas.</li>
                    <li>Cumplimiento regulatorio continuo y auditorías de gobernanza corporativa.</li>
                    <li>Permisos municipales, licencias de uso de suelo y autorizaciones comerciales.</li>
                </ul>
            `,
            en: `
                <p>We facilitate obtaining and renewing registrations, licenses, and permits required to operate in regulated sectors of the economy in the Dominican Republic.</p>
                <p>Our advice includes guidance before various state entities to ensure strict regulatory compliance in customs, environment, public health, and trade.</p>
                <div class="services-title">Key Services in this Area:</div>
                <ul>
                    <li>Processing and renewal of Sanitary Registrations before DIGEMAPS (Ministry of Public Health).</li>
                    <li>Obtaining Environmental Licenses and Permits before the Ministry of Environment.</li>
                    <li>Legal counsel for operations under the Free Zones regime.</li>
                    <li>Continuous regulatory compliance audits and corporate governance.</li>
                    <li>Municipal permits, land-use licenses, and commercial authorizations.</li>
                </ul>
            `
        }
    };

    // DOM Elements for Practice Areas Modal
    const areaModal = document.getElementById('area-modal');
    const areaCloseBtn = document.getElementById('btn-area-close');
    const areaCards = document.querySelectorAll('.area-card');
    const areaModalIcon = document.getElementById('area-modal-icon-container');
    const areaModalTitle = document.getElementById('area-modal-title');
    const areaModalBody = document.getElementById('area-modal-body-content');
    const areaModalConsultBtn = document.getElementById('btn-area-consult');

    // Function to populate Practice Area modal dynamically
    function populateAreaModal(areaKey) {
        const area = practiceAreasDetails[areaKey];
        if (!area) return;

        // Populate header
        areaModalIcon.innerHTML = area.icon;
        
        // Translate title
        const titleText = translations[activeLang][area.titleKey] || area.titleKey;
        areaModalTitle.textContent = titleText;

        // Populate content
        areaModalBody.innerHTML = area[activeLang];
    }

    // Accesibilidad: abrir tarjetas con teclado (Enter / Espacio)
    document.querySelectorAll('.area-card, .team-card').forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.addEventListener('keydown', (e) => {
            if ((e.key === 'Enter' || e.key === ' ') && e.target === card) {
                e.preventDefault();
                card.click();
            }
        });
    });

    // Event listener for practice area cards
    areaCards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            const areaKey = card.getAttribute('data-area');
            if (areaKey) {
                currentOpenArea = areaKey;
                populateAreaModal(areaKey);

                // Open modal
                areaModal.classList.add('open');
            }
        });
    });

    // Close practice area modal
    if (areaCloseBtn && areaModal) {
        areaCloseBtn.addEventListener('click', () => {
            areaModal.classList.remove('open');
            currentOpenArea = null;
        });

        areaModal.addEventListener('click', (e) => {
            if (e.target === areaModal) {
                areaModal.classList.remove('open');
                currentOpenArea = null;
            }
        });

        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && areaModal.classList.contains('open')) {
                areaModal.classList.remove('open');
                currentOpenArea = null;
            }
        });
        
        // Consult button close modal behaviour
        if (areaModalConsultBtn) {
            areaModalConsultBtn.addEventListener('click', () => {
                areaModal.classList.remove('open');
                currentOpenArea = null;
            });
        }
    }


    // 10. Botón flotante de WhatsApp
    const waBtn = document.getElementById('whatsapp-float');
    if (waBtn && SITE_CONFIG.WHATSAPP_NUMBER) {
        const waText = () => encodeURIComponent(t('wa_message'));
        waBtn.href = `https://wa.me/${SITE_CONFIG.WHATSAPP_NUMBER}?text=${waText()}`;
        waBtn.hidden = false;
        const mabWa = document.getElementById('mab-whatsapp');
        if (mabWa) {
            mabWa.hidden = false;
            mabWa.href = waBtn.href;
            mabWa.addEventListener('click', () => {
                mabWa.href = `https://wa.me/${SITE_CONFIG.WHATSAPP_NUMBER}?text=${waText()}`;
            });
        }
        waBtn.addEventListener('click', () => {
            waBtn.href = `https://wa.me/${SITE_CONFIG.WHATSAPP_NUMBER}?text=${waText()}`;
            if (typeof window.gtag === 'function') window.gtag('event', 'contact_whatsapp');
        });
    }


    // 11. Experiencia de usuario: header, progreso, volver arriba, apariciones
    const headerEl = document.querySelector('header');
    const progressEl = document.getElementById('scroll-progress');
    const backTop = document.getElementById('back-to-top');
    let ticking = false;

    function onScrollUX() {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (headerEl) headerEl.classList.toggle('scrolled', y > 40);
        if (progressEl) progressEl.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
        if (backTop) backTop.classList.toggle('show', y > 700);
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) { window.requestAnimationFrame(onScrollUX); ticking = true; }
    }, { passive: true });
    onScrollUX();

    if (backTop) {
        backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Escalonar las tarjetas que entran juntas
                    const siblings = Array.from(entry.target.parentElement.children).filter(el => el.classList.contains('reveal'));
                    const idx = Math.max(0, siblings.indexOf(entry.target));
                    entry.target.style.transitionDelay = Math.min(idx % 4, 3) * 90 + 'ms';
                    entry.target.classList.add('is-visible');
                    entry.target.addEventListener('transitionend', () => { entry.target.style.transitionDelay = ''; }, { once: true });
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(el => io.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('is-visible'));
    }


    // 12. YV Recupera: los botones de la portada preseleccionan "propuesta" o "reunión"
    document.querySelectorAll('[data-request]').forEach(btn => {
        btn.addEventListener('click', () => {
            const radio = document.querySelector(`input[name="solicitud"][value="${btn.dataset.request}"]`);
            if (radio) radio.checked = true;
        });
    });

});
