// Edit everything here. Put image files in /public and write their names, e.g. 'art1.jpg'.
export const C={
 name:'Shubham', email:'babushubham3233@gmail.com',
 instagram:'mr._.shubham__', instagramUrl:'https://www.instagram.com/mr._.shubham__/',
 whatsapp:'', linkedin:'', github:'',   // whatsapp: digits with country code
available:true, profileImage:'./portrait.webp',
 art:[1,2,3,4,5,6].map(n=>({title:'Sketch '+n,image:'',description:'Placeholder. Add your sketch and its story.'})),
 services:[
  ['Monitor','Website Design','Responsive sites designed around your goals.'],['Code','Frontend Development','Fast, accessible interfaces in React.'],
  ['PenTool','UI/UX Design','Clear layouts and user flows.'],['User','Portfolio Websites','A home for your work.'],
  ['Rocket','Landing Pages','One focused page for one offer.'],['Sparkles','Digital Branding','A consistent visual identity.'],['Wrench','Website Maintenance','Updates and fixes.']],
 security:['Cybersecurity Fundamentals','Network Security','Linux and Termux','Ethical Hacking','Web Application Security','Vulnerability Assessment','Security Awareness','Defensive Security'],
 // add a number 0-100 after a skill to show a level bar, e.g. ['Figma',70]
 skills:{'Art and design':['Sketching','Portrait Drawing','Digital Illustration','Photoshop','Illustrator','Figma','Canva'],
  'Web development':['HTML','CSS','JavaScript','React','Git','GitHub'],
  'Cybersecurity':['Linux','Termux','Networking','Nmap','Wireshark','Burp Suite']},
 projects:[
  ['Realistic Portrait Sketch','Art','Graphite, paper'],['Digital Illustration','Art','Digital tools'],['Modern Business Website','Web','React, Tailwind'],
  ['Creative Personal Portfolio','Web','React, Vite, Framer Motion'],['Cybersecurity Lab Project','Security','Linux, Nmap, Wireshark']
 ].map(([title,category,tech])=>({title,category,tech,image:'',link:'',description:'Sample project slot. Replace with your real work.'})),
 hire:{'Artwork':['Custom portraits','Pencil sketches','Charcoal artwork','Digital illustrations'],
  'Digital work':['Website development','UI/UX design','Portfolio creation','Landing pages'],
  'Cybersecurity':['Authorized security assessments','Security consultations','Web security','Defensive security projects']}
};
