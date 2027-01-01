// Edit team content here
// Names shown in the two rows
const faculty = ["Faculty Coordinator 1", "Faculty Coordinator 2"];
const organizers = ["Rajan Sonawane", "Sahas Santosh Bochare", "Rutuja Gharat"];
// name, role, about, line colour, light bg, light text, dark bg, lead, members (edit the last two per team)
const teams = [
    ["CodeCraft", "Technical & Learning", "AI/Gemini, web engineering, Google technologies, workshops and mentoring.", "#4285f4", "#d9e4ff", "#08306b", "#06488f", "CodeCraft Lead", ["Member 1", "Member 2", "Member 3", "Member 4"]],
    ["DevPulse", "Community, PR & Outreach", "Student outreach, campus communication and promotions.", "#ea4335", "#ffdad5", "#7a0c05", "#8c0a0a", "DevPulse Lead", ["Member 1", "Member 2", "Member 3", "Member 4"]],
    ["Epicenter", "Events & Operations", "Planning, registrations, venue logistics and execution.", "#e3a300", "#ffdeaa", "#523500", "#684500", "Epicenter Lead", ["Member 1", "Member 2", "Member 3", "Member 4"]],
    ["PixelPulse", "Design & Media", "Posters, social creatives, photography and reels.", "#34a853", "#94f7a4", "#00461b", "#005824", "PixelPulse Lead", ["Member 1", "Member 2", "Member 3", "Member 4"]],
    ["DevLog", "Content & Documentation", "Announcements, reports, write-ups and records.", "#7b61ff", "#e6deff", "#2d0e8a", "#4a18c9", "DevLog Lead", ["Member 1", "Member 2", "Member 3", "Member 4"]]
    // Turns each row above into an object with named fields
].map(([name, role, about, k, bg, fg, bgd, lead, members]) => ({ name, role, about, k, bg, fg, bgd, lead, members }));

// Details shown when an organizer is clicked. Names must match the organizers list exactly
const organizerInfo = {
    "Rajan Sonawane": { color: "#4285f4", about: "Chapter direction, technical partnerships and cross-team execution.", items: ["Area 1", "Area 2"] },
    "Sahas Santosh Bochare": { color: "#ea4335", about: "Community strategy, Google Developer program alignment and flagship events.", items: ["Area 1", "Area 2"] },
    "Rutuja Gharat": { color: "#34a853", about: "Team operations, student outreach and developer engagement.", items: ["Area 1", "Area 2"] }
};