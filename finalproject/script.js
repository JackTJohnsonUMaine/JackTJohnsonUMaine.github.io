// Added an array of animal names
// Wrote descriptions
const animals = [
    // Mammals
    { name: "American Black Bear", scientificName: "Ursus americanus", category: "mammal", description: "American black bears live in forests, swamps, and mountainous areas throughout New England. They are omnivores that eat berries, nuts, insects, fish, and occasionally small mammals.", image: "images-finalproject/finalproject-americanblackbear.jpg" },
    { name: "Bobcat", scientificName: "Lynx rufus", category: "mammal", description: "Bobcats inhabit forests, wetlands, and rocky areas, usually preferring places with dense vegetation for cover. They are carnivores that primarily hunt rabbits, rodents, birds, and other small animals.", image: "images-finalproject/finalproject-bobcat.jpg" },
    { name: "Moose", scientificName: "Alces alces", category: "mammal", description: "Moose live in forests and wetlands, especially in areas with lakes, ponds, and abundant vegetation. They eat leaves, twigs, bark, and aquatic plants.", image: "images-finalproject/finalproject-moose.jpg" },
    { name: "Red Fox", scientificName: "Vulpes vulpes", category: "mammal", description: "Red foxes inhabit forests, fields, grasslands, and the edges of residential areas. They are omnivores that eat small mammals, birds, insects, fruits, and berries.", image: "images-finalproject/finalproject-redfox.jpg" },
    { name: "White-Tailed Deer", scientificName: "Odocoileus virginianus", category: "mammal", description: "White-tailed deer live in forests, meadows, and woodland edges throughout New England. They are herbivores that eat grasses, leaves, buds, twigs, and other vegetation.", image: "images-finalproject/finalproject-whitetaileddeer.jpg" },

    // Birds
    { name: "Black-Capped Chickadee", scientificName: "Poecile atricapillus", category: "bird", description: "Black-capped chickadees inhabit forests, woodlands, and suburban areas with plenty of trees. They eat insects, spiders, seeds, berries, and occasionally small fruits.", image: "images-finalproject/finalproject-blackcappedchickadee.jpg" },
    { name: "Blue Jay", scientificName: "Cyanocitta cristata", category: "bird", description: "Blue jays live in deciduous and mixed forests, as well as parks and residential neighborhoods. They eat acorns, nuts, seeds, insects, berries, and occasionally eggs or small animals.", image: "images-finalproject/finalproject-bluejay.jpg" },
    { name: "Mourning Dove", scientificName: "Zenaida macroura", category: "bird", description: "Mourning doves inhabit open woodlands, fields, grasslands, and suburban areas. They primarily eat seeds from grasses, weeds, and cultivated plants.", image: "images-finalproject/finalproject-mourningdove.jpg" },
    { name: "Northern Cardinal", scientificName: "Cardinalis cardinalis", category: "bird", description: "Northern cardinals live in woodland edges, thickets, gardens, and areas with dense shrubs. They eat seeds, berries, fruits, and insects.", image: "images-finalproject/finalproject-northerncardinal.jpg" },
    { name: "Pileated Woodpecker", scientificName: "Dryocopus pileatus", category: "bird", description: "Pileated woodpeckers inhabit mature forests with large trees that provide nesting sites and food. They primarily eat carpenter ants, beetle larvae, termites, and other insects found in wood.", image: "images-finalproject/finalproject-pileatedwoodpecker.jpg" },

    // Reptiles
    { name: "Common Five-Lined Skink", scientificName: "Plestiodon fasciatus", category: "reptile", description: "Common five-lined skinks live in wooded areas with fallen logs, rocks, and other places to hide. They eat insects, spiders, worms, and other small invertebrates.", image: "images-finalproject/finalproject-skink.jpg" },
    { name: "Common Gartersnake", scientificName: "Thamnophis sirtalis", category: "reptile", description: "Common gartersnakes inhabit forests, meadows, wetlands, and areas near ponds and streams. They eat earthworms, slugs, amphibians, fish, and small rodents.", image: "images-finalproject/finalproject-gartersnake.jpg" },
    { name: "Common Snapping Turtle", scientificName: "Chelydra serpentina", category: "reptile", description: "Common snapping turtles live in freshwater habitats such as ponds, lakes, rivers, and marshes with muddy bottoms. They are omnivores that eat fish, frogs, insects, aquatic plants, and other small animals.", image: "images-finalproject/finalproject-snappingturtle.jpg" },
    { name: "Common Watersnake", scientificName: "Nerodia sipedon", category: "reptile", description: "Common watersnakes are found near freshwater habitats, including rivers, lakes, ponds, and wetlands. They primarily eat fish and amphibians, including frogs and salamanders.", image: "images-finalproject/finalproject-watersnake.jpg" },
    { name: "Painted Turtle", scientificName: "Chrysemys picta", category: "reptile", description: "Painted turtles inhabit freshwater ponds, lakes, marshes, and slow-moving streams with plenty of basking spots. They are omnivores that eat aquatic plants, algae, insects, crustaceans, and small fish.", image: "images-finalproject/finalproject-paintedturtle.jpg" },

    // Amphibians
    { name: "American Toad", scientificName: "Anaxyrus americanus", category: "amphibian", description: "American toads live in forests, fields, gardens, and other areas with moist soil and nearby water for breeding. They eat insects, spiders, worms, slugs, and other small invertebrates.", image: "images-finalproject/finalproject-toad.jpg" },
    { name: "Eastern Newt", scientificName: "Notophthalmus viridescens", category: "amphibian", description: "Eastern newts inhabit freshwater ponds, marshes, and wooded areas, often moving between aquatic and terrestrial environments during their life cycle. They eat insects, worms, small crustaceans, and other aquatic invertebrates.", image: "images-finalproject/finalproject-newt.jpg" },
    { name: "Eastern Red-Backed Salamander", scientificName: "Plethodon cinereus", category: "amphibian", description: "Eastern red-backed salamanders live in moist forests, often hiding beneath rocks, logs, and leaf litter. They eat small invertebrates such as mites, ants, spiders, and springtails.", image: "images-finalproject/finalproject-redbackedsalamander.jpg" },
    { name: "Green Frog", scientificName: "Lithobates clamitans", category: "amphibian", description: "Green frogs inhabit freshwater environments such as ponds, lakes, marshes, and slow-moving streams. They eat insects, spiders, worms, small fish, and other small animals.", image: "images-finalproject/finalproject-greenfrog.jpg" },
    { name: "Spotted Salamander", scientificName: "Ambystoma maculatum", category: "amphibian", description: "Spotted salamanders live in moist forests, spending much of their time underground or beneath logs and leaf litter. They eat worms, insects, slugs, spiders, and other small invertebrates.", image: "images-finalproject/finalproject-spottedsalamander.jpg" },

    // Fish
    { name: "Alewife", scientificName: "Alosa pseudoharengus", category: "fish", description: "Alewives live in coastal waters and migrate into freshwater rivers and lakes to reproduce. They feed mainly on plankton, including tiny crustaceans and other microscopic organisms.", image: "images-finalproject/finalproject-alewife.jpg" },
    { name: "Atlantic Salmon", scientificName: "Salmo salar", category: "fish", description: "Atlantic salmon spend part of their lives in the ocean but return to freshwater rivers and streams to reproduce. They eat insects, crustaceans, and smaller fish.", image: "images-finalproject/finalproject-atlanticsalmon.jpg" },
    { name: "Brook Trout", scientificName: "Salvelinus fontinalis", category: "fish", description: "Brook trout inhabit cold, clear freshwater streams, rivers, and lakes, especially those with rocky bottoms and plenty of oxygen. They eat aquatic insects, crustaceans, worms, and smaller fish.", image: "images-finalproject/finalproject-brooktrout.jpg" },
    { name: "Chain Pickerel", scientificName: "Esox niger", category: "fish", description: "Chain pickerel live in freshwater lakes, ponds, rivers, and wetlands with abundant aquatic vegetation. They are predators that eat fish, frogs, insects, and occasionally small mammals.", image: "images-finalproject/finalproject-chainpickerel.jpg" },
    { name: "Lake Trout", scientificName: "Salvelinus namaycush", category: "fish", description: "Lake trout inhabit deep, cold freshwater lakes, where they often stay in cooler water below the surface. They primarily eat smaller fish, crustaceans, and aquatic insects.", image: "images-finalproject/finalproject-laketrout.jpg" },

    // Invertebrates
    { name: "American Giant Millipede", scientificName: "Narceus americanus", category: "invertebrate", description: "American giant millipedes live in moist forests, where they hide beneath logs, rocks, and decaying leaves. They feed on decaying plant material, including dead leaves and rotting wood.", image: "images-finalproject/finalproject-millipede.jpg" },
    { name: "Black Carpenter Ant", scientificName: "Camponotus pennsylvanicus", category: "invertebrate", description: "Black carpenter ants commonly nest in dead or decaying wood in forests, yards, and wooded areas. They eat insects, honeydew produced by aphids, and sugary or protein-rich foods.", image: "images-finalproject/finalproject-ant.jpg" },
    { name: "Meadow Slug", scientificName: "Deroceras laeve", category: "invertebrate", description: "Meadow slugs inhabit moist environments such as gardens, fields, forests, and damp grasslands. They feed on decaying plant material, fungi, algae, and living vegetation.", image: "images-finalproject/finalproject-slug.jpg" },
    { name: "Oval Ambersnail", scientificName: "Novisuccinea ovalis", category: "invertebrate", description: "Oval ambersnails live in moist habitats such as wetlands, marshes, and areas near ponds and streams. They eat algae, fungi, decaying vegetation, and other plant material.", image: "images-finalproject/finalproject-snail.jpg" },
    { name: "Potter's Grass Spider", scientificName: "Aglenopsis potteri", category: "invertebrate", description: "Potter's grass spiders live among grasses and low vegetation in fields, meadows, and other open habitats. They are predators that catch and eat insects and other small arthropods.", image: "images-finalproject/finalproject-spider.jpg" }
];

const numberedList = document.querySelector('.numbered-list');
const filterForm = document.querySelector('#animal-filter');

animals.forEach((animal, index) => {
    const item = document.createElement('li');

    item.dataset.category = animal.category;

    const typeLabel = document.createElement('span');
    typeLabel.className = 'animal-type';
    typeLabel.textContent = animal.category.charAt(0).toUpperCase() + animal.category.slice(1);

    const imageGroup = document.createElement('div');
    imageGroup.className = 'image-group';

    const topLabel = document.createElement('div');
    topLabel.className = 'top-label';

    const numberLabel = document.createElement('span');
    numberLabel.className = 'item-number';
    numberLabel.textContent = String(index + 1).padStart(3, '0');

    const animalName = document.createElement('span');
    animalName.className = 'animal-name';

    const commonName = document.createElement('strong');
    commonName.textContent = animal.name;

    const scientificName = document.createElement('em');
    scientificName.className = 'scientific-name';
    scientificName.textContent = `(${animal.scientificName})`;

    animalName.append(commonName, ' ', scientificName);
    topLabel.append(numberLabel, animalName);

    const image = document.createElement('img');
    image.className = 'square-image';
    image.src = animal.image;
    image.alt = animal.name;

    imageGroup.append(topLabel, image);

    const text = document.createElement('p');
    text.textContent = animal.description;

    item.append(typeLabel, imageGroup, text);
    numberedList.append(item);
});

const showAllCheckbox = filterForm.querySelector('input[name="show-all"]');
const categoryCheckboxes = [...filterForm.querySelectorAll('input[name="category"]')];

function applyFilters() {
    const selectedCategories = categoryCheckboxes
        .filter(checkbox => checkbox.checked)
        .map(checkbox => checkbox.value);

    const showAll = showAllCheckbox.checked;

    document.querySelectorAll('.numbered-list li').forEach(item => {
        const matchesCategory = selectedCategories.includes(item.dataset.category);

        item.hidden = !showAll && !matchesCategory;
    });
}

filterForm.addEventListener('change', (event) => {
    if (event.target === showAllCheckbox && showAllCheckbox.checked) {
        categoryCheckboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
    } else if (event.target.matches('input[name="category"]') && event.target.checked) {
        showAllCheckbox.checked = false;
    }

    applyFilters();
});

filterForm.addEventListener('reset', () => {
    showAllCheckbox.checked = true;

    categoryCheckboxes.forEach(checkbox => {
        checkbox.checked = false;
    });

    applyFilters();
});

applyFilters();
