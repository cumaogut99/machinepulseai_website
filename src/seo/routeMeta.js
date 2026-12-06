// ─── Per-route SEO metadata ─────────────────────────────────────────────────────
// Each route gets its own title + description in both languages so search engines
// and social cards no longer share the generic home metadata across all 8 routes.
// Keep titles ≤ 60 chars and descriptions ≤ 160 chars.

import { WIDGET_LEARNING } from '../data/widgetLearning.js'
import WIDGET_CATALOG from '../data/widgetCatalog.js'

export const SITE_URL = 'https://www.machinepulseai.com.tr'
export const SITE_NAME = 'MachinePulseAI'
// 1200×630 share card (scripts/og-card/). The bare logo is transparent and
// rendered on white by LinkedIn / WhatsApp, so it must not be used here.
export const OG_IMAGE = `${SITE_URL}/og-card.png`
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630
export const OG_IMAGE_ALT = 'MachinePulseAI — large test data analysis, yourself or with an AI agent'

const BRAND = 'MachinePulseAI'

export const ROUTE_META = {
    '/': {
        en: {
            title: `${BRAND} — Large Test Data Analysis with an AI Agent`,
            description: 'Analyze large test recordings with low memory use: FFT, order tracking, rotor dynamics, modal analysis. Work yourself or let the AI agent run the analysis.',
        },
        tr: {
            title: `${BRAND} — Büyük Test Verisi İçin Analiz ve AI Ajanı`,
            description: 'Büyük test kayıtlarını düşük bellek tüketimiyle analiz edin: FFT, order tracking, rotor dinamiği, modal analiz. İster kendiniz çalışın, ister AI ajanı yapsın.',
        },
    },
    '/about': {
        en: {
            title: `About — ${BRAND}`,
            description: 'MachinePulseAI’s vision, why now, how we build the product, and the roadmap from recorded-data analysis to live measurement and machine health.',
        },
        tr: {
            title: `Hakkında — ${BRAND}`,
            description: 'MachinePulseAI’ın vizyonu, neden şimdi, ürünü nasıl geliştirdiğimiz ve kayıtlı veri analizinden canlı ölçüme ve makine sağlığına uzanan yol haritası.',
        },
    },
    '/product': {
        en: {
            title: `Product — ${BRAND}`,
            description: 'Explore the complete product tour: recorded-data preparation, engineering analyses, interactive plots, reports and optional AI assistance.',
        },
        tr: {
            title: `Ürün — ${BRAND}`,
            description: 'Kapsamlı ürün turuyla veri hazırlama, mühendislik analizleri, etkileşimli grafikler, raporlama ve isteğe bağlı AI desteğini keşfedin.',
        },
    },
    '/widgets': {
        en: {
            title: `Engineering Module Library — ${BRAND}`,
            description: 'Technical module library with theory, input channels, formulas, processing steps and produced outputs.',
        },
        tr: {
            title: `Mühendislik Modül Kütüphanesi — ${BRAND}`,
            description: 'Teori, giriş kanalları, formüller, işlem adımları ve üretilen çıktılarla teknik modül kütüphanesi.',
        },
    },
    '/widgets/fft-spectrum': {
        en: {
            title: `FFT & Spectrum Analysis — ${BRAND}`,
            description: 'FFT, Welch PSD and STFT explained through real controls, formulas, cursor-range behaviour, outputs and engineering interpretation limits.',
        },
        tr: {
            title: `FFT ve Spektrum Analizi — ${BRAND}`,
            description: 'FFT, Welch PSD ve STFT; gerçek kontroller, formüller, imleç aralığı davranışı, çıktılar ve mühendislik yorum sınırlarıyla açıklanır.',
        },
    },
    '/widgets/bearing-gear-fault': {
        en: { title: `Bearing & Gear Fault Diagnosis — ${BRAND}`, description: 'Envelope, kurtogram, cepstrum and gear-mesh diagnostics for rolling-element bearing and gearbox faults.' },
        tr: { title: `Rulman ve Dişli Arıza Teşhisi — ${BRAND}`, description: 'Rulman ve dişli kutusu arızaları için zarf, kurtogram, kepstrum ve dişli kavrama teşhisi.' },
    },
    '/widgets/modal-analysis-ema': {
        en: { title: `Advanced Modal Analysis — ${BRAND}`, description: 'Experimental modal analysis from FRFs: natural frequencies, damping, mode shapes, stabilization and MAC.' },
        tr: { title: `Advanced Modal Analysis — ${BRAND}`, description: 'FRF tabanlı deneysel modal analiz: doğal frekans, sönüm, mod şekli, kararlılık ve MAC.' },
    },
    '/widgets/operational-modal-analysis': {
        en: { title: `Operational Modal Analysis — ${BRAND}`, description: 'Output-only modal identification for structures and machines under real operating loads.' },
        tr: { title: `Operasyonel Modal Analiz — ${BRAND}`, description: 'Gerçek işletme yükleri altında yapı ve makineler için yalnızca tepki tabanlı modal tanımlama.' },
    },
    '/widgets/order-tracking': {
        en: { title: `Order Tracking — ${BRAND}`, description: 'Rotating machinery order analysis for run-up, coast-down, Campbell diagrams and speed-related vibration.' },
        tr: { title: `Order Tracking — ${BRAND}`, description: 'Kalkış/duruş, Campbell diyagramları ve hıza bağlı titreşim için döner makine order analizi.' },
    },
    '/widgets/rotor-balancing': {
        en: { title: `Rotor Balancing — ${BRAND}`, description: 'Single-plane rotor balancing with a trial weight, influence coefficients and a verification run.' },
        tr: { title: `Rotor Balancing — ${BRAND}`, description: 'Deneme ağırlığı, etki katsayısı ve doğrulama koşusuyla tek düzlem rotor balanslama.' },
    },
    '/widgets/rotor-dynamics': {
        en: { title: `Rotor Dynamics Analysis Guide — ${BRAND}`, description: 'Measuring shaft motion with XY proximity probes: orbit, critical speed, Bode and Polar response, shaft centreline, full spectrum and forward/backward whirl.' },
        tr: { title: `Rotor Dynamics Analiz Rehberi — ${BRAND}`, description: 'XY yakınlık problarıyla şaft hareketinin ölçümü: orbit, kritik hız, Bode ve Polar yanıtı, şaft merkez çizgisi, full spectrum ve ileri/geri whirl.' },
    },
    '/widgets/shock-srs': {
        en: { title: `Shock & SRS — ${BRAND}`, description: 'Shock response spectrum analysis for drop, impact and transient qualification events.' },
        tr: { title: `Shock & SRS — ${BRAND}`, description: 'Düşme, darbe ve geçici yeterlilik olayları için şok tepki spektrumu analizi.' },
    },
    '/widgets/time-based-ods': {
        en: { title: `Time-Based ODS — ${BRAND}`, description: 'Operating deflection shape animation from synchronized response channels and measurement geometry.' },
        tr: { title: `Time-Based ODS — ${BRAND}`, description: 'Senkron tepki kanalları ve ölçüm geometrisinden çalışma şekli animasyonu.' },
    },
    '/widgets/cross-spectrum-frf': {
        en: { title: `Frequency Response & Cross Spectrum — ${BRAND}`, description: 'Cross-spectrum, coherence and FRF analysis for input-output vibration relationships.' },
        tr: { title: `Frequency Response & Cross Spectrum — ${BRAND}`, description: 'Giriş-çıkış titreşim ilişkileri için çapraz spektrum, koherans ve FRF analizi.' },
    },
    '/widgets/cross-axis-compensation': {
        en: { title: `Cross-Axis Compensation — ${BRAND}`, description: 'Sensor cross-axis correction for cleaner multi-axis acceleration and motion measurements.' },
        tr: { title: `Çapraz Eksen Kompanzasyonu — ${BRAND}`, description: 'Daha temiz çok eksenli ivme ve hareket ölçümleri için sensör çapraz eksen düzeltmesi.' },
    },
    '/widgets/kinematic-chain-6dof': {
        en: { title: `Kinematic Chain 6DOF — ${BRAND}`, description: 'Six-degree-of-freedom motion reconstruction from accelerometer, gyro and geometry data.' },
        tr: { title: `6DOF Kinematik Zincir — ${BRAND}`, description: 'İvmeölçer, jiroskop ve geometri verisinden altı serbestlik dereceli hareket kurulumu.' },
    },
    '/widgets/torsional-vibration': {
        en: { title: `Torsional & Rotational Vibration — ${BRAND}`, description: 'Angular speed fluctuation, shaft twist and torsional order analysis from encoder or tacho pulses.' },
        tr: { title: `Torsional & Rotational Vibration — ${BRAND}`, description: 'Enkoder veya tako darbelerinden açısal hız dalgalanması, mil burulması ve burulma order analizi.' },
    },
    '/pricing': {
        en: {
            title: `Packages — ${BRAND}`,
            description: 'A modular base package plus optional widget groups and an AI assistant. Choose the capabilities that fit your workflow.',
        },
        tr: {
            title: `Paketler — ${BRAND}`,
            description: 'Modüler bir baz paket ile birlikte isteğe bağlı widget grupları ve yapay zeka asistanı. İş akışınıza uygun yetenekleri seçin.',
        },
    },
}

/** Resolve metadata for a path + language, falling back to home / English. */
export function resolveRouteMeta(pathname, lang) {
    const guide = Object.values(WIDGET_LEARNING).find((item) => pathname === `/widgets/${item.slug}`)
    if (guide) {
        const widget = WIDGET_CATALOG.flatMap((category) => category.widgets).find((item) => item.id === guide.id)
        const intro = (guide[lang] || guide.en).intro
        const sentence = intro.split('. ')[0] + '.'
        const text = sentence.length >= 70 && sentence.length <= 160 ? sentence : intro
        const prefix = text.slice(0, 157)
        return {
            title: `${widget[lang]?.name || widget.en.name} — ${BRAND}`,
            description: text.length <= 160 ? text : `${prefix.slice(0, prefix.lastIndexOf(' '))}…`,
        }
    }
    const entry = ROUTE_META[pathname] || ROUTE_META['/']
    return entry[lang] || entry.en
}
