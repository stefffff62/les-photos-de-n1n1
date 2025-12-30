/* =====================================
src/components/LightboxWrapper.jsx
Small, reusable wrapper around
yet-another-react-lightbox.
Default export: LightboxWrapper({ slides, open, index, onClose })
===================================== */


import React from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';


export default function LightboxWrapper({ slides = [], open = false, index = 0, onClose = () => {} }) {
return (
<Lightbox
open={open}
index={index}
slides={slides.map((s) => ({ src: s.src, alt: s.alt }))}
onClose={onClose}
// keep transitions smooth; additional plugins can be added if desired
/>
);
}
