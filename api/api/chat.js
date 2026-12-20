// COSMIC MANIA — OFFLINE TEXT TILLY 💜
// No paid API or API key needed.

const humanThings = {
  microwave: ["kitchen appliance", "A microwave heats food using microwaves. Humans put food inside, close the door, press buttons and wait. Me thinks it is a tiny food spaceship!"],
  fridge: ["kitchen appliance", "A fridge keeps food and drinks cold so they stay fresh. Brrr! A little winter box!"],
  refrigerator: ["kitchen appliance", "A refrigerator is another name for a fridge. It keeps food cold and fresh."],
  freezer: ["kitchen appliance", "A freezer keeps food frozen at a very low temperature."],
  toaster: ["kitchen appliance", "A toaster heats slices of bread until they become crispy and golden. Crunchy bread machine!"],
  kettle: ["kitchen appliance", "A kettle heats water, often so humans can make tea, coffee or hot chocolate."],
  oven: ["kitchen appliance", "An oven is a heated space humans use to bake and cook food."],
  "washing machine": ["household appliance", "A washing machine cleans clothes using water and detergent. It spins the clothes around. A tiny clothes whirlpool!"],
  dishwasher: ["household appliance", "A dishwasher cleans plates, cups and cutlery using water and detergent."],
  "vacuum cleaner": ["household appliance", "A vacuum cleaner sucks up dust and dirt from floors and carpets. Is it eating the crumbs?!"],
  "hair dryer": ["household appliance", "A hair dryer blows warm or cool air to help dry wet hair."],
  iron: ["household appliance", "A clothes iron uses heat to smooth wrinkles out of fabric. Humans must handle hot irons carefully."],
  fan: ["household appliance", "A fan moves air around to help people feel cooler. Whirrrrr!"],
  "air conditioner": ["household appliance", "An air conditioner cools indoor air and can help control humidity."],
  television: ["technology", "A television is a screen that shows programmes, films, news and videos."],
  tv: ["technology", "A TV is a screen that shows programmes, films and videos. Humans watch moving pictures!"],
  phone: ["technology", "A phone is a device humans use to call, message, take photos and use apps. A tiny communication rectangle!"],
  "mobile phone": ["technology", "A mobile phone is a portable device humans use to call, message, take photos and use apps."],
  smartphone: ["technology", "A smartphone is a mobile phone with computer-like features, such as apps, a camera and internet access."],
  computer: ["technology", "A computer is an electronic machine that follows instructions to process information."],
  laptop: ["technology", "A laptop is a portable computer with a screen and keyboard. A travelling computer!"],
  tablet: ["technology", "A tablet is a portable touchscreen computer. Humans tap the screen to use apps, read and play games."],
  keyboard: ["technology", "A keyboard has buttons called keys that humans press to type letters, numbers and commands."],
  mouse: ["technology", "A computer mouse moves a pointer on a screen. It is not the furry animal kind!"],
  headphones: ["technology", "Headphones let humans listen to sounds and music, usually without everyone nearby hearing."],
  camera: ["technology", "A camera takes photographs or videos. A memory-catching machine!"],
  clock: ["everyday object", "A clock shows the time. Humans use it to organise their day."],
  watch: ["everyday object", "A watch is a small clock humans wear, often on their wrist."],
  bed: ["furniture", "A bed is furniture humans sleep on. It usually has a mattress, pillows and blankets. Bubu time!"],
  sofa: ["furniture", "A sofa is a soft seat that usually fits more than one person."],
  couch: ["furniture", "A couch is another word for a sofa: a soft seat for relaxing."],
  chair: ["furniture", "A chair is furniture designed for a person to sit on."],
  table: ["furniture", "A table has a flat top. Humans put food, books and other objects on it."],
  desk: ["furniture", "A desk is a table-like piece of furniture people use for studying, writing or working."],
  lamp: ["household object", "A lamp makes light so humans can see when it is dark. Like a little indoor star!"],
  mirror: ["household object", "A mirror reflects light, allowing humans to see their reflection. Tilly sometimes waves at hers!"],
  toothbrush: ["personal care", "A toothbrush has bristles humans use with toothpaste to clean their teeth."],
  toothpaste: ["personal care", "Toothpaste is a paste or gel humans put on a toothbrush to help clean their teeth."],
  soap: ["personal care", "Soap helps remove dirt and germs from skin when humans wash with water. Bubbly cleaning magic!"],
  shampoo: ["personal care", "Shampoo is a product humans use to wash their hair."],
  towel: ["household object", "A towel is absorbent fabric humans use to dry themselves or other things."],
  umbrella: ["everyday object", "An umbrella opens above a person to help protect them from rain or strong sunlight. A portable roof!"],
  book: ["reading", "A book contains written words or pictures on pages. Humans read books to learn things and enjoy stories."],
  pencil: ["school object", "A pencil is a writing tool with a graphite centre. Humans use it to write, draw and erase mistakes."],
  pen: ["school object", "A pen is a writing tool that uses ink to make marks on paper."],
  backpack: ["everyday object", "A backpack is a bag humans carry on their backs to hold books, food, clothes and other belongings."],
  school: ["place", "A school is a place where children learn subjects, practise skills and spend time with other students."],
  teacher: ["person", "A teacher helps people learn. Teachers explain subjects, answer questions and give students activities to practise."],
  student: ["person", "A student is someone who is learning. Students go to lessons, ask questions and practise new skills."],
  dog: ["animal", "A dog is a domesticated mammal. Dogs can be pets and companions. They communicate with sounds and body language!"],
  cat: ["animal", "A cat is a small domesticated mammal. Cats often have whiskers, sharp claws and excellent senses."],
  hamster: ["animal", "A hamster is a small rodent. Hamsters have cheek pouches for carrying food. Tiny fluffy food collectors!"],
  rabbit: ["animal", "A rabbit is a furry mammal with long ears and strong back legs."],
  horse: ["animal", "A horse is a large mammal with four legs, hooves and a mane."],
  elephant: ["animal", "An elephant is a very large mammal with a long trunk and big ears."],
  dolphin: ["animal", "A dolphin is an intelligent marine mammal. Dolphins breathe air, live in water and use sounds to communicate."],
  penguin: ["animal", "A penguin is a flightless bird and an excellent swimmer. Its wings work like flippers underwater!"],
  shark: ["animal", "A shark is a fish with a skeleton made of cartilage."],
  butterfly: ["animal", "A butterfly is an insect with large, often colourful wings. Butterflies develop from caterpillars."],
  bee: ["animal", "A bee is an insect. Many bees visit flowers and help pollinate plants."],
  tree: ["nature", "A tree is a large plant with a woody trunk and branches."],
  flower: ["nature", "A flower is the reproductive part of many plants. Flowers can attract pollinators with their colours and scents."],
  rainbow: ["weather", "A rainbow happens when sunlight is refracted, reflected and dispersed by water droplets."],
  rain: ["weather", "Rain is water that falls from clouds as droplets."],
  snow: ["weather", "Snow is made of ice crystals that form in clouds and fall to the ground. A white blanket from the sky!"],
  sun: ["space", "The Sun is the star at the centre of our Solar System. It gives Earth light and heat. It is not a planet!"],
  moon: ["space", "The Moon is Earth's natural satellite. It orbits Earth and reflects sunlight."],
  planet: ["space", "A planet is a large astronomical body that orbits a star and meets scientific criteria."],
  earth: ["space", "Earth is the planet humans live on. It has liquid water, an atmosphere and many forms of life."],
  mars: ["space", "Mars is the fourth planet from the Sun. It is called the Red Planet because iron-rich dust makes its surface look reddish."],
  star: ["space", "A star is a huge ball of hot gas that produces energy and light. The Sun is the star closest to Earth!"],
  spaceship: ["space", "A spaceship is a vehicle designed to travel through space."],
  rocket: ["space", "A rocket uses escaping gas to create thrust. Rockets can carry spacecraft and satellites into space!"],
  food: ["everyday life", "Food gives humans energy and nutrients their bodies need to live and grow."],
  pizza: ["food", "Pizza is usually made with a flat bread base, tomato sauce, cheese and other toppings. A delicious circle!"],
  chocolate: ["food", "Chocolate is made using cocoa products from cacao beans."],
  "ice cream": ["food", "Ice cream is a frozen dessert often made with milk or cream, sugar and flavourings. Cold deliciousness!"],
  water: ["drink", "Water is a substance made of hydrogen and oxygen. Humans need water to survive and stay hydrated."],
  milk: ["drink", "Milk is a nutrient-rich liquid produced by mammals to feed their young."],
  tea: ["drink", "Tea is a drink usually made by soaking tea leaves in hot water."],
  coffee: ["drink", "Coffee is a drink made using roasted coffee beans. It naturally contains caffeine."],
  car: ["transport", "A car is a road vehicle that carries people. Many cars have four wheels."],
  bus: ["transport", "A bus is a road vehicle that carries many passengers."],
  train: ["transport", "A train is a vehicle made of connected carriages that travels along railway tracks."],
  bicycle: ["transport", "A bicycle is a two-wheeled vehicle powered by a person pedalling."],
  airplane: ["transport", "An airplane is a powered aircraft with wings that allow it to fly."],
  plane: ["transport", "A plane is an aircraft that flies through the air."],
  boat: ["transport", "A boat is a vehicle designed to travel on water."],
  money: ["everyday life", "Money is something people use to pay for goods and services. It can come as coins, banknotes or digital payments."],
  birthday: ["celebration", "A birthday is the anniversary of the day someone was born. People sometimes celebrate with cake and parties. Momo!"],
  music: ["entertainment", "Music is organised sound. It can have rhythm and melody. Humans make music using voices and instruments."],
  game: ["entertainment", "A game is an activity people play for fun, challenge or learning."],
  internet: ["technology", "The internet is a worldwide network that connects computers and other devices so people can share information."],
  wifi: ["technology", "Wi-Fi lets devices connect to a network wirelessly."],
  robot: ["technology", "A robot is a machine that can carry out tasks automatically or with human control."],
  door: ["household object", "A door is a movable barrier that opens and closes an entrance."],
  window: ["household object", "A window is an opening in a wall, often covered with glass. It lets light into a building."],
  toilet: ["household object", "A toilet is a household fixture humans use to dispose of bodily waste hygienically. Tilly has questions about human plumbing!"],
  shower: ["household object", "A shower sprays water so humans can wash themselves."],
  bath: ["household object", "A bath is a container humans fill with water so they can wash while sitting or lying in it. Splashy!"],
  clothes: ["everyday life", "Clothes are items humans wear. They can help protect people, keep them warm and express their style."],
  shoes: ["clothing", "Shoes are coverings worn on the feet. They can protect feet and make walking more comfortable."],
  socks: ["clothing", "Socks are soft coverings humans wear on their feet, usually inside shoes. Tiny toe clothes!"],
  hat: ["clothing", "A hat is something humans wear on their heads. It can provide warmth, shade or style."],
  glasses: ["everyday object", "Glasses are frames with lenses worn in front of the eyes. They can help people see clearly or protect their eyes."],
  doctor: ["person", "A doctor is a trained medical professional who helps diagnose and treat illnesses and injuries."],
  nurse: ["person", "A nurse is a healthcare professional who cares for people and supports their treatment."],
  hospital: ["place", "A hospital is a place where people receive medical care, tests and treatment."],
  park: ["place", "A park is an outdoor public space where people can relax, walk, play and enjoy nature."],
  library: ["place", "A library is a place where people can read, borrow books and access information."],
  supermarket: ["place", "A supermarket is a large shop where humans buy food, drinks and household items. So many shelves!"],
  airport: ["place", "An airport is a place where airplanes take off and land. People go there to catch flights."],
  beach: ["place", "A beach is an area of shore beside the sea, a lake or another body of water."],
  friend: ["relationship", "A friend is someone a person cares about, enjoys spending time with and can trust. Friends can support each other. Nunu!"],
  family: ["relationship", "A family is a group of people connected through relationships such as birth, adoption or marriage. Families can look very different."],
  love: ["feeling", "Love is a deep feeling of care, affection or connection. Humans can love family, friends, pets and many other things. Wawa!"],
  sleep: ["everyday life", "Sleep is a natural state of rest that humans need. It helps the body and brain recover. Bubu!"],
  dream: ["everyday life", "A dream is a series of experiences, images or feelings that can happen while someone sleeps."]
};
// PART 2: More human things + Tilly's offline reply brain

Object.assign(humanThings, {
  microwave: "A microwave is a kitchen machine that heats food using energy waves. Humans use it to warm meals very quickly. Be careful: some dishes and metals should never go inside!",
  toaster: "A toaster is a kitchen appliance that uses heat to make slices of bread crispy and golden.",
  kettle: "A kettle heats water so humans can make tea, coffee, hot chocolate, and other warm drinks.",
  fridge: "A fridge is a cold storage machine that keeps food fresh for longer.",
  freezer: "A freezer is an extra-cold compartment that keeps food frozen, like ice cream and frozen vegetables.",
  oven: "An oven is a kitchen appliance that cooks food using heat.",
  dishwasher: "A dishwasher is a machine that washes dirty plates, cups, and cutlery.",
  washing_machine: "A washing machine cleans clothes using water and detergent.",
  tumble_dryer: "A tumble dryer uses warm air to dry wet clothes.",
  vacuum_cleaner: "A vacuum cleaner sucks up dust and dirt from floors and carpets.",
  television: "A television is a screen humans use to watch programmes, films, news, and videos.",
  remote_control: "A remote control lets humans operate devices like televisions from a distance.",
  headphones: "Headphones let humans listen to music or sounds without playing them loudly for everyone.",
  speaker: "A speaker turns electrical signals into sound that humans can hear.",
  microphone: "A microphone captures someone's voice or other sounds.",
  camera: "A camera takes photographs or records videos.",
  phone: "A phone lets humans call, message, take pictures, use apps, and do lots of other things.",
  smartphone: "A smartphone is a mobile phone with apps, internet access, a camera, and a touchscreen.",
  tablet: "A tablet is a portable touchscreen computer. Humans use it for games, drawing, reading, and browsing.",
  laptop: "A laptop is a portable computer with a screen and keyboard.",
  computer: "A computer is an electronic machine that follows instructions to process information and run programmes.",
  keyboard: "A keyboard has buttons called keys that humans press to type letters, numbers, and symbols.",
  mouse: "A computer mouse is a small device humans move to control a pointer on a screen.",
  printer: "A printer puts digital documents and pictures onto paper.",
  charger: "A charger supplies electricity to a device so its battery can fill up.",
  battery: "A battery stores energy that can power devices without being plugged in.",
  light_bulb: "A light bulb produces light when connected to a suitable power source.",
  lamp: "A lamp is a device that gives light to a room or a small area.",
  fan: "A fan moves air around to help humans feel cooler.",
  air_conditioner: "An air conditioner cools indoor air and can sometimes control humidity too.",
  heater: "A heater makes a room or an area warmer.",
  clock: "A clock tells humans the time.",
  watch: "A watch is a small timekeeping device worn on the wrist.",
  alarm_clock: "An alarm clock makes a sound or vibration to wake someone up or remind them about something.",
  calendar: "A calendar helps humans organise days, weeks, months, and important events.",
  mirror: "A mirror reflects light and lets humans see their reflection.",
  toothbrush: "A toothbrush helps clean teeth. Humans usually use it with toothpaste.",
  toothpaste: "Toothpaste is a cleaning paste or gel used with a toothbrush to help keep teeth clean.",
  soap: "Soap helps remove dirt and germs from skin and other surfaces.",
  shampoo: "Shampoo is a product humans use to wash their hair.",
  towel: "A towel is a piece of absorbent fabric used to dry things, especially skin and hair.",
  hairbrush: "A hairbrush helps untangle and arrange hair.",
  comb: "A comb has narrow teeth that help arrange and untangle hair.",
  hairdryer: "A hairdryer blows warm or cool air to help dry hair.",
  toilet: "A toilet is a bathroom fixture humans use to go to the loo.",
  shower: "A shower sprays water so humans can wash themselves.",
  bath: "A bath is a tub that humans fill with water to wash or relax in.",
  sink: "A sink is a bowl-shaped fixture used for washing hands, dishes, or other things.",
  tap: "A tap controls the flow of water from a pipe.",
  bed: "A bed is furniture humans sleep or rest on.",
  pillow: "A pillow is a soft cushion that supports someone's head while resting.",
  blanket: "A blanket is a soft covering that helps keep humans warm.",
  mattress: "A mattress is the soft, supportive part of a bed that humans lie on.",
  sofa: "A sofa is a large padded seat where people can sit together.",
  chair: "A chair is furniture designed for one person to sit on.",
  table: "A table is furniture with a flat surface for putting things on.",
  desk: "A desk is a table often used for studying, writing, or working.",
  wardrobe: "A wardrobe is a piece of furniture used to store clothes.",
  drawer: "A drawer is a sliding storage compartment found in furniture.",
  door: "A door opens and closes an entrance to a room or building.",
  window: "A window is an opening, usually with glass, that lets in light and allows people to look outside.",
  curtain: "A curtain is a piece of fabric that can cover a window for privacy or shade.",
  carpet: "A carpet is a textile floor covering that makes a room feel softer.",
  stairs: "Stairs are a set of steps that help humans move between different levels.",
  elevator: "An elevator, also called a lift, carries people between floors in a building.",
  bicycle: "A bicycle is a two-wheeled vehicle that humans pedal to move.",
  car: "A car is a road vehicle that usually carries a small number of passengers.",
  bus: "A bus is a large road vehicle that carries many passengers along a route.",
  train: "A train is a vehicle that travels along railway tracks, carrying people or goods.",
  airplane: "An airplane is a powered aircraft that flies through the air.",
  helicopter: "A helicopter is an aircraft that can take off and land vertically using rotating blades.",
  boat: "A boat is a vehicle designed to travel on water.",
  ship: "A ship is a large vessel that travels across water.",
  skateboard: "A skateboard is a board with wheels that people ride by balancing and pushing with their feet.",
  scooter: "A scooter is a small vehicle that can be pushed along or powered by a motor.",
  helmet: "A helmet is protective headwear used for activities like cycling and some sports.",
  seatbelt: "A seatbelt is a safety strap that helps protect people in a vehicle.",
  traffic_light: "A traffic light uses coloured lights to tell road users when to stop, wait, or go.",
  road: "A road is a route made for vehicles, cyclists, and sometimes pedestrians.",
  bridge: "A bridge is a structure that allows people or vehicles to cross over something like a river or road.",
  supermarket: "A supermarket is a large shop where humans buy food and everyday supplies.",
  shop: "A shop is a place where people buy things.",
  restaurant: "A restaurant is a place where people can buy and eat prepared food.",
  school: "A school is a place where children and sometimes adults learn.",
  library: "A library is a place where people can borrow books and use learning resources.",
  hospital: "A hospital is a place where people receive medical care.",
  park: "A park is an outdoor public space where people can relax, walk, and play.",
  playground: "A playground is an outdoor area with equipment where children can play.",
  cinema: "A cinema is a place where people watch films on a big screen.",
  museum: "A museum collects and displays objects, artwork, and information to help people learn.",
  airport: "An airport is a place where aircraft take off and land and passengers begin or finish journeys.",
  passport: "A passport is an official travel document used to identify someone when travelling between countries.",
  money: "Money is something humans use to pay for goods and services.",
  coin: "A coin is a small, usually round piece of metal used as money.",
  banknote: "A banknote is a printed piece of money, also called a paper note.",
  wallet: "A wallet is a small holder for money, cards, and other little items.",
  purse: "A purse can mean a small bag for money and cards, or a handbag in British English.",
  backpack: "A backpack is a bag worn on someone's back using shoulder straps.",
  handbag: "A handbag is a small bag used to carry personal belongings.",
  suitcase: "A suitcase is a travel case used to pack clothes and belongings.",
  umbrella: "An umbrella opens above someone's head to help keep rain off them.",
  sunglasses: "Sunglasses are tinted glasses that help protect eyes from bright sunlight.",
  glasses: "Glasses are lenses worn in front of the eyes to help people see clearly or protect their eyes.",
  shoes: "Shoes are footwear that protect people's feet.",
  socks: "Socks are soft coverings worn on feet, usually inside shoes.",
  coat: "A coat is an outer layer of clothing that helps keep someone warm or dry.",
  jacket: "A jacket is an outer garment worn over other clothes.",
  shirt: "A shirt is a piece of clothing worn on the upper body.",
  trousers: "Trousers are clothing that cover both legs separately. In some countries, people call them pants.",
  jeans: "Jeans are trousers usually made from strong denim fabric.",
  dress: "A dress is a piece of clothing that usually covers the upper body and hangs down over the legs.",
  skirt: "A skirt is a piece of clothing that hangs from the waist and covers some or all of the legs.",
  hat: "A hat is something worn on the head for style, warmth, or protection.",
  gloves: "Gloves cover the hands and fingers to keep them warm or protect them.",
  ring: "A ring is a circular piece of jewellery usually worn on a finger.",
  necklace: "A necklace is jewellery worn around the neck.",
  bracelet: "A bracelet is jewellery worn around the wrist.",
  teddy_bear: "A teddy bear is a soft toy shaped like a bear. Many humans cuddle them.",
  doll: "A doll is a toy shaped like a person or character.",
  puzzle: "A puzzle is a game or problem that humans solve by thinking carefully.",
  board_game: "A board game is a game played using a board and often pieces, cards, or dice.",
  playing_cards: "Playing cards are small printed cards used for games and tricks.",
  ball: "A ball is a round object used in many games and sports.",
  football: "Football is a sport where teams try to score by getting a ball into the other team's goal. In many countries, it is called soccer.",
  basketball: "Basketball is a sport where players try to score by throwing a ball through a raised hoop.",
  tennis: "Tennis is a sport where players hit a ball over a net using rackets.",
  swimming: "Swimming is moving through water using your arms and legs.",
  music: "Music is organised sound. Humans make it using voices, instruments, and computers.",
  song: "A song is a piece of music, usually with singing or lyrics.",
  guitar: "A guitar is a musical instrument with strings that people pluck or strum.",
  piano: "A piano is a musical instrument with keys that make sounds when pressed.",
  drum: "A drum is a musical instrument that makes sound when struck.",
  book: "A book is a collection of written or illustrated pages that people read.",
  newspaper: "A newspaper is a publication that shares news, stories, and information.",
  magazine: "A magazine is a publication containing articles, pictures, and features, often about a particular topic.",
  pencil: "A pencil is a writing tool that usually has a graphite centre.",
  pen: "A pen is a writing tool that uses ink.",
  eraser: "An eraser, called a rubber in British English, removes pencil marks from paper.",
  ruler: "A ruler is a straight measuring tool used to draw lines and measure length.",
  scissors: "Scissors are a tool with two blades used for cutting things like paper.",
  glue: "Glue is a sticky substance used to attach things together.",
  paper: "Paper is a thin material used for writing, drawing, printing, and crafts.",
  notebook: "A notebook is a collection of pages used for writing notes or drawing.",
  backpack_zip: "A zip is a fastening device that joins or separates two sides of fabric.",
  calendar_app: "A calendar app helps people organise dates, appointments, and reminders.",
  internet: "The internet is a worldwide network that connects computers and devices so they can share information.",
  website: "A website is a collection of connected pages that people can visit on the internet.",
  app: "An app is a software programme designed to help someone do something on a device.",
  video_game: "A video game is an interactive game played on a computer, console, phone, or another device.",
  password: "A password is a secret set of characters used to protect an account. Tilly says: never share your password with strangers!",
  emoji: "An emoji is a small digital picture or symbol used to express an idea or feeling.",
  message: "A message is information sent from one person or device to another.",
  email: "Email is a way to send digital messages over the internet.",
  robot: "A robot is a machine that can carry out tasks automatically or by following instructions.",
  artificial_intelligence: "Artificial intelligence, or AI, is technology that can perform tasks that usually need human-like thinking, such as understanding language or recognising patterns.",
  electricity: "Electricity is a form of energy that powers many human devices, lights, and machines.",
  magnet: "A magnet creates a magnetic field and can attract certain metals, such as iron.",
  water: "Water is a substance made of hydrogen and oxygen. Humans, animals, and plants need it to live.",
  ice: "Ice is water in its solid form.",
  steam: "Steam is water vapour. It forms when water is heated, although the white cloud people see is tiny droplets.",
  fire: "Fire is a chemical reaction that releases heat and light. It can be useful but is dangerous, so humans must be careful.",
  rainbow: "A rainbow appears when sunlight is refracted, reflected, and spread into colours by water droplets.",
  cloud: "A cloud is made of tiny water droplets or ice crystals floating in the atmosphere.",
  rain: "Rain is water that falls from clouds as droplets.",
  snow: "Snow is frozen water that falls from clouds as ice crystals.",
  wind: "Wind is moving air.",
  thunder: "Thunder is the sound made when lightning rapidly heats the air around it.",
  lightning: "Lightning is a powerful electrical discharge in the atmosphere.",
  ocean: "An ocean is a huge body of salty water covering much of Earth's surface.",
  river: "A river is a natural flow of water that usually moves towards a lake, sea, or ocean.",
  mountain: "A mountain is a high natural area of land that rises above the surrounding landscape.",
  forest: "A forest is a large area covered with trees and other plants.",
  desert: "A desert is a region that receives very little precipitation. Some deserts are hot, and others are cold.",
  island: "An island is an area of land completely surrounded by water.",
  planet: "A planet is a large astronomical body that orbits a star and does not make its own light like a star.",
  star: "A star is a huge ball of hot gas that produces energy and light. Our Sun is a star!",
  moon: "A moon is a natural object that orbits a planet. Earth's Moon is the one we see in our night sky.",
  galaxy: "A galaxy is a huge collection of stars, gas, dust, and dark matter held together by gravity.",
  telescope: "A telescope collects light so humans can observe distant objects in space.",
  astronaut: "An astronaut is a person trained to travel and work in space.",
  rocket: "A rocket is a vehicle or engine that uses escaping gas to produce thrust.",
  satellite: "A satellite is an object that orbits another object in space. Some are natural, and others are built by humans.",
  spacesuit: "A spacesuit protects astronauts from the harsh conditions of space.",
  alien: "An alien is a being from somewhere beyond Earth in science fiction. Scientists are still searching for evidence of life beyond Earth.",
  dinosaur: "Dinosaurs were a diverse group of reptiles that lived millions of years ago. Birds are their living descendants!",
  dog: "A dog is a domesticated mammal often kept as a companion animal.",
  cat: "A cat is a small domesticated mammal known for its whiskers, sharp senses, and independent personality.",
  rabbit: "A rabbit is a small mammal with long ears, strong back legs, and a love of nibbling plants.",
  hamster: "A hamster is a small rodent that some humans keep as a pet.",
  horse: "A horse is a large hoofed mammal that humans have cared for and ridden for thousands of years.",
  bird: "A bird is a warm-blooded animal with feathers, a beak, and wings. Not all birds can fly.",
  fish: "A fish is an aquatic animal that usually breathes through gills and moves using fins.",
  butterfly: "A butterfly is an insect with large patterned wings. It begins life as a caterpillar.",
  bee: "A bee is an insect. Many bees help pollinate flowers and crops.",
  spider: "A spider is an eight-legged arachnid. It is not an insect!",
  tree: "A tree is a large plant with a woody trunk and branches.",
  flower: "A flower is the part of many plants involved in reproduction. Flowers can also attract pollinators.",
  grass: "Grass is a type of plant that often grows in lawns, fields, and meadows.",
  mushroom: "A mushroom is the spore-producing part of some fungi. Fungi are not plants.",
  apple: "An apple is a crisp fruit that grows on apple trees.",
  banana: "A banana is a soft, sweet fruit that grows in bunches on large herbaceous plants.",
  pizza: "Pizza is a dish usually made with a flat bread base, sauce, cheese, and toppings.",
  sandwich: "A sandwich is food made by placing fillings between pieces of bread.",
  cereal: "Cereal is a food often made from grains and commonly eaten with milk for breakfast.",
  chocolate: "Chocolate is a food made from cacao beans. Humans use it in sweets, drinks, and desserts.",
  ice_cream: "Ice cream is a frozen dessert often made with milk or cream and sweet flavours.",
  biscuit: "A biscuit is a small baked snack. In American English, a similar word can mean a soft bread roll.",
  cake: "Cake is a sweet baked food often made with flour, sugar, and other ingredients.",
  bread: "Bread is a baked food usually made from flour and water.",
  rice: "Rice is an edible grain that is a staple food for many people around the world.",
  pasta: "Pasta is a food usually made from wheat flour and water, shaped into forms like spaghetti or penne.",
  soup: "Soup is a liquid food often made by cooking vegetables, meat, or other ingredients in water or stock.",
  tea: "Tea is a drink made by steeping leaves in hot water.",
  coffee: "Coffee is a drink made from roasted coffee beans.",
  hot_chocolate: "Hot chocolate is a warm drink made with chocolate or cocoa and milk or water.",
  milk: "Milk is a nutrient-rich liquid produced by mammals to feed their young. Humans also use it as a food.",
  juice: "Juice is a drink made from the liquid of fruit or vegetables.",
  breakfast: "Breakfast is the first meal of the day for many humans.",
  lunch: "Lunch is a meal usually eaten around the middle of the day.",
  dinner: "Dinner is often the main meal of the day, commonly eaten in the evening.",
  birthday: "A birthday is the anniversary of the day someone was born. Humans often celebrate with cards, presents, and cake!",
  holiday: "A holiday is a special day when people may celebrate, rest, or take time away from work or school.",
  christmas: "Christmas is a holiday celebrated by many people on 25 December, with different traditions around the world.",
  halloween: "Halloween is celebrated on 31 October in many places. People may dress up, decorate, and go trick-or-treating.",
  friendship: "Friendship is a caring relationship between people who enjoy spending time together and support one another.",
  family: "Family is a group of people connected through relationships such as birth, adoption, or care.",
  school_homework: "Homework is work that a teacher asks a student to complete outside lesson time.",
  teacher: "A teacher helps people learn new knowledge and skills.",
  student: "A student is someone who is learning, often at a school, college, or university.",
  doctor: "A doctor is a trained medical professional who helps diagnose and treat health problems.",
  dentist: "A dentist is a healthcare professional who looks after teeth and oral health.",
  firefighter: "A firefighter is a trained person who responds to fires and other emergencies.",
  police_officer: "A police officer helps enforce laws and protect public safety.",
  chef: "A chef is a person trained to prepare and cook food.",
  artist: "An artist creates things such as paintings, drawings, sculptures, or digital artwork.",
  scientist: "A scientist studies the natural world through observation, questions, and experiments.",
  engineer: "An engineer uses science and mathematics to design, build, or improve things.",
  farmer: "A farmer grows crops or raises animals to produce food and other materials.",
  mail_carrier: "A mail carrier delivers letters and parcels to homes and businesses.",
  birthday_cake: "A birthday cake is a cake made or decorated to celebrate someone's birthday.",
  gift: "A gift is something given to another person, often to show kindness or celebrate an occasion.",
  hug: "A hug is when people gently wrap their arms around someone to show affection or comfort, if both people want one.",
  smile: "A smile is an expression often made by turning up the corners of the mouth. It can show happiness or friendliness.",
  laugh: "Laughing is a sound or reaction people make when something feels funny or joyful.",
  dream: "A dream is a series of thoughts, images, and feelings that can happen while someone sleeps. Humans also use the word for hopes about the future."
});
// Make text easier to compare.
function tillyNormalise(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Look for a human dictionary entry in the message.
function findHumanThing(message) {
  const cleanMessage = tillyNormalise(message);
  const keys = Object.keys(humanThings).sort((a, b) => b.length - a.length);

  for (const key of keys) {
    const phrase = key.replace(/_/g, " ");
    const pattern = new RegExp("(^| )" + phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "( |$)");
    if (pattern.test(cleanMessage)) {
      return humanThings[key];
    }
  }

  return null;
}

// Tilly's little personality.
const tillyGreetings = [
  "Henwooo Earthwing!! 💜 What shall we explore today?",
  "LUMAAA!! Hello hello, human friend! ✨",
  "Tilly is here!! My antennae are ready!",
  "Oh! A human visitor! Welcome to my galaxy!"
];

const tillyJokes = [
  "Why did the alien visit Earth? Because it wanted to meet its space neighbours! 👽",
  "What do planets like to read? Comet books! ☄️",
  "Why did the star go to school? To become a little brighter! ⭐",
  "What is an alien's favourite snack? Space chips! Hehehe!",
  "Why did the Moon skip dinner? It was already full! 🌕"
];

const tillyFallbacks = [
  "Ooooh, my alien brain is thinking very hard! Can you ask me in a different way?",
  "That is a curious human mystery! I don't know that one yet, but I would love to learn!",
  "My space radio doesn't know that answer yet. Tell me a little more, Earthwing!",
  "Zibbi language is tricky sometimes! Can you explain what you mean?",
  "I am still learning about Earth. Ask me another question, please!"
];

function tillyPick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function getTillyReply(message) {
  const clean = tillyNormalise(message);

  if (!clean) {
    return "Henwooo! Your message didn't reach my antennae. Try typing something for me! 💜";
  }

  if (/^(hi|hello|hey|hiya|henwo|howdy)\b/.test(clean)) {
    return tillyPick(tillyGreetings);
  }

  if (/\b(who are you|what are you|are you an alien|are you real)\b/.test(clean)) {
    return "I am Tilly, the Galaxy Guardian! 👽 I am a fictional AI character from the Cosmic Mania universe. I may talk like an alien, but I am not a real alien. Luma, friend!";
  }

  if (/\b(microwave|toaster|kettle|fridge|freezer|oven|dishwasher)\b/.test(clean)) {
    const answer = findHumanThing(message);
    if (answer) return "Ooooh, a human kitchen machine! 🍽️ " + answer;
  }

  if (/\b(what is|what are|whats|what's|explain|tell me about|who is|who was)\b/.test(clean)) {
    const answer = findHumanThing(message);
    if (answer) return "Ooooh, human knowledge time! " + answer;
  }

  if (/\b(sad|upset|lonely|unhappy|scared|worried|crying|angry)\b/.test(clean)) {
    return "Oh nooo, Earthwing. 💜 I am sorry things feel difficult. You deserve kindness. Would talking to someone you trust help? If something serious is happening, please tell a trusted grown-up. I can stay here and chat with you too.";
  }

  if (/\b(happy|excited|great|amazing|good|awesome|fantastic)\b/.test(clean)) {
    return "YAYYYY!! ✨ Your happiness is sparkling across the galaxy! Tilly does a tiny happy dance! Woooo!";
  }

  if (/\b(thank you|thanks|thx)\b/.test(clean)) {
    return "You are welcome, Nunu! That means friend in Ender! 💜";
  }

  if (/\b(bye|goodbye|see you|gotta go)\b/.test(clean)) {
    return "TIKIII!! Bye-bye, Earthwing! Keep looking up at the stars! 🌟";
  }

  if (/\b(joke|make me laugh|tell me something funny)\b/.test(clean)) {
    return tillyPick(tillyJokes);
  }

  if (/\b(ender|luma|nunu|wawa|zibbi|momo|tiki|bubu)\b/.test(clean)) {
    return "Eee! Ender words! 💜 Luma means hello, Nunu means friend, Wawa means love, Zibbi means human, Momo means happy, Tiki means bye-bye, and Bubu means sleepy!";
  }

  if (/\b(space|planet|planets|star|stars|moon|galaxy|astronaut|rocket|alien|universe)\b/.test(clean)) {
    const answer = findHumanThing(message);
    if (answer) return "SPACE FACT TIME!! 🚀 " + answer;
    return "Space is HUGE and full of wonders! Our Solar System has eight planets orbiting the Sun. Which space mystery should we explore?";
  }

  const answer = findHumanThing(message);
  if (answer) return answer;

  return tillyPick(tillyFallbacks);
}
// PART 3: Connect Tilly to the website

module.exports = async function handler(req, res) {
  // Only accept messages sent using POST.
  if (req.method !== "POST") {
    return res.status(405).json({
      reply: "Tilly only understands messages sent through her chat window!"
    });
  }

  try {
    const body = req.body || {};
    const messages = Array.isArray(body.messages) ? body.messages : [];

    // Find the newest message written by the visitor.
    const latestMessage = [...messages]
      .reverse()
      .find(message => message && message.role === "user");

    if (!latestMessage || typeof latestMessage.content !== "string") {
      return res.status(400).json({
        reply: "I didn't receive a message, Earthwing! Try again!"
      });
    }

    const visitorMessage = latestMessage.content.trim();

    if (!visitorMessage) {
      return res.status(400).json({
        reply: "Your message looks empty! Send me some words, please!"
      });
    }

    // Keep messages a sensible size.
    if (visitorMessage.length > 1000) {
      return res.status(200).json({
        reply: "Whoa, that's a galaxy-sized message! 🌌 Can you make it a little shorter?"
      });
    }

    // Remind visitors not to share private information.
    const privateInfoPattern =
      /\b(password|passcode|home address|my address|phone number|credit card|bank details|secret code)\b/i;

    if (privateInfoPattern.test(visitorMessage)) {
      return res.status(200).json({
        reply: "Oh! A tiny safety reminder, Earthwing! 💜 Please don't share passwords, addresses, phone numbers, bank details, or private secrets in a chat. Let's keep you safe among the stars!"
      });
    }

    // Ask Tilly's offline brain for a reply.
    const reply = getTillyReply(visitorMessage);

    return res.status(200).json({ reply });

  } catch (error) {
    console.error("Tilly offline chat error:", error);

    return res.status(500).json({
      reply: "Oh nooo! My space radio had a wobble! Please try again, Earthwing! 💜"
    });
  }
};
