// src/data/siteContent.js
// Website content taken from the Aapurti presentations.
// Lines marked CONFIRM must be checked before going live.

export const COMPANY = {
    name: 'Aapurti Agribusiness System Pvt. Ltd.',
    founded: 'March 2019',
    tagline: 'Field surveys and data checks for crop insurance',
    intro: 'We help crop insurers under PMFBY with crop cutting experiment (CCE) monitoring, crop loss surveys and enrollment data quality checks.',
    vision: 'To be the most successful and respected Insurance Intermediary, excelling in the design and delivery of our products and services.',
    values: ['Integrity', 'Customer satisfaction', 'Long-term client value'],
};

export const STATS = [
    { value: '1.57 Cr+', label: 'Applications verified' },   // CONFIRM: one slide says 13.75M+
    { value: '5,47,000+', label: 'Surveys completed' },
    { value: '1,74,000+', label: 'CCEs co-witnessed' },
    { value: '11', label: 'States' },                        // CONFIRM: one slide says 9
];

export const SERVICES = [
    { title: 'CCE monitoring', text: 'Co-witnessing crop cutting experiments with geo-tagged photo and video evidence.' },
    { title: 'Crop loss surveys', text: 'Localised calamity and post-harvest loss surveys, with quality checks.' },
    { title: 'Enrollment data QC', text: 'Land record, tenant and sharecropper checks, plus duplicate and over-insurance detection.' },
    { title: 'Crop health monitoring', text: 'Field monitoring of crop condition during the season.' },
    { title: 'Farmer helpdesk', text: 'Recording grievances, tracking resolution and communicating with farmers.' },
];

export const PROCESS = [
    { step: 'Plan', text: 'Sampling and scheduling as per PMFBY procedures.' },
    { step: 'Deploy', text: 'Field teams and supervisors assigned to each area.' },
    { step: 'Capture', text: 'Geo-tagged data, photos and videos.' },
    { step: 'Verify', text: 'Quality rules and exception handling.' },
    { step: 'Report', text: 'Summaries ready for the insurer.' },
];

export const TECHNOLOGY = [
    'Our own mobile apps, working online and offline',
    'Automatic geo-tagging',
    'One user, one device',
    'Live progress dashboards',
];

export const STATES = [
    'Madhya Pradesh', 'Maharashtra', 'Rajasthan', 'Uttar Pradesh', 'Haryana', 'Karnataka',
    'Tamil Nadu', 'Odisha', 'Jharkhand', 'West Bengal', 'Assam',
];

export const LANGUAGES = ['Hindi', 'Marathi', 'Bengali', 'Tamil', 'Odia', 'Assamese'];

export const CERTIFICATION = {
    title: 'ISO/IEC 27001:2022 certified',
    number: '305026072766IS',
    validTill: '26 July 2029',
    // Keep the scope next to the badge: the certificate covers this work.
    scope: 'Farmer enrollment QC: land record, tenant, bank passbook, self declaration',
};

export const CONTACT = {
    email: 'services@aapurti.in',
    phone: '+91 8269408906',                                 // CONFIRM: okay to publish?
    address: '2nd Floor, Choraha Point, Phoolbagh, Gwalior 474001, Madhya Pradesh',
    offices: ['Gwalior', 'Pune', 'Bhubaneswar'],
    website: 'www.aapurti.in',
};