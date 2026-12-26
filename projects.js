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
{id:'origin',films:['origin-1'],wide:1,title:'The Origin of Anunnaki',client:'YouTube documentary',text:'A documentary about the Anunnaki, told with AI-generated scenes.',credits:[['Edited in','Premiere Pro'],['Video generation','Runway']],url:BE+'252301529/The-Origin-of-Anunnaki-(AI-Youtube-Documentary)'},
{id:'decoding',films:['decoding-1'],wide:1,title:'Decoding the Anunnaki',client:'YouTube documentary',text:'A long documentary about the Anunnaki, built from AI scenes and archive images.',credits:[['Edited in','Premiere Pro'],['Video generation','Runway']],url:BE+'252400835/Decoding-The-Anunnaki-(AI-Youtube-Docuemntary)'},
{id:'ahram',films:['ahram-1'],wide:1,title:'Al Ahram conference film',client:'Al Ahram',text:'A presentation film made for an Al Ahram conference.',credits:[['Edited in','Premiere Pro'],['Motion','After Effects']],url:BE+'244309023/Al-Ahram-Conference-Presentation-Video'},
{id:'nasa',films:['nasa-1'],wide:1,title:'Solar flares',client:'NASA Space Apps Cairo',text:'A short science film about the solar flares of May 2024, with 3D.',credits:[],url:BE+'212075723/NASA-Spaces-Apps-Cairo-May-2024-Solar-Flares-(3D)'},
{id:'marquee',films:['marquee-1'],wide:1,title:'Shababeek',client:'Marquee Developments',text:'A film from the land where the Shababeek residence will stand.',credits:[['Edited in','Premiere Pro'],['Motion','After Effects']],url:BE+'236345669/Marque-Developments-Shababek'},
{id:'vigor',films:['vigor-1'],wide:1,title:'Vigor, New Capital',client:'Baron Developments',text:'A construction update from the air, with the site before and now.',credits:[['Edited in','Premiere Pro'],['Motion','After Effects']],url:BE+'236345675/Baron-Developments-Vigor-New-Capital'},
{id:'skymall',films:['skymall-1'],wide:1,title:'Sky Mall',client:'Baron Developments',text:'A construction update from inside the mall as it goes up.',credits:[['Edited in','Premiere Pro'],['Motion','After Effects']],url:BE+'236345645/Baron-Developments-Real-Estate-Sky-Mall'},
{id:'kis',films:['kis-1'],wide:1,title:'KIS School',client:'Baron Developments',text:'A construction update on a school building.',credits:[['Edited in','Premiere Pro'],['Motion','After Effects']],url:BE+'236345593/Baron-Developments-Real-Estate-KIS-School'},
{id:'horus',films:['horus-2','horus-7','horus-6','horus-4'],title:'Horus reels campaign',client:'Horus Developments',text:'Presenter reels with captions, graphics and cutaways.',credits:[],url:BE+'235955891/Horus-Developments-Reels-Campaign'},
{id:'centro',films:['centro-1'],title:'Centro Zayed',client:'The Avenue Properties',text:'A presenter introduces a commercial project in Sheikh Zayed.',credits:[],url:BE+'228001507/Avenue-Properties-Centro-Zayed-Reel'},
{id:'boost',films:['boost-1'],title:'Boost Your Brand',client:'Avenue Advertising',text:'A short motion graphics reel for the agency.',credits:[],url:BE+'228002885/Avenue-Advertising-Boost-Your-Brand-Mini-Reel'},
{id:'ag',films:['ag-1','ag-2','ag-3'],title:'Castle Mall motion reels',client:'AG Developments',text:'Short motion design reels for a shopping mall.',credits:[],url:BE+'249067781/AG-Developments-Social-Media-Motion-Design-Reels'},
{id:'cofund',films:['cofund-1'],wide:1,title:'Co-Fund motion film',client:'Mediterranean Youth Foundation',text:'An animated explainer with drawn scenes.',credits:[],url:BE+'212732465/Mediterranean-University-Co-Fund-Motion'},
{id:'jewel',films:['jewel-1'],title:'Alhassan Raouf jewelry',client:'Alhassan Raouf',text:'An AI jewelry reel in black and white.',credits:[['Studio','Avenue Advertising']],url:BE+'228000781/ALHASSAN-RAOUF-Jewelry-AI-Reel'},
{id:'tradeline',films:['tradeline-1'],wide:1,title:'Tradeline 3D commercial',client:'Tradeline',text:'A 3D commercial for Apple products.',credits:[],url:BE+'200445779/3D-Commercial-For-TradelineApple-Products'},
{id:'smartvillage',films:['smartvillage-1'],wide:1,title:'Smart Village conference',client:'NARA Studios',studio:1,text:'A film for the Smart Village conference centre in Sheikh Zayed. I started from the 3D locations and made the full film from them: AI scenes, characters, music and the edit.',credits:[['Role','Full film: AI scenes, characters, music, edit']],url:BE+'260510787/Smart-Village-Conference-Centre-AI-Architectural-Film'},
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
'origin':{p:'origin'},'decoding':{p:'decoding'},'ahram':{p:'ahram'},'nasa':{p:'nasa'},'marquee':{p:'marquee'},'vigor':{p:'vigor'},'skymall':{p:'skymall'},'kis':{p:'kis'},'horus':{p:'horus'},'centro':{p:'centro'},'boost':{p:'boost'},'ag':{p:'ag'},'cofund':{p:'cofund'},'jewel':{p:'jewel'},'tradeline':{p:'tradeline'},'slrp':{p:'slrp'},'avenue':{p:'avenue'},'smartvillage':{p:'smartvillage'},
'mirdif-motion':{p:'mirdif',films:['mirdif-2'],text:'A quick cut through the details of the finished café.'},
'big5':{p:'big5',films:['big5-1'],title:'Big 5 safety story',text:'A safety story for the NTT AlTawakol stand at Big 5 Construct Saudi in Riyadh.'},
'monorail':{p:'monorail'},
'mirdif-ai':{p:'mirdif',films:['mirdif-3','mirdif-4','mirdif-5'],title:'Mirdif café, drawn',text:'Drawn figures using the finished café.'},
'worldcup':{p:'worldcup'}};
/* title, line under it, cards, text colour ('w' is white) */
const GROUPS=[
['Talking head','Presenters on camera, with captions and cutaways',['athena-talk','horus','lavanda-talk','centro','mark-talk','mirdif-talk','office','apartment'],'w'],
['Real estate','Resorts, homes and buildings, from the site to the sale',['athena-air','lavanda-air','mark-air','vigor','skymall','marquee','kis'],'w'],
['Motion and product','Motion graphics, products and interiors',['avenue','boost','ag','showcase','mirdif-motion','cofund','solis'],'w'],
['AI and 3D','Generated shots, 3D and drawn figures',['smartvillage','jewel','big5','monorail','worldcup','slrp','tradeline','mirdif-ai'],'w'],
['Documentary','Long stories, told with AI scenes, archive and 3D',['origin','decoding','ahram','nasa'],'w']
].map(g=>[g[0],g[1],g[2].filter(c=>!HIDE.includes(CARDS[c].p)),g[3]]);
