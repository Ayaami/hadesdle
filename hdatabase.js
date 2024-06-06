const db = JSON.parse('{ ' +
'"chars": [ ' +
    '{"name": "Hades", "gender": "Male", "affiliation": "House of Hades", "relation": "Parent", "game": ["1","2"], "status": "God"}, ' +
    '{"name": "Zagreus", "gender": "Male", "affiliation": "House of Hades", "relation": "Self", "game": ["1"], "status": "God"}, ' +
    '{"name": "Melinoë", "gender": "Female", "affiliation": "Silver Sisters", "relation": "Self", "game": ["2"], "status": "God"}, ' +
    '{"name": "Hecate", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "status": "God"}, ' +
    '{"name": "Moros", "gender": "Male", "affiliation": "", "relation": "None", "game": ["2"], "status": "Child of Nyx"}, ' +
    '{"name": "Apollo", "gender": "Male", "affiliation": "", "relation": "Cousin", "game": ["2"], "status": "God"}, ' +
    '{"name": "Nemesis", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "status": "Child of Nyx"}, ' +
    '{"name": "Dora", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "status": "Shade"}, ' +
    '{"name": "Chronos", "gender": "Male", "affiliation": "", "relation": "Grandparent", "game": ["2"], "status": "Titan"}, ' +
    '{"name": "Odysseus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["2"], "status": "Human"}, ' +
    '{"name": "Hestia", "gender": "Female", "affiliation": "", "relation": "Great Aunt", "game": ["2"], "status": "God"}, ' +
    '{"name": "Hephaestus", "gender": "Male", "affiliation": "", "relation": "Cousin", "game": ["2"], "status": "God"}, ' +
    '{"name": "Selene", "gender": "Female", "affiliation": "", "relation": "Great Aunt", "game": ["2"], "status": "God"}, ' +
    '{"name": "Arachne", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "status": "Spider"}, ' +
    '{"name": "Eris", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "status": "Child of Nyx"}, ' +
    '{"name": "Narcissus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["2"], "status": "Human"}, ' +
    '{"name": "Scylla", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "status": "Siren"}, ' +
    '{"name": "Hera", "gender": "Female", "affiliation": "", "relation": "Great Aunt", "game": ["2"], "status": "God"}, ' +
    '{"name": "Circe", "gender": "Female", "affiliation": "", "relation": "Cousin", "game": ["2"], "status": "Witch"}, ' +
    '{"name": "Heracles", "gender": "Male", "affiliation": "", "relation": "None", "game": ["2"], "status": "Demi-God"}, ' +
    '{"name": "Medea", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "status": "Witch"}, ' +
    '{"name": "Polyphemus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["2"], "status": "Cyclops"}, ' +
    '{"name": "Icarus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["2"], "status": "Human"}, ' +
    '{"name": "Skelly", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1","2"], "status": "Skeleton"}, ' +
    '{"name": "Echo", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "status": "Nymph"}, ' +
    '{"name": "Nyx", "gender": "Female", "affiliation": "", "relation": "None", "game": ["1"], "status": "Primordial"}, ' +
    '{"name": "Charon", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1","2"], "status": "Child of Nyx"}, ' +
    '{"name": "Chaos", "gender": "None", "affiliation": "", "relation": "None", "game": ["1","2"], "status": "Primordial"}, ' +
    '{"name": "Megaera", "gender": "Female", "affiliation": "", "relation": "None", "game": ["1"], "status": "Fury"}, ' +
    '{"name": "Tisiphone", "gender": "Female", "affiliation": "", "relation": "None", "game": ["1"], "status": "Fury"}, ' +
    '{"name": "Alecto", "gender": "Female", "affiliation": "", "relation": "None", "game": ["1"], "status": "Fury"}, ' +
    '{"name": "Thanatos", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "status": "Child of Nyx"}, ' +
    '{"name": "Hypnos", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "status": "Child of Nyx"}, ' +
    '{"name": "Zeus", "gender": "Male", "affiliation": "", "relation": "Uncle", "game": ["1","2"], "status": "God"}, ' +
    '{"name": "Poseidon", "gender": "Male", "affiliation": "", "relation": "Uncle", "game": ["1","2"], "status": "God"}, ' +
    '{"name": "Athena", "gender": "Female", "affiliation": "", "relation": "Cousin", "game": ["1"], "status": "God"}, ' +
    '{"name": "Artemis", "gender": "Female", "affiliation": "", "relation": "Cousin", "game": ["1","2"], "status": "God"}, ' +
    '{"name": "Aphrodite", "gender": "Female", "affiliation": "", "relation": "None", "game": ["1","2"], "status": "God"}, ' +
    '{"name": "Ares", "gender": "Male", "affiliation": "", "relation": "Cousin", "game": ["1"], "status": "God"}, ' +
    '{"name": "Dionysus", "gender": "Male", "affiliation": "", "relation": "Cousin", "game": ["1"], "status": "God"}, ' +
    '{"name": "Hermes", "gender": "Male", "affiliation": "", "relation": "Cousin", "game": ["1","2"], "status": "God"}, ' +
    '{"name": "Demeter", "gender": "Female", "affiliation": "", "relation": "Grandparent", "game": ["1","2"], "status": "God"}, ' +
    '{"name": "Achilles", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "status": "Demi-God"}, ' +
    '{"name": "Patroclus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "status": "Human"}, ' +
    '{"name": "Theseus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "status": "Human"}, ' +
    '{"name": "Asterius", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "status": "Minotaur"}, ' +
    '{"name": "Dusa", "gender": "Female", "affiliation": "", "relation": "None", "game": ["1"], "status": "Shade"}, ' +
    '{"name": "Eurydice", "gender": "Female", "affiliation": "", "relation": "None", "game": ["1"], "status": "Nymph"}, ' +
    '{"name": "Orpheus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "status": "Human"}, ' +
    '{"name": "Sisyphus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "status": "Human"}, ' +
    '{"name": "Bouldy", "gender": "None", "affiliation": "", "relation": "None", "game": ["1","2"], "status": "Boulder"}, ' +
    '{"name": "Cerberus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1","2"], "status": "Infernal Beast"}, ' +
    '{"name": "Persephone", "gender": "Female", "affiliation": "", "relation": "Parent", "game": ["1"], "status": "God"}' +
']' +
'}');
