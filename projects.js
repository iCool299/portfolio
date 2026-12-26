/* EDIT HERE.
   PROJECTS  one entry per project: films (file names in /video, without .mp4; each needs a still in /thumb), text, credits.
   CARDS     the channels of the TVs in Work. A project can be split over several cards, each with its own films.
             Every card needs /img/<card>.jpg (1200x750) and, if it has films, /loop/<card>.mp4 (short, silent). For a design, full is the picture shown by View.
   GROUPS    the sections, by type of video.
   HIDE      put a project id here to take it off the whole site, for example ['worldcup']. */
const HIDE=[];
/* your contact address, between the quotes */
const EMAIL='youssef.momtaz.299@gmail.com';
/* your WhatsApp number with the country code, digits only, for example 20 then the number without its first 0.
   While it is empty the WhatsApp button stays hidden */
const WHATSAPP='201055760507';
const BE='https://www.behance.net/gallery/';
const PROJECTS=[
{id:'smartvillage',films:['smartvillage-1'],wide:1,title:'Smart Village conference',client:'NARA Studios',studio:1,text:'A film for the Smart Village conference centre in Sheikh Zayed. I started from the 3D locations and made the full film from them: AI scenes, characters, music and the edit.',credits:[['Role','Full film: AI scenes, characters, music, edit']],url:'https://www.instagram.com/p/DhaUQtQgUv9/'},
{id:'avenue',films:['avenue-1'],title:'Agency services reel',client:'Avenue Advertising',text:'A motion graphics reel that introduces the agency and its services, with sculptures, 3D objects and moving type.',credits:[],url:BE+'228000513/Avenue-Advertising-Agency-Services-Reel'},
{id:'athena',films:['athena-1','athena-2'],title:'Athena Resort',client:'Al Arabia Developments',text:'Vertical films for a resort in Hurghada, on the Red Sea.',credits:[['Edited in','Premiere Pro'],['Motion','After Effects']],url:BE+'258708521/Athena-Resort-Al-Arabia-Developments'},
{id:'slrp',films:['slrp-1'],title:'SLRP Ramen Bar',client:'DWS Interior Design',text:'From bare site to finished ramen bar in Dubai, for the interior company behind it.',credits:[['Edited in','Premiere Pro'],['Field','Architecture, visual effects']],url:BE+'257017559/DWS-SLRP-Ramen-Bar-Dubai'},
{id:'big5',films:['big5-1','big5-2','big5-3'],wide:1,title:'Big 5 Construct Saudi',client:'NTT AlTawakol',text:'Films for the NTT AlTawakol stand in Riyadh: a safety story, a Solis lighting product film and a project showcase.',credits:[['Edited in','Premiere Pro'],['Images','GPT Image'],['Video generation','Kling 3'],['Voiceover','ElevenLabs']],url:BE+'255172107/NTT-AlTawakol-BIG-5-Construct-Saudi-2026-Projects'},
{id:'lavanda',films:['lavanda-1','lavanda-2','lavanda-3'],title:'Lavanda Beach Resort',client:'Al Arabia Developments',text:'Vertical films for a beach resort on the Red Sea.',credits:[],url:BE+'257406693/Lavanda-Beach-Resort-Al-Arabia-Developments'},
{id:'monorail',films:['monorail-1'],wide:1,title:'Monorail cable trays',client:'NTT AlTawakol',text:'The AI sequences and 3D animation inside a film about the monorail project. The edit was shared with the team.',credits:[['Role','AI sequence designer, 3D animator'],['3D','Blender'],['Video generation','Google Flow'],['Compositing','After Effects']],url:BE+'249066477/TawakolNTT-Cable-Trays-Monorail-Project'},
{id:'mirdif',films:['mirdif-1','mirdif-2','mirdif-3','mirdif-4','mirdif-5'],title:'Mirdif café',client:'DWS Interior Design',text:'The finished café, shown through the space itself and through drawn figures moving in it.',credits:[],url:BE+'257016961/DWS-Mardif-Project'},
{id:'worldcup',films:['worldcup-1'],wide:1,title:'World Cup 2026 promo',client:'AI promo project',text:'A football promo made with generative tools: storyboard frames first, then image to video, then the edit.',credits:[['Storyboard','GPT Image 2, Nano Banana Pro 2'],['Video generation','Kling 3.0, Google Veo 3.1'],['Edited in','Premiere Pro']],url:BE+'252300497/FIFA-2026-World-Cup-Promo-(AI)'},
{id:'mark',films:['mark-1','mark-2','mark-3'],title:'Mark Resort',client:'Al Arabia Developments',text:'Vertical films, from drone shots over the resort to a presenter by the pool.',credits:[],url:BE+'258708005/Mark-Resort-Al-Arabia-Developments'},
{id:'office',films:['office-1'],title:'Jumeirah office',client:'DWS Interior Design',text:'A presenter-led walk through an office finishing project in Jumeirah.',credits:[],url:BE+'257017213/DWS-Jumeirah-Office'},
{id:'ntt30',title:'30 years of NTT AlTawakol',client:'NTT AlTawakol',text:'Anniversary poster: a monorail that turns from drawing into the real thing.',credits:[['Made in','Photoshop']],url:BE+'249066803/Tawakol-NTT-30th-Anniversary'},
{id:'marias',title:"Maria's Salon",client:'Social design',text:'Instagram post design for the salon’s opening.',credits:[],url:BE+'249067947/Marias-Salon-Opening-Instagram-Post-Design'},
{id:'apartment',films:['apartment-1'],title:'Jumeirah apartment',client:'DWS Interior Design',text:'A presenter-led site visit to an apartment fit-out while the work is still in progress.',credits:[],url:BE+'257017369/DWS-Jumeirah-Apartment-In-Progress'}
];
const CARDS={
'athena-talk':{p:'athena',films:['athena-1'],text:'A presenter walks through a resort in Hurghada, on the Red Sea.'},
'lavanda-talk':{p:'lavanda',films:['lavanda-1','lavanda-3'],text:'Presenter-led films for a beach resort on the Red Sea, in English and German.'},
'mark-talk':{p:'mark',films:['mark-1','mark-2'],text:'Presenter-led films in Arabic for a resort in Hurghada.'},
'mirdif-talk':{p:'mirdif',films:['mirdif-1'],text:'A presenter-led tour of the finished café.'},
'office':{p:'office'},'apartment':{p:'apartment'},
'athena-air':{p:'athena',films:['athena-2'],text:'The resort from above, from the building site to the finished design.'},
'lavanda-air':{p:'lavanda',films:['lavanda-2'],text:'Drone shots over a beach resort on the Red Sea.'},
'mark-air':{p:'mark',films:['mark-3'],text:'Drone shots over the resort and the streets around it.'},
'solis':{p:'big5',films:['big5-2'],title:'Solis lighting',text:'A product film for Solis lights, made for the NTT AlTawakol stand at Big 5 Construct Saudi in Riyadh.',credits:[['Edited in','Premiere Pro']]},
'showcase':{p:'big5',films:['big5-3'],title:'NTT project showcase',text:'The buildings and sites NTT AlTawakol has worked on, shown on its stand at Big 5 Construct Saudi in Riyadh.',credits:[['Edited in','Premiere Pro']]},
'slrp':{p:'slrp'},'avenue':{p:'avenue'},'smartvillage':{p:'smartvillage'},
'mirdif-motion':{p:'mirdif',films:['mirdif-2'],text:'A quick cut through the details of the finished café.'},
'big5':{p:'big5',films:['big5-1'],title:'Big 5 safety story',text:'A safety story for the NTT AlTawakol stand at Big 5 Construct Saudi in Riyadh.'},
'monorail':{p:'monorail'},
'mirdif-ai':{p:'mirdif',films:['mirdif-3','mirdif-4','mirdif-5'],title:'Mirdif café, drawn',text:'Drawn figures using the finished café.'},
'worldcup':{p:'worldcup'},'ntt30':{p:'ntt30'},'marias':{p:'marias',full:'marias-full'}};
/* title, line under it, cards, text colour ('w' is white) */
const GROUPS=[
['Talking head','Presenters on camera, with captions and cutaways',['athena-talk','lavanda-talk','mark-talk','mirdif-talk','office','apartment'],'w'],
['Real estate','Red Sea resorts, filmed to sell',['athena-air','lavanda-air','mark-air'],'w'],
['Motion and product','Motion graphics, products and interiors',['avenue','showcase','mirdif-motion','solis'],'w'],
['AI and 3D','Generated shots, 3D and drawn figures',['smartvillage','big5','monorail','slrp','mirdif-ai','worldcup'],'w'],
['Design','A poster and a social post',['ntt30','marias'],'w']
].map(g=>[g[0],g[1],g[2].filter(c=>!HIDE.includes(CARDS[c].p)),g[3]]);
