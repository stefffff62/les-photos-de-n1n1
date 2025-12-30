/* =====================================
src/components/SessionCard.jsx
Small card showing session meta (used on a sessions list)
===================================== */


import React from 'react';


export default function SessionCard({ session = {}, onOpen }) {
const cover = session.coverUrl || (session.photos && session.photos[0]) || '';
return (
<div className="rounded-lg overflow-hidden shadow-sm bg-white hover:shadow-md transition-shadow">
<div className="w-full h-44 bg-gray-100">
{cover ? (
<img src={cover} alt={session.title} className="w-full h-full object-cover" />
) : (
<div className="flex items-center justify-center h-full text-gray-400">No cover</div>
)}
</div>
<div className="p-3">
<h3 className="text-lg font-medium text-gray-800">{session.title}</h3>
<p className="text-sm text-gray-500">{session.date || ''} • {session.photoCount || 0} photos</p>
<button
onClick={onOpen}
className="mt-3 inline-block text-sm px-3 py-1 border rounded hover:bg-gray-50"
>
Voir la séance
</button>
</div>
</div>
);
}
