const db = JSON.parse('{ ' +
'"chars": [ ' +
    '{"name": "Hades", "gender": "Male", "affiliation": "House of Hades", "relation": "Parent", "game": ["1","2"], "entity": "God"}, ' +
    '{"name": "Zagreus", "gender": "Male", "affiliation": "House of Hades", "relation": "Self", "game": ["1"], "entity": "God"}, ' +
    '{"name": "Melinoë", "gender": "Female", "affiliation": "Silver Sisters", "relation": "Self", "game": ["2"], "entity": "God"}, ' +
    '{"name": "Hecate", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "entity": "God"}, ' +
    '{"name": "Moros", "gender": "Male", "affiliation": "", "relation": "None", "game": ["2"], "entity": "Child of Nyx"}, ' +
    '{"name": "Apollo", "gender": "Male", "affiliation": "", "relation": "Cousin", "game": ["2"], "entity": "God"}, ' +
    '{"name": "Nemesis", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "entity": "Child of Nyx"}, ' +
    '{"name": "Dora", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "entity": "Shade"}, ' +
    '{"name": "Chronos", "gender": "Male", "affiliation": "", "relation": "Grandparent", "game": ["2"], "entity": "Titan"}, ' +
    '{"name": "Odysseus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["2"], "entity": "Human"}, ' +
    '{"name": "Hestia", "gender": "Female", "affiliation": "", "relation": "Great Aunt", "game": ["2"], "entity": "God"}, ' +
    '{"name": "Hephaestus", "gender": "Male", "affiliation": "", "relation": "Cousin", "game": ["2"], "entity": "God"}, ' +
    '{"name": "Selene", "gender": "Female", "affiliation": "", "relation": "Great Aunt", "game": ["2"], "entity": "God"}, ' +
    '{"name": "Arachne", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "entity": "Spider"}, ' +
    '{"name": "Eris", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "entity": "Child of Nyx"}, ' +
    '{"name": "Narcissus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["2"], "entity": "Human"}, ' +
    '{"name": "Scylla", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "entity": "Siren"}, ' +
    '{"name": "Hera", "gender": "Female", "affiliation": "", "relation": "Great Aunt", "game": ["2"], "entity": "God"}, ' +
    '{"name": "Circe", "gender": "Female", "affiliation": "", "relation": "Cousin", "game": ["2"], "entity": "Witch"}, ' +
    '{"name": "Heracles", "gender": "Male", "affiliation": "", "relation": "None", "game": ["2"], "entity": "Demi-God"}, ' +
    '{"name": "Medea", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "entity": "Witch"}, ' +
    '{"name": "Polyphemus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["2"], "entity": "Cyclops"}, ' +
    '{"name": "Icarus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["2"], "entity": "Human"}, ' +
    '{"name": "Skelly", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1","2"], "entity": "Skeleton"}, ' +
    '{"name": "Echo", "gender": "Female", "affiliation": "", "relation": "None", "game": ["2"], "entity": "Nymph"}, ' +
    '{"name": "Nyx", "gender": "Female", "affiliation": "", "relation": "None", "game": ["1"], "entity": "Primordial"}, ' +
    '{"name": "Charon", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1","2"], "entity": "Child of Nyx"}, ' +
    '{"name": "Chaos", "gender": "None", "affiliation": "", "relation": "None", "game": ["1","2"], "entity": "Primordial"}, ' +
    '{"name": "Megaera", "gender": "Female", "affiliation": "", "relation": "None", "game": ["1"], "entity": "Fury"}, ' +
    '{"name": "Tisiphone", "gender": "Female", "affiliation": "", "relation": "None", "game": ["1"], "entity": "Fury"}, ' +
    '{"name": "Alecto", "gender": "Female", "affiliation": "", "relation": "None", "game": ["1"], "entity": "Fury"}, ' +
    '{"name": "Thanatos", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "entity": "Child of Nyx"}, ' +
    '{"name": "Hypnos", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "entity": "Child of Nyx"}, ' +
    '{"name": "Zeus", "gender": "Male", "affiliation": "", "relation": "Uncle", "game": ["1","2"], "entity": "God"}, ' +
    '{"name": "Poseidon", "gender": "Male", "affiliation": "", "relation": "Uncle", "game": ["1","2"], "entity": "God"}, ' +
    '{"name": "Athena", "gender": "Female", "affiliation": "", "relation": "Cousin", "game": ["1"], "entity": "God"}, ' +
    '{"name": "Artemis", "gender": "Female", "affiliation": "", "relation": "Cousin", "game": ["1","2"], "entity": "God"}, ' +
    '{"name": "Aphrodite", "gender": "Female", "affiliation": "", "relation": "None", "game": ["1","2"], "entity": "God"}, ' +
    '{"name": "Ares", "gender": "Male", "affiliation": "", "relation": "Cousin", "game": ["1"], "entity": "God"}, ' +
    '{"name": "Dionysus", "gender": "Male", "affiliation": "", "relation": "Cousin", "game": ["1"], "entity": "God"}, ' +
    '{"name": "Hermes", "gender": "Male", "affiliation": "", "relation": "Cousin", "game": ["1","2"], "entity": "God"}, ' +
    '{"name": "Demeter", "gender": "Female", "affiliation": "", "relation": "Grandparent", "game": ["1","2"], "entity": "God"}, ' +
    '{"name": "Achilles", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "entity": "Demi-God"}, ' +
    '{"name": "Patroclus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "entity": "Human"}, ' +
    '{"name": "Theseus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "entity": "Human"}, ' +
    '{"name": "Asterius", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "entity": "Minotaur"}, ' +
    '{"name": "Dusa", "gender": "Female", "affiliation": "", "relation": "None", "game": ["1"], "entity": "Shade"}, ' +
    '{"name": "Eurydice", "gender": "Female", "affiliation": "", "relation": "None", "game": ["1"], "entity": "Nymph"}, ' +
    '{"name": "Orpheus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "entity": "Human"}, ' +
    '{"name": "Sisyphus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1"], "entity": "Human"}, ' +
    '{"name": "Bouldy", "gender": "None", "affiliation": "", "relation": "None", "game": ["1","2"], "entity": "Boulder"}, ' +
    '{"name": "Cerberus", "gender": "Male", "affiliation": "", "relation": "None", "game": ["1","2"], "entity": "Infernal Beast"}, ' +
    '{"name": "Persephone", "gender": "Female", "affiliation": "", "relation": "Parent", "game": ["1"], "entity": "God"}' +
']' +
'}');
