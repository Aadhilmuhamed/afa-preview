// Demo values. Replace with verified business information before publishing.
export const site = {
 name:"AFA Construction", url:"https://aadhilmuhamed.github.io/afa-preview", phone:"", whatsapp:"", email:"",
 address:"Sri Lanka", hours:"Mon–Sat · 8 am–5 pm", socials:[] as {label:string,url:string}[],
 mapEmbed:"", stats:[["120","Projects"],["96","Families"],["8","Districts"],["12","Years"]],
 prices:{Basic:[8500,10500], Standard:[11000,14500], Premium:[15500,21000]} as Record<string,number[]>,
 frames:false, // Enable after running scripts/extract-frames.sh
}
export const districts=["Colombo","Gampaha","Kandy","Galle","Kurunegala","Batticaloa","Trincomalee","Ampara"]
export const chapters=[
 ["Site","Every dream starts as an empty plot.","Site survey","Levels & orientation"],
 ["Foundation","Foundation: engineered for Sri Lankan soil and monsoon.","Groundworks","Reinforced concrete"],
 ["Structure","Structure: bold lines, strong bones.","Two storeys","Concrete & masonry"],
 ["Facade","Glass, timber and light: your facade takes shape.","Exterior","Teak & full-height glass"],
 ["Car park","Arrive home. Covered parking for the whole family.","Car porch","360 sq ft · Covered"],
 ["Hall","Step into a hall made for family evenings.","Living hall","420 sq ft · Double height"],
 ["Dining","Dine under warm light, with the garden beside you.","Dining room","260 sq ft · Eight seats"]
]
export const services=[
 ["New House Construction","From setting out the first walls to the final inspection, we coordinate trades and materials around your plans.",4],
 ["Renovation and Extensions","Rework an existing layout, add a room or extend your living space onto a shaded veranda.",9],
 ["Roofing","Choose a roof profile, insulation and drainage suited to your site and the monsoon.",8],
 ["Interior Finishing","Coordinate joinery, lighting, flooring and paint around the way you live.",6],
 ["Landscaping and Lawns","Connect the house to the garden with planting, drainage and stone paths.",7],
 ["Boundary Walls and Gates","Plan secure entrances with clear sight lines, lighting and room for vehicles.",5],
 ["Commercial Building","Plan flexible workplaces and customer spaces with access and services in mind.",2],
 ["Estimation and Planning","Compare material choices using a measured bill of quantities and a staged work schedule.",1]
] as const
export const processSteps=[
 ["Site visit","Walk the land and check access, levels, sun and drainage."],["Design & BOQ","Agree on drawings, finishes and a detailed bill of quantities."],["Approvals","Coordinate the documents for your local council or UDA submission."],["Construction","Review progress and inspect work at each agreed milestone."],["Handover","Walk through the completed building and close out the snag list."],["After-service","Arrange follow-up visits and review maintenance needs."]
]
export const floors=[
 ["Ground",["Living hall","420"],["Dining","260"],["Kitchen","200"],["Car porch","360"]],
 ["First",["Main suite","380"],["Bedroom 2","220"],["Bedroom 3","220"],["Gallery","140"]],
 ["Roof",["Open terrace","520"],["Pavilion","240"],["Planting","160"],["Stair lobby","80"]]
] as const
// TODO replace illustrative renders, comparisons and sample reviews with approved material.
export const projects=[
 ["The courtyard villa","Houses",9],["Arrival court","Renovations",5],["Garden & pool","Landscaping",8],["Timber dining pavilion","Commercial",7],["Double-height hall","Houses",6]
] as const
export const reviews=[
 ["We wanted the children to play outside while we cooked. Now we can see the whole garden from the kitchen.","Nimali Perera","Kandy"],
 ["The estimate showed exactly what we could change to keep the veranda in our budget.","Arun Selvan","Trincomalee"],
 ["Our favourite part is the shaded entrance. Even in heavy rain we can unload the car in comfort.","Ishara Silva","Galle"]
]
export const faq=[
 ["What should I bring to a site visit?","Bring any survey plan, deed details and drawings you have. Tell us the land area in perches and your target budget."],
 ["Can you help with permits?","We can help prepare a submission checklist and coordinate drawings with your design team. Requirements vary by site."],
 ["How are payments scheduled?","We agree on a schedule tied to work milestones before construction begins."],
 ["How long will the build take?","The programme depends on floor area, access, approvals and finishes. We prepare a timeline once we know the scope."],
 ["Can work continue during the monsoon?","We plan weather-sensitive work around forecasts and move to sheltered tasks where possible."]
]
