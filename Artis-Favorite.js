const artisFavorite = [
    {
        nama: "Nagita Slavina",
        umur: 37,
        favorit: true,
        karya: ["Akting", "Presenter", "Bisnis"],
        sosialMedia: {
            instagram: "@raffinagita1717",
            followers: 80000000
        }
    },
    {
        nama: "Sandrinna Michelle",
        umur: 18,
        favorit: true,
        karya: ["Sinetron", "Model"],
        sosialMedia: {
            instagram: "@sandrinna_11",
            followers: 15000000
        }
    },
    {
        nama: "Aqeela Calista",
        umur: 17,
        favorit: true,
        karya: ["Sinetron", "Iklan"],
        sosialMedia: {
            instagram: "@aqeelacalista",
            followers: 5000000
        }
    },
    {
        nama: "Saskia Chadwick",
        umur: 18,
        favorit: true,
        karya: ["Sinetron", "Film"],
        sosialMedia: {
            instagram: "@saskiachadwick_",
            followers: 3000000
        }
    },
    {
        nama: "Abun Sungkar",
        umur: 23,
        favorit: true,
        karya: ["Aktor", "Model"],
        sosialMedia: {
            instagram: "@abunsungkar",
            followers: 1000000
        }
    }
];

for (let i = 0; i < artisFavorite.length; i++) {
    console.log(`\nData Artis Favorite ke-${i + 1}`);

    for (let key in artisFavorite[i]) {
        console.log(`${key}:`, artisFavorite[i][key]);
    }
}