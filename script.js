// Your music data - add up to 2000 entries here
const data = [
    {
        "number": 1,
        "name": "Queen",
        "song": "Bohemian Rhapsody"
    },
    {
        "number": 2,
        "name": "Coldplay",
        "song": "Fix You"
    },
    {
        "number": 3,
        "name": "Eagles",
        "song": "Hotel California"
    },
    {
        "number": 4,
        "name": "Danny Vera",
        "song": "Roller Coaster"
    },
    {
        "number": 5,
        "name": "Billy Joel",
        "song": "Piano Man"
    },
    {
        "number": 6,
        "name": "Dermot Kennedy",
        "song": "Better Days"
    },
    {
        "number": 7,
        "name": "Led Zeppelin",
        "song": "Stairway To Heaven"
    },
    {
        "number": 8,
        "name": "Boudewijn De Groot",
        "song": "Avond"
    },
    {
        "number": 9,
        "name": "Queen",
        "song": "Love Of My Life"
    },
    {
        "number": 10,
        "name": "Pearl Jam",
        "song": "Black"
    },
    {
        "number": 11,
        "name": "Metallica",
        "song": "Nothing Else Matters"
    },
    {
        "number": 12,
        "name": "Pink Floyd",
        "song": "Wish You Were Here"
    },
    {
        "number": 13,
        "name": "Disturbed",
        "song": "The Sound Of Silence"
    },
    {
        "number": 14,
        "name": "Di-Rect",
        "song": "Soldier On"
    },
    {
        "number": 15,
        "name": "Pink Floyd",
        "song": "Comfortably Numb"
    },
    {
        "number": 16,
        "name": "Dire Straits",
        "song": "Sultans Of Swing"
    },
    {
        "number": 17,
        "name": "Guns N' Roses",
        "song": "November Rain"
    },
    {
        "number": 18,
        "name": "Dire Straits",
        "song": "Brothers In Arms"
    },
    {
        "number": 19,
        "name": "Deep Purple",
        "song": "Child In Time"
    },
    {
        "number": 20,
        "name": "Golden Earring",
        "song": "Radar Love"
    },
    {
        "number": 21,
        "name": "Racoon",
        "song": "Oceaan"
    },
    {
        "number": 22,
        "name": "Cure",
        "song": "A Forest"
    },
    {
        "number": 23,
        "name": "Dire Straits",
        "song": "Telegraph Road"
    },
    {
        "number": 24,
        "name": "Toto",
        "song": "Africa"
    },
    {
        "number": 25,
        "name": "Pink Floyd",
        "song": "Shine On You Crazy Diamond"
    },
    {
        "number": 26,
        "name": "Coldplay",
        "song": "Viva La Vida"
    },
    {
        "number": 27,
        "name": "Metallica",
        "song": "One"
    },
    {
        "number": 28,
        "name": "Linkin Park",
        "song": "In The End"
    },
    {
        "number": 29,
        "name": "Prince & The Revolution",
        "song": "Purple Rain"
    },
    {
        "number": 30,
        "name": "AC/DC",
        "song": "Thunderstruck"
    },
    {
        "number": 31,
        "name": "David Bowie",
        "song": "Heroes"
    },
    {
        "number": 32,
        "name": "Queen",
        "song": "Innuendo"
    },
    {
        "number": 33,
        "name": "Metallica",
        "song": "Master Of puppets"
    },
    {
        "number": 34,
        "name": "Michael Kiwanuka",
        "song": "Cold Little Heart"
    },
    {
        "number": 35,
        "name": "Fleetwood Mac",
        "song": "The Chain"
    },
    {
        "number": 36,
        "name": "Meat Loaf",
        "song": "Paradise By The Dashboard Light"
    },
    {
        "number": 37,
        "name": "Bruce Springsteen",
        "song": "The River"
    },
    {
        "number": 38,
        "name": "Nirvana",
        "song": "Smells Like Teen Spirit"
    },
    {
        "number": 39,
        "name": "Fleetwood Mac",
        "song": "Go Your Own Way"
    },
    {
        "number": 40,
        "name": "Nothing But Thieves",
        "song": "Impossible (Orchestral Version Live At Abbey Road)"
    },
    {
        "number": 41,
        "name": "Simon & Garfunkel",
        "song": "The Sound Of Silence"
    },
    {
        "number": 42,
        "name": "Klein Orkest",
        "song": "Over De Muur"
    },
    {
        "number": 43,
        "name": "Pearl Jam",
        "song": "Just Breathe"
    },
    {
        "number": 44,
        "name": "Lady Gaga & Bradley Cooper",
        "song": "Shallow"
    },
    {
        "number": 45,
        "name": "Phil Collins",
        "song": "In The Air Tonight"
    },
    {
        "number": 46,
        "name": "John Lennon",
        "song": "Imagine"
    },
    {
        "number": 47,
        "name": "Rage Against The Machine",
        "song": "Killing In The Name"
    },
    {
        "number": 48,
        "name": "Eminem",
        "song": "Lose Yourself"
    },
    {
        "number": 49,
        "name": "ABBA",
        "song": "Dancing Queen"
    },
    {
        "number": 50,
        "name": "Queen",
        "song": "Don't Stop Me Now"
    },
    {
        "number": 51,
        "name": "Supertramp",
        "song": "Fool's Overture"
    },
    {
        "number": 52,
        "name": "Coldplay",
        "song": "Yellow"
    },
    {
        "number": 53,
        "name": "Beach Boys",
        "song": "God Only Knows"
    },
    {
        "number": 54,
        "name": "Radiohead",
        "song": "Creep"
    },
    {
        "number": 55,
        "name": "Tom Odell",
        "song": "Another Love"
    },
    {
        "number": 56,
        "name": "Amy Winehouse",
        "song": "Back To Black"
    },
    {
        "number": 57,
        "name": "Wim Sonneveld",
        "song": "Het Dorp"
    },
    {
        "number": 58,
        "name": "Metallica",
        "song": "Enter Sandman"
    },
    {
        "number": 59,
        "name": "Supertramp",
        "song": "School"
    },
    {
        "number": 60,
        "name": "Johnny Cash",
        "song": "Hurt"
    },
    {
        "number": 61,
        "name": "Miss Montreal",
        "song": "Door de wind"
    },
    {
        "number": 62,
        "name": "Guns N' Roses",
        "song": "Sweet Child O' Mine"
    },
    {
        "number": 63,
        "name": "Stef Bos",
        "song": "Papa"
    },
    {
        "number": 64,
        "name": "U2",
        "song": "Sunday Bloody Sunday"
    },
    {
        "number": 65,
        "name": "George Michael & Queen",
        "song": "Somebody To Love (Live)"
    },
    {
        "number": 66,
        "name": "Beatles",
        "song": "Here Comes The Sun"
    },
    {
        "number": 67,
        "name": "Coldplay",
        "song": "Clocks"
    },
    {
        "number": 68,
        "name": "Queen",
        "song": "Who Wants To Live Forever"
    },
    {
        "number": 69,
        "name": "Paolo Nutini",
        "song": "Iron Sky"
    },
    {
        "number": 70,
        "name": "Robbie Williams",
        "song": "Angels"
    },
    {
        "number": 71,
        "name": "Volbeat",
        "song": "Lola Montez"
    },
    {
        "number": 72,
        "name": "Coldplay",
        "song": "The Scientist"
    },
    {
        "number": 73,
        "name": "Pearl Jam",
        "song": "Alive"
    },
    {
        "number": 74,
        "name": "Queen",
        "song": "The Show Must Go On"
    },
    {
        "number": 75,
        "name": "Dire Straits",
        "song": "Private Investigations"
    },
    {
        "number": 76,
        "name": "Alan Parsons Project",
        "song": "Old And Wise"
    },
    {
        "number": 77,
        "name": "Dolly Parton",
        "song": "Jolene"
    },
    {
        "number": 78,
        "name": "Acda & De Munnik",
        "song": "Het Regent Zonnestralen"
    },
    {
        "number": 79,
        "name": "Muse",
        "song": "Uprising"
    },
    {
        "number": 80,
        "name": "Guus Meeuwis",
        "song": "Brabant"
    },
    {
        "number": 81,
        "name": "Electric Light Orchestra",
        "song": "Mr. Blue Sky"
    },
    {
        "number": 82,
        "name": "Journey",
        "song": "Don't Stop Believin'"
    },
    {
        "number": 83,
        "name": "Depeche Mode",
        "song": "Enjoy The Silence"
    },
    {
        "number": 84,
        "name": "Cranberries",
        "song": "Zombie"
    },
    {
        "number": 85,
        "name": "U2",
        "song": "One"
    },
    {
        "number": 86,
        "name": "Rolling Stones",
        "song": "Angie"
    },
    {
        "number": 87,
        "name": "Beatles",
        "song": "Blackbird"
    },
    {
        "number": 88,
        "name": "Son Mieux",
        "song": "Tonight"
    },
    {
        "number": 89,
        "name": "Coldplay & Avicii",
        "song": "A Sky Full Of Stars"
    },
    {
        "number": 90,
        "name": "Simon & Garfunkel",
        "song": "Bridge Over Troubled Water"
    },
    {
        "number": 91,
        "name": "Fleetwood Mac",
        "song": "Dreams"
    },
    {
        "number": 92,
        "name": "The Killers",
        "song": "Mr. Brightside"
    },
    {
        "number": 93,
        "name": "Dire Straits",
        "song": "Money For Nothing"
    },
    {
        "number": 94,
        "name": "Ramses Shaffy & Liesbeth List",
        "song": "Pastorale"
    },
    {
        "number": 95,
        "name": "Pink Floyd",
        "song": "Another Brick In The Wall"
    },
    {
        "number": 96,
        "name": "Simple Minds",
        "song": "Belfast Child"
    },
    {
        "number": 97,
        "name": "U2",
        "song": "Where The Streets Have No Name"
    },
    {
        "number": 98,
        "name": "Rolling Stones",
        "song": "Paint It Black"
    },
    {
        "number": 99,
        "name": "Kensington",
        "song": "Sorry"
    },
    {
        "number": 100,
        "name": "AC/DC",
        "song": "Highway To Hell"
    },
    {
        "number": 101,
        "name": "Creedence Clearwater Revival",
        "song": "Have You Ever Seen The Rain"
    },
    {
        "number": 102,
        "name": "The Verve",
        "song": "Bitter Sweet Symphony"
    },
    {
        "number": 103,
        "name": "Golden Earring",
        "song": "When The Lady Smiles"
    },
    {
        "number": 104,
        "name": "Floor Jansen & Henk Poort",
        "song": "Phantom Of The Opera"
    },
    {
        "number": 105,
        "name": "Elvis Presley",
        "song": "Suspicious Minds"
    },
    {
        "number": 106,
        "name": "Muse",
        "song": "Knights Of Cydonia"
    },
    {
        "number": 107,
        "name": "Snow Patrol",
        "song": "Chasing Cars"
    },
    {
        "number": 108,
        "name": "Goo Goo Dolls",
        "song": "Iris"
    },
    {
        "number": 109,
        "name": "Red Hot Chili Peppers",
        "song": "Under The Bridge"
    },
    {
        "number": 110,
        "name": "Rolling Stones",
        "song": "Sympathy For The Devil"
    },
    {
        "number": 111,
        "name": "Rammstein",
        "song": "Deutschland"
    },
    {
        "number": 112,
        "name": "Rammstein",
        "song": "Sonne"
    },
    {
        "number": 113,
        "name": "Procol Harum",
        "song": "A Whiter Shade Of Pale"
    },
    {
        "number": 114,
        "name": "George Michael",
        "song": "Careless Whisper"
    },
    {
        "number": 115,
        "name": "David Bowie & Queen",
        "song": "Under Pressure"
    },
    {
        "number": 116,
        "name": "Kate Bush",
        "song": "Wuthering Heights"
    },
    {
        "number": 117,
        "name": "Doors",
        "song": "Riders On The Storm"
    },
    {
        "number": 118,
        "name": "AC/DC",
        "song": "Whole Lotta Rosie"
    },
    {
        "number": 119,
        "name": "Rammstein",
        "song": "Du Hast"
    },
    {
        "number": 120,
        "name": "Oasis",
        "song": "Don't Look Back In Anger"
    },
    {
        "number": 121,
        "name": "Keane",
        "song": "Somewhere Only We Know"
    },
    {
        "number": 122,
        "name": "Black Sabbath",
        "song": "Paranoid"
    },
    {
        "number": 123,
        "name": "Rolling Stones",
        "song": "Gimme Shelter"
    },
    {
        "number": 124,
        "name": "Chris Stapleton",
        "song": "Tennessee Whiskey"
    },
    {
        "number": 125,
        "name": "Harry Styles",
        "song": "Sign Of The Times"
    },
    {
        "number": 126,
        "name": "R.E.M.",
        "song": "Losing My Religion"
    },
    {
        "number": 127,
        "name": "Alphaville",
        "song": "Forever Young"
    },
    {
        "number": 128,
        "name": "U2",
        "song": "I Still Haven't Found What I'm Looking For"
    },
    {
        "number": 129,
        "name": "Nick Cave & The Bad Seeds",
        "song": "Into My Arms"
    },
    {
        "number": 130,
        "name": "U2",
        "song": "With Or Without You"
    },
    {
        "number": 131,
        "name": "Beatles",
        "song": "Yesterday"
    },
    {
        "number": 132,
        "name": "Son Mieux",
        "song": "Multicolor"
    },
    {
        "number": 133,
        "name": "Sting",
        "song": "Fields Of Gold"
    },
    {
        "number": 134,
        "name": "Beatles",
        "song": "Hey Jude"
    },
    {
        "number": 135,
        "name": "Elton John",
        "song": "Your Song"
    },
    {
        "number": 136,
        "name": "Beatles",
        "song": "Let It Be"
    },
    {
        "number": 137,
        "name": "Van Dik Hout",
        "song": "Stil In Mij"
    },
    {
        "number": 138,
        "name": "Sinead O'Connor",
        "song": "Troy"
    },
    {
        "number": 139,
        "name": "Joost Klein",
        "song": "Europapa"
    },
    {
        "number": 140,
        "name": "Creedence Clearwater Revival",
        "song": "Fortunate Son"
    },
    {
        "number": 141,
        "name": "Foo Fighters",
        "song": "The Pretender"
    },
    {
        "number": 142,
        "name": "De Jeugd Van Tegenwoordig",
        "song": "Sterrenstof"
    },
    {
        "number": 143,
        "name": "ABBA",
        "song": "The Winner Takes It All"
    },
    {
        "number": 144,
        "name": "Michael Jackson",
        "song": "Billie Jean"
    },
    {
        "number": 145,
        "name": "Claudia De Breij",
        "song": "Mag Ik Dan Bij Jou"
    },
    {
        "number": 146,
        "name": "Bruce Springsteen",
        "song": "Dancing In The Dark"
    },
    {
        "number": 147,
        "name": "Animals",
        "song": "House Of The Rising Sun"
    },
    {
        "number": 148,
        "name": "Aerosmith",
        "song": "Dream On"
    },
    {
        "number": 149,
        "name": "Kate Bush",
        "song": "Running Up That Hill"
    },
    {
        "number": 150,
        "name": "Bruce Springsteen",
        "song": "Streets Of Philadelphia"
    },
    {
        "number": 151,
        "name": "Barbara Pravi",
        "song": "Voil\u00e0"
    },
    {
        "number": 152,
        "name": "Jason Paige",
        "song": "Gotta Catch 'M All (Pokemon Theme Song)"
    },
    {
        "number": 153,
        "name": "System Of A Down",
        "song": "Chop Suey!"
    },
    {
        "number": 154,
        "name": "ABBA",
        "song": "Gimme Gimme Gimme"
    },
    {
        "number": 155,
        "name": "Sinead O'Connor",
        "song": "Nothing Compares 2u"
    },
    {
        "number": 156,
        "name": "Michael Jackson",
        "song": "Earth Song"
    },
    {
        "number": 157,
        "name": "Tracy Chapman",
        "song": "Fast Car"
    },
    {
        "number": 158,
        "name": "Bryan Adams",
        "song": "Summer Of '69"
    },
    {
        "number": 159,
        "name": "David Bowie",
        "song": "Space Oddity"
    },
    {
        "number": 160,
        "name": "De Dijk",
        "song": "Dansen Op De Vulkaan"
    },
    {
        "number": 161,
        "name": "Iron Maiden",
        "song": "Fear Of The Dark"
    },
    {
        "number": 162,
        "name": "Oasis",
        "song": "Wonderwall"
    },
    {
        "number": 163,
        "name": "Otis Redding",
        "song": "The Dock Of The Bay"
    },
    {
        "number": 164,
        "name": "Moody Blues",
        "song": "Nights In White Satin"
    },
    {
        "number": 165,
        "name": "Bl\u00f8f ft. Geike",
        "song": "Zoutelande"
    },
    {
        "number": 166,
        "name": "Eric Clapton",
        "song": "Tears In Heaven"
    },
    {
        "number": 167,
        "name": "Andr\u00e9 Hazes",
        "song": "Kleine Jongen"
    },
    {
        "number": 168,
        "name": "Anouk",
        "song": "Nobody's Wife"
    },
    {
        "number": 169,
        "name": "Faithless",
        "song": "Insomnia"
    },
    {
        "number": 170,
        "name": "Falco",
        "song": "Jeanny"
    },
    {
        "number": 171,
        "name": "Nirvana",
        "song": "Come As You Are"
    },
    {
        "number": 172,
        "name": "Leonard Cohen",
        "song": "Hallelujah"
    },
    {
        "number": 173,
        "name": "Billy Joel",
        "song": "Goodnight Saigon"
    },
    {
        "number": 174,
        "name": "Ike & Tina Turner",
        "song": "Proud Mary"
    },
    {
        "number": 175,
        "name": "Adele",
        "song": "Someone Like You"
    },
    {
        "number": 176,
        "name": "Sting",
        "song": "Fragile"
    },
    {
        "number": 177,
        "name": "Dolly Parton & Kenny Rogers",
        "song": "Islands In The Stream"
    },
    {
        "number": 178,
        "name": "Linkin Park",
        "song": "Numb"
    },
    {
        "number": 179,
        "name": "Pink Floyd",
        "song": "Echoes"
    },
    {
        "number": 180,
        "name": "Foo Fighters",
        "song": "Everlong"
    },
    {
        "number": 181,
        "name": "Bob Marley & The Wailers",
        "song": "Three Little Birds"
    },
    {
        "number": 182,
        "name": "Ramses Shaffy",
        "song": "Laat Me"
    },
    {
        "number": 183,
        "name": "Simple Minds",
        "song": "Don't You (Forget About Me)"
    },
    {
        "number": 184,
        "name": "Goldband",
        "song": "Noodgeval"
    },
    {
        "number": 185,
        "name": "Nothing But Thieves",
        "song": "Overcome"
    },
    {
        "number": 186,
        "name": "Stromae",
        "song": "Formidable"
    },
    {
        "number": 187,
        "name": "Marco Schuitmaker",
        "song": "Engelbewaarder"
    },
    {
        "number": 188,
        "name": "Red Hot Chili Peppers",
        "song": "Californication"
    },
    {
        "number": 189,
        "name": "Eagles",
        "song": "The Last Resort"
    },
    {
        "number": 190,
        "name": "Bon Jovi",
        "song": "Bed Of Roses"
    },
    {
        "number": 191,
        "name": "Kyteman",
        "song": "Sorry"
    },
    {
        "number": 192,
        "name": "Kensington",
        "song": "Uncharted"
    },
    {
        "number": 193,
        "name": "Neil Diamond",
        "song": "Sweet Caroline"
    },
    {
        "number": 194,
        "name": "Lady Gaga & Bruno Mars",
        "song": "Die With A Smile"
    },
    {
        "number": 195,
        "name": "Amazing Stroopwafels",
        "song": "Oude Maasweg"
    },
    {
        "number": 196,
        "name": "Adele",
        "song": "Rolling In The Deep"
    },
    {
        "number": 197,
        "name": "One Direction",
        "song": "Story Of My Life"
    },
    {
        "number": 198,
        "name": "Taylor Swift",
        "song": "All Too Well (Taylor's Version)"
    },
    {
        "number": 199,
        "name": "Racoon",
        "song": "Love You More"
    },
    {
        "number": 200,
        "name": "U2",
        "song": "The Unforgettable Fire"
    },
    {
        "number": 201,
        "name": "Creedence Clearwater Revival",
        "song": "Bad Moon Rising"
    },
    {
        "number": 202,
        "name": "Radiohead",
        "song": "Street Spirit (Fade Out)"
    },
    {
        "number": 203,
        "name": "Lynyrd Skynyrd",
        "song": "Free Bird"
    },
    {
        "number": 204,
        "name": "Nothing But Thieves",
        "song": "Amsterdam"
    },
    {
        "number": 205,
        "name": "Deep Purple",
        "song": "Smoke On The Water"
    },
    {
        "number": 206,
        "name": "Eagles",
        "song": "Desperado"
    },
    {
        "number": 207,
        "name": "ABBA",
        "song": "Chiquitita"
    },
    {
        "number": 208,
        "name": "Elvis Presley",
        "song": "In The Ghetto"
    },
    {
        "number": 209,
        "name": "Teddy Swims",
        "song": "Lose Control"
    },
    {
        "number": 210,
        "name": "Andr\u00e9 Hazes",
        "song": "Bloed Zweet En Tranen"
    },
    {
        "number": 211,
        "name": "Herman Brood & His Wild Romance",
        "song": "Saturday Night"
    },
    {
        "number": 212,
        "name": "Lou Reed",
        "song": "Perfect Day"
    },
    {
        "number": 213,
        "name": "John Miles",
        "song": "Music"
    },
    {
        "number": 214,
        "name": "Tears For Fears",
        "song": "Everybody Wants To Rule The World"
    },
    {
        "number": 215,
        "name": "Golden Earring",
        "song": "Another 45 Miles"
    },
    {
        "number": 216,
        "name": "Marillion",
        "song": "Kayleigh"
    },
    {
        "number": 217,
        "name": "Radiohead",
        "song": "Karma Police"
    },
    {
        "number": 218,
        "name": "Frank Boeijen",
        "song": "Kronenburg Park"
    },
    {
        "number": 219,
        "name": "Cranberries",
        "song": "Linger"
    },
    {
        "number": 220,
        "name": "Ed Sheeran",
        "song": "Perfect"
    },
    {
        "number": 221,
        "name": "Cult",
        "song": "She Sells Sanctuary"
    },
    {
        "number": 222,
        "name": "De Dijk",
        "song": "Niemand In De Stad"
    },
    {
        "number": 223,
        "name": "Fleetwood Mac",
        "song": "Landslide"
    },
    {
        "number": 224,
        "name": "Lady Gaga",
        "song": "Always Remember Us This Way"
    },
    {
        "number": 225,
        "name": "Fleetwood Mac",
        "song": "Sara"
    },
    {
        "number": 226,
        "name": "David Bowie",
        "song": "Starman"
    },
    {
        "number": 227,
        "name": "Metallica",
        "song": "Fade To Black"
    },
    {
        "number": 228,
        "name": "Mary J Blige & U2",
        "song": "One"
    },
    {
        "number": 229,
        "name": "Beatles",
        "song": "Eleanor Rigby"
    },
    {
        "number": 230,
        "name": "Earth, Wind & Fire",
        "song": "September"
    },
    {
        "number": 231,
        "name": "U2",
        "song": "Beautiful Day"
    },
    {
        "number": 232,
        "name": "Queen",
        "song": "Somebody To Love"
    },
    {
        "number": 233,
        "name": "Guns N' Roses",
        "song": "Paradise City"
    },
    {
        "number": 234,
        "name": "Hozier",
        "song": "Take Me To Church"
    },
    {
        "number": 235,
        "name": "Fleetwood Mac",
        "song": "Songbird"
    },
    {
        "number": 236,
        "name": "Adele",
        "song": "Skyfall"
    },
    {
        "number": 237,
        "name": "Rammstein",
        "song": "Engel"
    },
    {
        "number": 238,
        "name": "Scorpions",
        "song": "Wind Of Change"
    },
    {
        "number": 239,
        "name": "De Dijk",
        "song": "Als Ze Er Niet Is"
    },
    {
        "number": 240,
        "name": "Live",
        "song": "Lightning Crashes"
    },
    {
        "number": 241,
        "name": "ABBA",
        "song": "Lay All Your Love On Me"
    },
    {
        "number": 242,
        "name": "Within Temptation",
        "song": "Ice Queen"
    },
    {
        "number": 243,
        "name": "Slayer",
        "song": "Angel Of Death"
    },
    {
        "number": 244,
        "name": "Creedence Clearwater Revival",
        "song": "I Put A Spell On You"
    },
    {
        "number": 245,
        "name": "Pearl Jam",
        "song": "Jeremy"
    },
    {
        "number": 246,
        "name": "Peter Fox",
        "song": "Haus Am See"
    },
    {
        "number": 247,
        "name": "Simon & Garfunkel",
        "song": "The Boxer"
    },
    {
        "number": 248,
        "name": "Rowwen H\u00e8ze",
        "song": "November"
    },
    {
        "number": 249,
        "name": "Bee Gees",
        "song": "Tragedy"
    },
    {
        "number": 250,
        "name": "U2",
        "song": "Pride (In The Name Of Love)"
    },
    {
        "number": 251,
        "name": "Jeff Buckley",
        "song": "Hallelujah"
    },
    {
        "number": 252,
        "name": "Nightwish",
        "song": "Ghost Love Score"
    },
    {
        "number": 253,
        "name": "Wham",
        "song": "Last Christmas"
    },
    {
        "number": 254,
        "name": "Frans Halsema",
        "song": "Voor Haar"
    },
    {
        "number": 255,
        "name": "Dire Straits",
        "song": "Walk Of Life"
    },
    {
        "number": 256,
        "name": "Eminem & Dido",
        "song": "Stan"
    },
    {
        "number": 257,
        "name": "U2",
        "song": "Bad"
    },
    {
        "number": 258,
        "name": "Evanescence",
        "song": "My Immortal"
    },
    {
        "number": 259,
        "name": "Bruce Springsteen",
        "song": "I'm On Fire"
    },
    {
        "number": 260,
        "name": "Kansas",
        "song": "Dust In The Wind"
    },
    {
        "number": 261,
        "name": "Sting",
        "song": "Englishman In New York"
    },
    {
        "number": 262,
        "name": "Fleetwood Mac",
        "song": "Everywhere"
    },
    {
        "number": 263,
        "name": "Toto",
        "song": "Hold The Line"
    },
    {
        "number": 264,
        "name": "Danny Vera & Krezip",
        "song": "Make It A Memory"
    },
    {
        "number": 265,
        "name": "Led Zeppelin",
        "song": "Whole Lotta Love"
    },
    {
        "number": 266,
        "name": "DJ Paul Elstak",
        "song": "Rainbow In The Sky"
    },
    {
        "number": 267,
        "name": "Eddie Vedder",
        "song": "Society"
    },
    {
        "number": 268,
        "name": "Lana Del Rey",
        "song": "Video Games"
    },
    {
        "number": 269,
        "name": "Alderliefste & Ramses Shaffy & Liesbeth List",
        "song": "Laat Me / Vivre"
    },
    {
        "number": 270,
        "name": "The Weeknd",
        "song": "Blinding Lights"
    },
    {
        "number": 271,
        "name": "Green Day",
        "song": "Boulevard Of Broken Dreams"
    },
    {
        "number": 272,
        "name": "Beatles",
        "song": "While My Guitar Gently Weeps"
    },
    {
        "number": 273,
        "name": "Abel",
        "song": "Onderweg"
    },
    {
        "number": 274,
        "name": "Led Zeppelin",
        "song": "Kashmir"
    },
    {
        "number": 275,
        "name": "Faithless",
        "song": "God Is A DJ"
    },
    {
        "number": 276,
        "name": "Beth Hart",
        "song": "Leave The Light On"
    },
    {
        "number": 277,
        "name": "Metallica",
        "song": "Whiskey In The Jar"
    },
    {
        "number": 278,
        "name": "Muse",
        "song": "Psycho"
    },
    {
        "number": 279,
        "name": "Metallica",
        "song": "The Unforgiven"
    },
    {
        "number": 280,
        "name": "R.E.M.",
        "song": "Everybody Hurts"
    },
    {
        "number": 281,
        "name": "Bette Midler",
        "song": "The Rose"
    },
    {
        "number": 282,
        "name": "Scene",
        "song": "Iedereen Is Van De Wereld"
    },
    {
        "number": 283,
        "name": "Arctic Monkeys",
        "song": "Do I Wanna Know?"
    },
    {
        "number": 284,
        "name": "Phil Collins",
        "song": "Against All Odds (Take A Look At Me Now)"
    },
    {
        "number": 285,
        "name": "Elbow",
        "song": "One Day Like This"
    },
    {
        "number": 286,
        "name": "Normaal",
        "song": "Deurdonderen (Live)"
    },
    {
        "number": 287,
        "name": "Queensr\u00ffche",
        "song": "Silent Lucidity"
    },
    {
        "number": 288,
        "name": "Acda & De Munnik",
        "song": "Lopen Tot De Zon Komt"
    },
    {
        "number": 289,
        "name": "Queen",
        "song": "I Want To Break Free"
    },
    {
        "number": 290,
        "name": "The Mamas & The Papas",
        "song": "California Dreamin'"
    },
    {
        "number": 291,
        "name": "Dire Straits",
        "song": "Romeo And Juliet"
    },
    {
        "number": 292,
        "name": "Pink Floyd",
        "song": "Time"
    },
    {
        "number": 293,
        "name": "Avicii ft. Aloe Blacc",
        "song": "Wake Me Up"
    },
    {
        "number": 294,
        "name": "Bon Jovi",
        "song": "Livin' On A Prayer"
    },
    {
        "number": 295,
        "name": "Jay-Z & Alicia Keys",
        "song": "Empire State Of Mind"
    },
    {
        "number": 296,
        "name": "Jim Croce",
        "song": "Time In A Bottle"
    },
    {
        "number": 297,
        "name": "Iron Maiden",
        "song": "Run To The Hills"
    },
    {
        "number": 298,
        "name": "Editors",
        "song": "Papillon"
    },
    {
        "number": 299,
        "name": "Elvis Presley",
        "song": "My Boy"
    },
    {
        "number": 300,
        "name": "A-Ha",
        "song": "Take On Me"
    },
    {
        "number": 301,
        "name": "Don McLean",
        "song": "Vincent"
    },
    {
        "number": 302,
        "name": "Yves Berendse",
        "song": "Terug In De Tijd"
    },
    {
        "number": 303,
        "name": "Billy Joel",
        "song": "She's Always A Woman"
    },
    {
        "number": 304,
        "name": "Elton John",
        "song": "I'm Still Standing"
    },
    {
        "number": 305,
        "name": "Phil Collins",
        "song": "Another Day In Paradise"
    },
    {
        "number": 306,
        "name": "Krezip",
        "song": "I Would Stay"
    },
    {
        "number": 307,
        "name": "Peter Gabriel & Kate Bush",
        "song": "Don't Give Up"
    },
    {
        "number": 308,
        "name": "George Michael & Elton John",
        "song": "Don't Let The Sun Go Down On Me"
    },
    {
        "number": 309,
        "name": "Mot\u00f6rhead",
        "song": "Ace Of Spades"
    },
    {
        "number": 310,
        "name": "Queen",
        "song": "We Will Rock You"
    },
    {
        "number": 311,
        "name": "Di-Rect",
        "song": "Through The Looking Glass"
    },
    {
        "number": 312,
        "name": "Stromae",
        "song": "L'enfer"
    },
    {
        "number": 313,
        "name": "Supertramp",
        "song": "The Logical Song"
    },
    {
        "number": 314,
        "name": "Peter Maffay",
        "song": "Du"
    },
    {
        "number": 315,
        "name": "Arctic Monkeys",
        "song": "505"
    },
    {
        "number": 316,
        "name": "Bankzitters",
        "song": "Je Blik Richting Mij"
    },
    {
        "number": 317,
        "name": "Bruce Springsteen",
        "song": "Tougher Than The Rest"
    },
    {
        "number": 318,
        "name": "Underworld",
        "song": "Born Slippy"
    },
    {
        "number": 319,
        "name": "Michael Jackson",
        "song": "Thriller"
    },
    {
        "number": 320,
        "name": "Ramses Shaffy",
        "song": "Zing Vecht Huil Bid Lach Werk En Bewonder"
    },
    {
        "number": 321,
        "name": "Rammstein",
        "song": "Zeit"
    },
    {
        "number": 322,
        "name": "Police",
        "song": "Every Breath You Take"
    },
    {
        "number": 323,
        "name": "Billie Eilish",
        "song": "What Was I Made For?"
    },
    {
        "number": 324,
        "name": "Jaap Reesema",
        "song": "Grijs"
    },
    {
        "number": 325,
        "name": "Marco Borsato",
        "song": "Dochters"
    },
    {
        "number": 326,
        "name": "Gary Moore",
        "song": "Still Got The Blues"
    },
    {
        "number": 327,
        "name": "Proclaimers",
        "song": "I'm Gonna Be (500 Miles)"
    },
    {
        "number": 328,
        "name": "Golden Earring",
        "song": "Twilight Zone"
    },
    {
        "number": 329,
        "name": "Jacques Brel",
        "song": "Ne Me Quitte Pas"
    },
    {
        "number": 330,
        "name": "Skik",
        "song": "Op Fietse"
    },
    {
        "number": 331,
        "name": "Nena",
        "song": "99 Luftballons"
    },
    {
        "number": 332,
        "name": "Bruce Springsteen",
        "song": "My Home Town"
    },
    {
        "number": 333,
        "name": "ABBA",
        "song": "Eagle"
    },
    {
        "number": 334,
        "name": "Freddie Mercury & Montserrat Caball\u00e9",
        "song": "Barcelona"
    },
    {
        "number": 335,
        "name": "Frank Sinatra",
        "song": "My Way"
    },
    {
        "number": 336,
        "name": "Queens Of The Stone Age",
        "song": "No One Knows"
    },
    {
        "number": 337,
        "name": "Adele",
        "song": "Make You Feel My Love"
    },
    {
        "number": 338,
        "name": "Soundgarden",
        "song": "Black Hole Sun"
    },
    {
        "number": 339,
        "name": "Chris Isaak",
        "song": "Wicked Game"
    },
    {
        "number": 340,
        "name": "Green Day",
        "song": "Basket Case"
    },
    {
        "number": 341,
        "name": "Harry Styles",
        "song": "As It Was"
    },
    {
        "number": 342,
        "name": "Volbeat",
        "song": "Sad Man\u00b4s Tongue"
    },
    {
        "number": 343,
        "name": "Frank Boeijen",
        "song": "Zeg Me Dat Het Niet Zo Is"
    },
    {
        "number": 344,
        "name": "Elvis Presley",
        "song": "If I Can Dream"
    },
    {
        "number": 345,
        "name": "Boudewijn De Groot",
        "song": "Testament"
    },
    {
        "number": 346,
        "name": "Adele",
        "song": "Set Fire To The Rain"
    },
    {
        "number": 347,
        "name": "Helene Fischer",
        "song": "Atemlos Durch Die Nacht"
    },
    {
        "number": 348,
        "name": "Elvis Presley",
        "song": "Always On My Mind"
    },
    {
        "number": 349,
        "name": "Rowwen H\u00e8ze",
        "song": "De Peel In Brand"
    },
    {
        "number": 350,
        "name": "Michel Fugain",
        "song": "Une Belle Histoire"
    },
    {
        "number": 351,
        "name": "3 Doors Down",
        "song": "Kryptonite"
    },
    {
        "number": 352,
        "name": "Queen",
        "song": "Another One Bites The Dust"
    },
    {
        "number": 353,
        "name": "Bee Gees",
        "song": "Stayin' Alive"
    },
    {
        "number": 354,
        "name": "Diggy Dex ft. JW Roy",
        "song": "Treur Niet (Ode Aan Het Leven)"
    },
    {
        "number": 355,
        "name": "Charles Aznavour",
        "song": "La Boh\u00e8me"
    },
    {
        "number": 356,
        "name": "Charles Aznavour",
        "song": "She"
    },
    {
        "number": 357,
        "name": "KISS",
        "song": "I Was Made For Loving You"
    },
    {
        "number": 358,
        "name": "Boston",
        "song": "More Than A Feeling"
    },
    {
        "number": 359,
        "name": "Bee Gees",
        "song": "How Deep Is Your Love"
    },
    {
        "number": 360,
        "name": "Jimi Hendrix Experience",
        "song": "All Along The Watchtower"
    },
    {
        "number": 361,
        "name": "Nirvana",
        "song": "The Man Who Sold The World (unplugged)"
    },
    {
        "number": 362,
        "name": "Within Temptation",
        "song": "Mother Earth"
    },
    {
        "number": 363,
        "name": "Guns N' Roses",
        "song": "Welcome To The Jungle"
    },
    {
        "number": 364,
        "name": "Nothing But Thieves",
        "song": "Sorry"
    },
    {
        "number": 365,
        "name": "Nirvana",
        "song": "Lithium"
    },
    {
        "number": 366,
        "name": "Bruce Springsteen",
        "song": "Born To Run"
    },
    {
        "number": 367,
        "name": "Bl\u00f8f",
        "song": "Harder Dan Ik Hebben Kan"
    },
    {
        "number": 368,
        "name": "Adele",
        "song": "Hello"
    },
    {
        "number": 369,
        "name": "Queen",
        "song": "Killer Queen"
    },
    {
        "number": 370,
        "name": "Meat Loaf",
        "song": "Bat Out Of Hell"
    },
    {
        "number": 371,
        "name": "Kate Bush",
        "song": "The Man With The Child In His Eyes"
    },
    {
        "number": 372,
        "name": "Jackson Browne",
        "song": "The Load Out / Stay"
    },
    {
        "number": 373,
        "name": "ABBA",
        "song": "Does Your Mother Know"
    },
    {
        "number": 374,
        "name": "Jefferson Airplane",
        "song": "White Rabbit"
    },
    {
        "number": 375,
        "name": "ABBA",
        "song": "Mamma Mia"
    },
    {
        "number": 376,
        "name": "Michael Jackson",
        "song": "Beat It"
    },
    {
        "number": 377,
        "name": "Meau",
        "song": "Dat heb jij gedaan"
    },
    {
        "number": 378,
        "name": "Beatles",
        "song": "A Day In The Life"
    },
    {
        "number": 379,
        "name": "Kayak",
        "song": "Ruthless Queen"
    },
    {
        "number": 380,
        "name": "ABBA",
        "song": "The Day Before You Came"
    },
    {
        "number": 381,
        "name": "Johnny Cash",
        "song": "Ring Of Fire"
    },
    {
        "number": 382,
        "name": "Rolling Stones",
        "song": "(I Can't Get No) Satisfaction"
    },
    {
        "number": 383,
        "name": "Neil Young",
        "song": "Heart Of Gold"
    },
    {
        "number": 384,
        "name": "Racoon",
        "song": "Tijd Verliezen"
    },
    {
        "number": 385,
        "name": "Andr\u00e9 Hazes",
        "song": "De Vlieger"
    },
    {
        "number": 386,
        "name": "Andr\u00e9 Hazes",
        "song": "Zij Gelooft In Mij"
    },
    {
        "number": 387,
        "name": "Mark & Clark Band",
        "song": "Worn Down Piano"
    },
    {
        "number": 388,
        "name": "Paul Simon",
        "song": "Graceland"
    },
    {
        "number": 389,
        "name": "Bl\u00f8f",
        "song": "Dansen Aan Zee"
    },
    {
        "number": 390,
        "name": "Mark Ronson ft. Amy Winehouse",
        "song": "Valerie"
    },
    {
        "number": 391,
        "name": "Who",
        "song": "Baba O'Riley"
    },
    {
        "number": 392,
        "name": "Bob Marley & The Wailers",
        "song": "Redemption Song"
    },
    {
        "number": 393,
        "name": "John Denver",
        "song": "Take Me Home, Country Roads"
    },
    {
        "number": 394,
        "name": "Genesis",
        "song": "Mama"
    },
    {
        "number": 395,
        "name": "Boudewijn De Groot",
        "song": "Verdronken Vlinder"
    },
    {
        "number": 396,
        "name": "Scene",
        "song": "Blauw"
    },
    {
        "number": 397,
        "name": "Elton John",
        "song": "Rocket Man"
    },
    {
        "number": 398,
        "name": "Elvis Presley",
        "song": "Can't Help Falling In Love With You"
    },
    {
        "number": 399,
        "name": "Doe Maar",
        "song": "32 Jaar (Sinds 1 Dag Of 2)"
    },
    {
        "number": 400,
        "name": "Bob Dylan",
        "song": "Hurricane"
    },
    {
        "number": 401,
        "name": "Waterboys",
        "song": "The Whole Of The Moon"
    },
    {
        "number": 402,
        "name": "Bruce Springsteen",
        "song": "Badlands"
    },
    {
        "number": 403,
        "name": "Peter Gabriel",
        "song": "Solsbury Hill"
    },
    {
        "number": 404,
        "name": "Alan Parsons Project",
        "song": "Eye In The Sky"
    },
    {
        "number": 405,
        "name": "Normaal",
        "song": "Oerend Hard"
    },
    {
        "number": 406,
        "name": "Snow Patrol",
        "song": "Run"
    },
    {
        "number": 407,
        "name": "Andr\u00e9 Hazes",
        "song": "Geef Mij Je Angst"
    },
    {
        "number": 408,
        "name": "Michael Jackson",
        "song": "Man In The Mirror"
    },
    {
        "number": 409,
        "name": "Doe Maar",
        "song": "De Bom"
    },
    {
        "number": 410,
        "name": "Creedence Clearwater Revival",
        "song": "Who'll Stop The Rain"
    },
    {
        "number": 411,
        "name": "Smiths",
        "song": "There Is a Light That Never Goes Out"
    },
    {
        "number": 412,
        "name": "Alice Cooper",
        "song": "Poison"
    },
    {
        "number": 413,
        "name": "Radiohead",
        "song": "Paranoid Android"
    },
    {
        "number": 414,
        "name": "Bankzitters",
        "song": "Stapelgek"
    },
    {
        "number": 415,
        "name": "Andrea Bocelli & Giorgia",
        "song": "Vivo Per Lei"
    },
    {
        "number": 416,
        "name": "Pink Floyd",
        "song": "The Great Gig In The Sky"
    },
    {
        "number": 417,
        "name": "Bankzitters",
        "song": "Cupido"
    },
    {
        "number": 418,
        "name": "Guns N' Roses",
        "song": "Estranged"
    },
    {
        "number": 419,
        "name": "Bl\u00f8f",
        "song": "Aan De Kust"
    },
    {
        "number": 420,
        "name": "Cuby & the Blizzards",
        "song": "Window Of My Eyes"
    },
    {
        "number": 421,
        "name": "Simple Minds",
        "song": "Alive And Kicking"
    },
    {
        "number": 422,
        "name": "Donna Summer",
        "song": "I Feel Love"
    },
    {
        "number": 423,
        "name": "Tame Impala",
        "song": "Let It Happen"
    },
    {
        "number": 424,
        "name": "Fleetwood Mac",
        "song": "Little Lies"
    },
    {
        "number": 425,
        "name": "Ultravox",
        "song": "Vienna"
    },
    {
        "number": 426,
        "name": "Maan x Goldband",
        "song": "Stiekem"
    },
    {
        "number": 427,
        "name": "Kate Bush",
        "song": "Cloudbusting"
    },
    {
        "number": 428,
        "name": "Billy Joel",
        "song": "Vienna"
    },
    {
        "number": 429,
        "name": "Rob de Nijs",
        "song": "Foto Van Vroeger"
    },
    {
        "number": 430,
        "name": "Imagine Dragons",
        "song": "Demons"
    },
    {
        "number": 431,
        "name": "Janis Joplin",
        "song": "Me And Bobby McGee"
    },
    {
        "number": 432,
        "name": "Queen",
        "song": "We Are The Champions"
    },
    {
        "number": 433,
        "name": "De Dijk",
        "song": "Mag Het Licht Uit"
    },
    {
        "number": 434,
        "name": "ZZ Top",
        "song": "La Grange"
    },
    {
        "number": 435,
        "name": "Bronski Beat",
        "song": "Smalltown Boy"
    },
    {
        "number": 436,
        "name": "George Michael",
        "song": "Jesus To A Child"
    },
    {
        "number": 437,
        "name": "Oasis",
        "song": "Champagne Supernova"
    },
    {
        "number": 438,
        "name": "Di-rect",
        "song": "How My Heart Was Won"
    },
    {
        "number": 439,
        "name": "Stef Bos",
        "song": "Is Dit Nu Later"
    },
    {
        "number": 440,
        "name": "Lewis Capaldi",
        "song": "Someone You Loved"
    },
    {
        "number": 441,
        "name": "Guns N' Roses",
        "song": "Knockin' On Heaven's Door"
    },
    {
        "number": 442,
        "name": "AC/DC",
        "song": "Back In Black"
    },
    {
        "number": 443,
        "name": "Metallica",
        "song": "Sad But True"
    },
    {
        "number": 444,
        "name": "Toto",
        "song": "Stop Loving You"
    },
    {
        "number": 445,
        "name": "Ede Staal",
        "song": "Het Het Nog Nooit Zo Donker West"
    },
    {
        "number": 446,
        "name": "Boxer Rebellion",
        "song": "Diamonds"
    },
    {
        "number": 447,
        "name": "Evanescence",
        "song": "Bring Me To Life"
    },
    {
        "number": 448,
        "name": "Muse",
        "song": "Supermassive Black Hole"
    },
    {
        "number": 449,
        "name": "Racoon",
        "song": "Het Is Al Laat Toch"
    },
    {
        "number": 450,
        "name": "Linkin Park",
        "song": "Breaking The Habit"
    },
    {
        "number": 451,
        "name": "White Stripes",
        "song": "Seven Nation Army"
    },
    {
        "number": 452,
        "name": "Pearl Jam",
        "song": "Even Flow"
    },
    {
        "number": 453,
        "name": "Hannah Mae",
        "song": "Waterdicht"
    },
    {
        "number": 454,
        "name": "Bill Withers",
        "song": "Ain't No Sunshine"
    },
    {
        "number": 455,
        "name": "Eagles",
        "song": "One Of These Nights"
    },
    {
        "number": 456,
        "name": "Froukje",
        "song": "Ik Wil Dansen"
    },
    {
        "number": 457,
        "name": "Doe Maar",
        "song": "Smoorverliefd"
    },
    {
        "number": 458,
        "name": "Billie Eilish",
        "song": "Bad Guy"
    },
    {
        "number": 459,
        "name": "Andr\u00e9 Hazes",
        "song": "Zeg Maar Niets Meer"
    },
    {
        "number": 460,
        "name": "Het Goede Doel",
        "song": "Alles Geprobeerd"
    },
    {
        "number": 461,
        "name": "John Denver",
        "song": "Annie's Song"
    },
    {
        "number": 462,
        "name": "Radiohead",
        "song": "Exit Music (For A Film)"
    },
    {
        "number": 463,
        "name": "ABBA",
        "song": "Happy New Year"
    },
    {
        "number": 464,
        "name": "Coolio",
        "song": "Gangsta's Paradise"
    },
    {
        "number": 465,
        "name": "Spinvis",
        "song": "Kom Terug"
    },
    {
        "number": 466,
        "name": "Pink Floyd",
        "song": "Money"
    },
    {
        "number": 467,
        "name": "Imagine Dragons",
        "song": "Believer"
    },
    {
        "number": 468,
        "name": "Acda & De Munnik",
        "song": "Ren Lenny Ren"
    },
    {
        "number": 469,
        "name": "Anita Meyer",
        "song": "Why Tell Me Why"
    },
    {
        "number": 470,
        "name": "Hero",
        "song": "Toen Ik Je Zag"
    },
    {
        "number": 471,
        "name": "Queen",
        "song": "Radio Ga Ga"
    },
    {
        "number": 472,
        "name": "Talking Heads",
        "song": "Slippery People (Live)"
    },
    {
        "number": 473,
        "name": "Chef'Special",
        "song": "In Your Arms"
    },
    {
        "number": 474,
        "name": "De Dijk",
        "song": "Ik Kan Het Niet Alleen"
    },
    {
        "number": 475,
        "name": "Police",
        "song": "Roxanne"
    },
    {
        "number": 476,
        "name": "White Lies",
        "song": "Time to give"
    },
    {
        "number": 477,
        "name": "David Bowie",
        "song": "Life On Mars"
    },
    {
        "number": 478,
        "name": "ABBA",
        "song": "Thank You For The Music"
    },
    {
        "number": 479,
        "name": "Iron Maiden",
        "song": "Wasted Years"
    },
    {
        "number": 480,
        "name": "Golden Earring",
        "song": "Long Blond Animal"
    },
    {
        "number": 481,
        "name": "Talking Heads",
        "song": "Psycho Killer"
    },
    {
        "number": 482,
        "name": "New Order",
        "song": "Blue Monday"
    },
    {
        "number": 483,
        "name": "Taylor Swift",
        "song": "Anti-Hero"
    },
    {
        "number": 484,
        "name": "Foreigner",
        "song": "I Want To Know What Love Is"
    },
    {
        "number": 485,
        "name": "Fleetwood Mac",
        "song": "Don't Stop"
    },
    {
        "number": 486,
        "name": "Adele",
        "song": "When We Were Young"
    },
    {
        "number": 487,
        "name": "Peter Schilling",
        "song": "Major Tom (V\u00f6llig Losgel\u00f6st)"
    },
    {
        "number": 488,
        "name": "Coldplay",
        "song": "Paradise"
    },
    {
        "number": 489,
        "name": "War On Drugs",
        "song": "Thinking Of A Place"
    },
    {
        "number": 490,
        "name": "Stranglers",
        "song": "Golden Brown"
    },
    {
        "number": 491,
        "name": "Boudewijn De Groot",
        "song": "De Vondeling Van Ameland"
    },
    {
        "number": 492,
        "name": "Linkin Park & Jay Z",
        "song": "Numb/Encore"
    },
    {
        "number": 493,
        "name": "London Grammar",
        "song": "Strong"
    },
    {
        "number": 494,
        "name": "Stromae",
        "song": "Papaoutai"
    },
    {
        "number": 495,
        "name": "Novastar",
        "song": "Wrong"
    },
    {
        "number": 496,
        "name": "Tenacious D",
        "song": "Tribute"
    },
    {
        "number": 497,
        "name": "U2",
        "song": "New Year's Day"
    },
    {
        "number": 498,
        "name": "Linkin Park",
        "song": "The Emptiness Machine"
    },
    {
        "number": 499,
        "name": "Iron Maiden",
        "song": "The Trooper"
    },
    {
        "number": 500,
        "name": "Mumford & Sons",
        "song": "Little Lion Man"
    },
    {
        "number": 501,
        "name": "Eagles",
        "song": "Take It Easy"
    },
    {
        "number": 502,
        "name": "Scorpions",
        "song": "Still Loving You"
    },
    {
        "number": 503,
        "name": "Bruce Springsteen",
        "song": "Glory Days"
    },
    {
        "number": 504,
        "name": "Bl\u00f8f",
        "song": "Zo Stil"
    },
    {
        "number": 505,
        "name": "Vangelis",
        "song": "Conquest Of Paradise"
    },
    {
        "number": 506,
        "name": "Eminem",
        "song": "Real Slim Shady"
    },
    {
        "number": 507,
        "name": "Heart",
        "song": "Alone"
    },
    {
        "number": 508,
        "name": "Bonnie Tyler",
        "song": "Total Eclipse Of The Heart"
    },
    {
        "number": 509,
        "name": "Police",
        "song": "Message In A Bottle"
    },
    {
        "number": 510,
        "name": "ABBA",
        "song": "Waterloo"
    },
    {
        "number": 511,
        "name": "Bl\u00f8f & Counting Crows",
        "song": "Holiday In Spain"
    },
    {
        "number": 512,
        "name": "Crowded House",
        "song": "Don't Dream It's Over"
    },
    {
        "number": 513,
        "name": "De Dijk",
        "song": "Groot Hart"
    },
    {
        "number": 514,
        "name": "Bankzitters",
        "song": "Is Dat Nou Echt?"
    },
    {
        "number": 515,
        "name": "Radiohead",
        "song": "No Surprises"
    },
    {
        "number": 516,
        "name": "America",
        "song": "A Horse With No Name"
    },
    {
        "number": 517,
        "name": "George Michael",
        "song": "Cowboys And Angels"
    },
    {
        "number": 518,
        "name": "Taylor Swift",
        "song": "Cruel Summer"
    },
    {
        "number": 519,
        "name": "Pink Floyd",
        "song": "High Hopes"
    },
    {
        "number": 520,
        "name": "Gotye ft. Kimbra",
        "song": "Somebody That I Used To Know"
    },
    {
        "number": 521,
        "name": "10cc",
        "song": "I'm Not In Love"
    },
    {
        "number": 522,
        "name": "Muse",
        "song": "Starlight"
    },
    {
        "number": 523,
        "name": "Golden Earrings",
        "song": "Just A Little Bit Of Peace In My Heart"
    },
    {
        "number": 524,
        "name": "Teddy Swims",
        "song": "The Door"
    },
    {
        "number": 525,
        "name": "Billy Joel",
        "song": "Leningrad"
    },
    {
        "number": 526,
        "name": "Imagine Dragons",
        "song": "Radioactive"
    },
    {
        "number": 527,
        "name": "Bl\u00f8f",
        "song": "Omarm"
    },
    {
        "number": 528,
        "name": "Claude",
        "song": "Ladada (Mon Dernier Mot)"
    },
    {
        "number": 529,
        "name": "2Pac",
        "song": "Changes"
    },
    {
        "number": 530,
        "name": "AC/DC",
        "song": "You Shook Me All Night Long"
    },
    {
        "number": 531,
        "name": "Boudewijn De Groot",
        "song": "Welterusten, Mijnheer De President"
    },
    {
        "number": 532,
        "name": "Eurythmics",
        "song": "Sweet Dreams (Are Made Of This)"
    },
    {
        "number": 533,
        "name": "Elton John",
        "song": "Circle Of Life"
    },
    {
        "number": 534,
        "name": "Het Goede Doel",
        "song": "Belgi\u00eb"
    },
    {
        "number": 535,
        "name": "Supertramp",
        "song": "Dreamer"
    },
    {
        "number": 536,
        "name": "Eminem",
        "song": "Without Me"
    },
    {
        "number": 537,
        "name": "Muse",
        "song": "Plug In Baby"
    },
    {
        "number": 538,
        "name": "Joy Division",
        "song": "Love Will Tear Us Apart"
    },
    {
        "number": 539,
        "name": "Editors",
        "song": "Smokers Outside The Hospital Doors"
    },
    {
        "number": 540,
        "name": "Neil Young",
        "song": "Old Man"
    },
    {
        "number": 541,
        "name": "Rolling Stones",
        "song": "Wild Horses"
    },
    {
        "number": 542,
        "name": "Linkin Park",
        "song": "One More Light"
    },
    {
        "number": 543,
        "name": "Taylor Swift",
        "song": "Cardigan"
    },
    {
        "number": 544,
        "name": "Sam Fender",
        "song": "Seventeen Going Under"
    },
    {
        "number": 545,
        "name": "Adele",
        "song": "Hometown Glory"
    },
    {
        "number": 546,
        "name": "Rob de Nijs",
        "song": "Het Werd Zomer"
    },
    {
        "number": 547,
        "name": "Cure",
        "song": "Lullaby"
    },
    {
        "number": 548,
        "name": "Rowwen H\u00e8ze",
        "song": "Limburg"
    },
    {
        "number": 549,
        "name": "War On Drugs",
        "song": "Under The Pressure"
    },
    {
        "number": 550,
        "name": "Earth, Wind & Fire",
        "song": "Fantasy"
    },
    {
        "number": 551,
        "name": "Cats",
        "song": "Lea"
    },
    {
        "number": 552,
        "name": "Bruce Springsteen",
        "song": "Trapped (Live)"
    },
    {
        "number": 553,
        "name": "Frankie Goes To Hollywood",
        "song": "The Power Of Love"
    },
    {
        "number": 554,
        "name": "Amy MacDonald",
        "song": "This Is The Life"
    },
    {
        "number": 555,
        "name": "De Staat",
        "song": "Witch Doctor"
    },
    {
        "number": 556,
        "name": "Phil Collins",
        "song": "You'll Be In My Heart"
    },
    {
        "number": 557,
        "name": "Doors",
        "song": "The End"
    },
    {
        "number": 558,
        "name": "Van Morrison",
        "song": "Brown Eyed Girl"
    },
    {
        "number": 559,
        "name": "Liquido",
        "song": "Narcotic"
    },
    {
        "number": 560,
        "name": "George Michael",
        "song": "A Different Corner"
    },
    {
        "number": 561,
        "name": "Bruce Springsteen",
        "song": "Thunder Road"
    },
    {
        "number": 562,
        "name": "Orchestral Manoeuvres In The Dark",
        "song": "Maid Of Orleans"
    },
    {
        "number": 563,
        "name": "Eric Clapton",
        "song": "Layla (Unplugged)"
    },
    {
        "number": 564,
        "name": "Noah Kahan",
        "song": "Stick Season"
    },
    {
        "number": 565,
        "name": "Neil Young",
        "song": "Rockin' In The Free World"
    },
    {
        "number": 566,
        "name": "Massive Attack",
        "song": "Unfinished Sympathy"
    },
    {
        "number": 567,
        "name": "Herbert Gr\u00f6nemeyer",
        "song": "Halt Mich"
    },
    {
        "number": 568,
        "name": "Doors",
        "song": "L.A. Woman"
    },
    {
        "number": 569,
        "name": "Avicii",
        "song": "Levels"
    },
    {
        "number": 570,
        "name": "Neet O\u00e9t Lottum",
        "song": "Hald Mich 's Vas"
    },
    {
        "number": 571,
        "name": "Green Day",
        "song": "Wake Me Up When September Ends"
    },
    {
        "number": 572,
        "name": "Seal",
        "song": "Kiss From A Rose"
    },
    {
        "number": 573,
        "name": "Neil Diamond",
        "song": "I Am...I Said"
    },
    {
        "number": 574,
        "name": "INXS",
        "song": "Never Tear Us Apart"
    },
    {
        "number": 575,
        "name": "Alice In Chains",
        "song": "Would"
    },
    {
        "number": 576,
        "name": "Bruce Springsteen",
        "song": "Born In The Usa"
    },
    {
        "number": 577,
        "name": "Kirsty Maccoll & Pogues",
        "song": "Fairytale Of New York"
    },
    {
        "number": 578,
        "name": "Taylor Swift",
        "song": "Shake It Off"
    },
    {
        "number": 579,
        "name": "Rob de Nijs",
        "song": "Banger Hart"
    },
    {
        "number": 580,
        "name": "Nightwish",
        "song": "Elan"
    },
    {
        "number": 581,
        "name": "Rolling Stones",
        "song": "You Can't Always Get What You Want"
    },
    {
        "number": 582,
        "name": "Red Hot Chili Peppers",
        "song": "Otherside"
    },
    {
        "number": 583,
        "name": "Beatles",
        "song": "Come Together"
    },
    {
        "number": 584,
        "name": "Joe Cocker",
        "song": "With A Little Help From My Friends"
    },
    {
        "number": 585,
        "name": "Don McLean",
        "song": "American Pie"
    },
    {
        "number": 586,
        "name": "Foo Fighters",
        "song": "Learn to fly"
    },
    {
        "number": 587,
        "name": "Miley Cyrus",
        "song": "Flowers"
    },
    {
        "number": 588,
        "name": "Lex Uiting",
        "song": "Nao 't Zuuje"
    },
    {
        "number": 589,
        "name": "Bl\u00f8f",
        "song": "Liefs Uit Londen"
    },
    {
        "number": 590,
        "name": "Robbie Williams",
        "song": "Feel"
    },
    {
        "number": 591,
        "name": "Tina Turner",
        "song": "The Best"
    },
    {
        "number": 592,
        "name": "Anouk",
        "song": "Lost"
    },
    {
        "number": 593,
        "name": "George Michael",
        "song": "Faith"
    },
    {
        "number": 594,
        "name": "Daniel Lohues",
        "song": "Hier Kom Ik Weg"
    },
    {
        "number": 595,
        "name": "Massive Attack",
        "song": "Teardrop"
    },
    {
        "number": 596,
        "name": "Paul de Leeuw",
        "song": "'k Heb Je Lief"
    },
    {
        "number": 597,
        "name": "Red Hot Chili Peppers",
        "song": "Snow (Hey Oh)"
    },
    {
        "number": 598,
        "name": "Chris Rea",
        "song": "Driving Home For Christmas"
    },
    {
        "number": 599,
        "name": "Gorillaz",
        "song": "Feel Good Inc."
    },
    {
        "number": 600,
        "name": "Fish",
        "song": "A Gentleman's Excuse Me"
    },
    {
        "number": 601,
        "name": "Acda & De Munnik",
        "song": "Morgen Wordt Fantastisch"
    },
    {
        "number": 602,
        "name": "Sting",
        "song": "Shape Of My Heart"
    },
    {
        "number": 603,
        "name": "Nirvana",
        "song": "Where Did You Sleep Last Night (unplugged)"
    },
    {
        "number": 604,
        "name": "Buena Vista Social Club",
        "song": "Chan Chan"
    },
    {
        "number": 605,
        "name": "Queen",
        "song": "Hammer To Fall"
    },
    {
        "number": 606,
        "name": "Korn",
        "song": "Freak On A Leash"
    },
    {
        "number": 607,
        "name": "Guus Meeuwis",
        "song": "Geef Mij Je Angst"
    },
    {
        "number": 608,
        "name": "Adele",
        "song": "Easy on me"
    },
    {
        "number": 609,
        "name": "Suzan & Freek",
        "song": "Als Het Avond Is"
    },
    {
        "number": 610,
        "name": "Michael Jackson",
        "song": "Smooth Criminal"
    },
    {
        "number": 611,
        "name": "Frank Boeijen",
        "song": "De Verzoening"
    },
    {
        "number": 612,
        "name": "Johnny Cash",
        "song": "I Walk The Line"
    },
    {
        "number": 613,
        "name": "Kings Of Leon",
        "song": "Sex On Fire"
    },
    {
        "number": 614,
        "name": "Fleetwood Mac",
        "song": "Albatross"
    },
    {
        "number": 615,
        "name": "Meat Loaf",
        "song": "I'd Do Anything For Love (But I Won't Do That)"
    },
    {
        "number": 616,
        "name": "John Legend",
        "song": "All Of Me"
    },
    {
        "number": 617,
        "name": "Gerry & The Pacemakers",
        "song": "You'll Never Walk Alone"
    },
    {
        "number": 618,
        "name": "David Bowie & Tina Turner",
        "song": "Tonight (Live)"
    },
    {
        "number": 619,
        "name": "Madonna",
        "song": "Like A Prayer"
    },
    {
        "number": 620,
        "name": "Alice Cooper",
        "song": "Halo Of Flies"
    },
    {
        "number": 621,
        "name": "Elvis Costello",
        "song": "She"
    },
    {
        "number": 622,
        "name": "Guus Meeuwis",
        "song": "Dat Komt Door Jou"
    },
    {
        "number": 623,
        "name": "Toto",
        "song": "Rosanna"
    },
    {
        "number": 624,
        "name": "Taylor Swift",
        "song": "Love Story"
    },
    {
        "number": 625,
        "name": "Blue \u00d6yster Cult",
        "song": "(Don't Fear) The Reaper"
    },
    {
        "number": 626,
        "name": "Black Keys",
        "song": "Little Black Submarines"
    },
    {
        "number": 627,
        "name": "M\u00e5neskin",
        "song": "THE LONELIEST"
    },
    {
        "number": 628,
        "name": "Mumford & Sons",
        "song": "The Cave"
    },
    {
        "number": 629,
        "name": "Guns N' Roses",
        "song": "Patience"
    },
    {
        "number": 630,
        "name": "Bob Marley & The Wailers",
        "song": "No Woman No Cry (Live)"
    },
    {
        "number": 631,
        "name": "Eric Clapton",
        "song": "Wonderful Tonight"
    },
    {
        "number": 632,
        "name": "Johnny Cash",
        "song": "Folsom Prison Blues"
    },
    {
        "number": 633,
        "name": "Whitney Houston",
        "song": "I Will Always Love You"
    },
    {
        "number": 634,
        "name": "Chef'Special",
        "song": "Amigo"
    },
    {
        "number": 635,
        "name": "Don Henley",
        "song": "The Boys Of Summer"
    },
    {
        "number": 636,
        "name": "Green Day",
        "song": "Good Riddance (Time Of Your Life)"
    },
    {
        "number": 637,
        "name": "Natasha Bedingfield",
        "song": "Unwritten"
    },
    {
        "number": 638,
        "name": "Billie Eilish",
        "song": "Happier Than Ever"
    },
    {
        "number": 639,
        "name": "Valensia",
        "song": "Gaia"
    },
    {
        "number": 640,
        "name": "Doe Maar",
        "song": "Belle Helene"
    },
    {
        "number": 641,
        "name": "Iron Maiden",
        "song": "Can I Play With Madness"
    },
    {
        "number": 642,
        "name": "Europe",
        "song": "The Final Countdown"
    },
    {
        "number": 643,
        "name": "Muse",
        "song": "Bliss"
    },
    {
        "number": 644,
        "name": "Queen",
        "song": "It's A Beautiful Day"
    },
    {
        "number": 645,
        "name": "Al Stewart",
        "song": "Year Of The Cat"
    },
    {
        "number": 646,
        "name": "Tina Turner",
        "song": "Private Dancer"
    },
    {
        "number": 647,
        "name": "Elvis Presley",
        "song": "Burning Love"
    },
    {
        "number": 648,
        "name": "Alanis Morissette",
        "song": "Ironic"
    },
    {
        "number": 649,
        "name": "R.E.M.",
        "song": "Nightswimming"
    },
    {
        "number": 650,
        "name": "David Bowie",
        "song": "China Girl"
    },
    {
        "number": 651,
        "name": "Avicii",
        "song": "Hey Brother"
    },
    {
        "number": 652,
        "name": "Talk Talk",
        "song": "Such A Shame"
    },
    {
        "number": 653,
        "name": "Guus Meeuwis & Vagant",
        "song": "Het Is Een Nacht (Levensecht)"
    },
    {
        "number": 654,
        "name": "Cats",
        "song": "One Way Wind"
    },
    {
        "number": 655,
        "name": "Fleetwood Mac",
        "song": "Tusk"
    },
    {
        "number": 656,
        "name": "ABBA",
        "song": "I Have A Dream"
    },
    {
        "number": 657,
        "name": "Tame Impala",
        "song": "The Less I Know The Better"
    },
    {
        "number": 658,
        "name": "Red Hot Chili Peppers",
        "song": "Scar Tissue"
    },
    {
        "number": 659,
        "name": "Bon Jovi",
        "song": "Always"
    },
    {
        "number": 660,
        "name": "Ennio Morricone",
        "song": "Once Upon A Time In The West"
    },
    {
        "number": 661,
        "name": "Green Day",
        "song": "American idiot"
    },
    {
        "number": 662,
        "name": "Kensington",
        "song": "Streets"
    },
    {
        "number": 663,
        "name": "My Chemical Romance",
        "song": "Welcome To The Black Parade"
    },
    {
        "number": 664,
        "name": "Simple Minds",
        "song": "New Gold Dream"
    },
    {
        "number": 665,
        "name": "George Michael",
        "song": "Freedom! '90"
    },
    {
        "number": 666,
        "name": "Duncan Laurence",
        "song": "Arcade"
    },
    {
        "number": 667,
        "name": "Krezip",
        "song": "Sweet Goodbyes"
    },
    {
        "number": 668,
        "name": "Andrea Bocelli & Sarah Brightman",
        "song": "Time To Say Goodbye"
    },
    {
        "number": 669,
        "name": "Blur",
        "song": "Song 2"
    },
    {
        "number": 670,
        "name": "Led Zeppelin",
        "song": "Immigrant Song"
    },
    {
        "number": 671,
        "name": "Simply Red",
        "song": "Holding Back The Years"
    },
    {
        "number": 672,
        "name": "Golden Earring",
        "song": "Going To The Run"
    },
    {
        "number": 673,
        "name": "De Dijk",
        "song": "Onderuit"
    },
    {
        "number": 674,
        "name": "Pink Floyd",
        "song": "Us And Them"
    },
    {
        "number": 675,
        "name": "Eva Cassidy",
        "song": "Fields Of Gold"
    },
    {
        "number": 676,
        "name": "Kane",
        "song": "Rain Down On Me"
    },
    {
        "number": 677,
        "name": "Queen",
        "song": "These Are The Days Of Our Lives"
    },
    {
        "number": 678,
        "name": "Leonard Cohen",
        "song": "Suzanne"
    },
    {
        "number": 679,
        "name": "Acda & De Munnik",
        "song": "Als Het Vuur Gedoofd Is"
    },
    {
        "number": 680,
        "name": "4 Non Blondes",
        "song": "What's Up"
    },
    {
        "number": 681,
        "name": "10cc",
        "song": "Dreadlock Holiday"
    },
    {
        "number": 682,
        "name": "Michael Jackson",
        "song": "Heal The World"
    },
    {
        "number": 683,
        "name": "Acda & De Munnik",
        "song": "De Kapitein Deel II"
    },
    {
        "number": 684,
        "name": "Maroon 5",
        "song": "Memories"
    },
    {
        "number": 685,
        "name": "Stromae",
        "song": "Alors On Danse"
    },
    {
        "number": 686,
        "name": "Racoon",
        "song": "De Echte Vent"
    },
    {
        "number": 687,
        "name": "Marvin Gaye",
        "song": "What's Going On"
    },
    {
        "number": 688,
        "name": "Santana",
        "song": "Samba Pa Ti"
    },
    {
        "number": 689,
        "name": "Dolly Parton",
        "song": "I Will Always Love You"
    },
    {
        "number": 690,
        "name": "John Mayer",
        "song": "Slow Dancing In A Burning Room"
    },
    {
        "number": 691,
        "name": "One Direction",
        "song": "Best Song Ever"
    },
    {
        "number": 692,
        "name": "Michael Jackson",
        "song": "Dirty Diana"
    },
    {
        "number": 693,
        "name": "Dire Straits",
        "song": "On Every Street"
    },
    {
        "number": 694,
        "name": "Ike & Tina Turner",
        "song": "River Deep Mountain High"
    },
    {
        "number": 695,
        "name": "Acda & De Munnik",
        "song": "Niet Of Nooit Geweest"
    },
    {
        "number": 696,
        "name": "Bee Gees",
        "song": "Massachusetts"
    },
    {
        "number": 697,
        "name": "Herbert Gr\u00f6nemeyer",
        "song": "Der Weg"
    },
    {
        "number": 698,
        "name": "Prince & The Revolution",
        "song": "When Doves Cry"
    },
    {
        "number": 699,
        "name": "Sting",
        "song": "Russians"
    },
    {
        "number": 700,
        "name": "Prince",
        "song": "Sign O'The Times"
    },
    {
        "number": 701,
        "name": "ABBA",
        "song": "One Of Us"
    },
    {
        "number": 702,
        "name": "Franz Ferdinand",
        "song": "Take Me Out"
    },
    {
        "number": 703,
        "name": "Aretha Franklin",
        "song": "I Say A Little Prayer"
    },
    {
        "number": 704,
        "name": "Aerosmith",
        "song": "I Don't Want To Miss A Thing"
    },
    {
        "number": 705,
        "name": "Doors",
        "song": "Light My Fire"
    },
    {
        "number": 706,
        "name": "Van Halen",
        "song": "Jump"
    },
    {
        "number": 707,
        "name": "Amy Winehouse",
        "song": "Rehab"
    },
    {
        "number": 708,
        "name": "Billie Eilish",
        "song": "Everything I Wanted"
    },
    {
        "number": 709,
        "name": "Nick Cave & Kylie Minogue",
        "song": "Where The Wild Roses Grow"
    },
    {
        "number": 710,
        "name": "Genesis",
        "song": "Firth Of Fifth"
    },
    {
        "number": 711,
        "name": "Rammstein",
        "song": "Mutter"
    },
    {
        "number": 712,
        "name": "Art Garfunkel",
        "song": "Bright Eyes"
    },
    {
        "number": 713,
        "name": "Passenger",
        "song": "Let Her Go"
    },
    {
        "number": 714,
        "name": "Charly Lownoise & Mental Theo",
        "song": "Wonderful Days"
    },
    {
        "number": 715,
        "name": "Moby",
        "song": "Porcelain"
    },
    {
        "number": 716,
        "name": "Tears For Fears & Oleta Adams",
        "song": "Woman In Chains"
    },
    {
        "number": 717,
        "name": "ABBA",
        "song": "Fernando"
    },
    {
        "number": 718,
        "name": "Adele",
        "song": "Chasing Pavements"
    },
    {
        "number": 719,
        "name": "Duran Duran",
        "song": "Ordinary World"
    },
    {
        "number": 720,
        "name": "Cat Stevens",
        "song": "Morning Has Broken"
    },
    {
        "number": 721,
        "name": "Prince & The Revolution",
        "song": "Sometimes It Snows In April"
    },
    {
        "number": 722,
        "name": "Arctic Monkeys",
        "song": "I Bet You Look Good On The Dancefloor"
    },
    {
        "number": 723,
        "name": "Gerry Rafferty",
        "song": "Baker Street"
    },
    {
        "number": 724,
        "name": "Fleetwood Mac",
        "song": "Rhiannon (Will You Ever Win)"
    },
    {
        "number": 725,
        "name": "Queen",
        "song": "Crazy Little Thing Called Love"
    },
    {
        "number": 726,
        "name": "Silk Sonic",
        "song": "Leave The Door Open"
    },
    {
        "number": 727,
        "name": "Prince",
        "song": "1999"
    },
    {
        "number": 728,
        "name": "Ozzy Osbourne",
        "song": "No More Tears"
    },
    {
        "number": 729,
        "name": "Cure",
        "song": "Boys Don't Cry"
    },
    {
        "number": 730,
        "name": "ABBA",
        "song": "Take A Chance On Me"
    },
    {
        "number": 731,
        "name": "Boudewijn De Groot",
        "song": "Jimmy"
    },
    {
        "number": 732,
        "name": "ABBA",
        "song": "Voulez-Vous"
    },
    {
        "number": 733,
        "name": "Status Quo",
        "song": "Whatever You Want"
    },
    {
        "number": 734,
        "name": "Suzan & Freek",
        "song": "Goud"
    },
    {
        "number": 735,
        "name": "Beatles",
        "song": "Strawberry Fields Forever"
    },
    {
        "number": 736,
        "name": "Edith Piaf",
        "song": "Non, Je Ne Regrette Rien"
    },
    {
        "number": 737,
        "name": "Live",
        "song": "Overcome"
    },
    {
        "number": 738,
        "name": "Elton John",
        "song": "Nikita"
    },
    {
        "number": 739,
        "name": "Rolling Stones ft. Lady Gaga & Stevie Wonder",
        "song": "Sweet Sounds Of Heaven (Albumversie)"
    },
    {
        "number": 740,
        "name": "Taylor Swift",
        "song": "Willow"
    },
    {
        "number": 741,
        "name": "Simon & Garfunkel",
        "song": "Mrs. Robinson"
    },
    {
        "number": 742,
        "name": "Michael Jackson",
        "song": "They Don't Care About Us"
    },
    {
        "number": 743,
        "name": "De Dijk",
        "song": "Binnen Zonder Kloppen"
    },
    {
        "number": 744,
        "name": "Portishead",
        "song": "Glory Box"
    },
    {
        "number": 745,
        "name": "Pink Floyd",
        "song": "Hey You"
    },
    {
        "number": 746,
        "name": "2Pac ft. Dr. Dre",
        "song": "California Love"
    },
    {
        "number": 747,
        "name": "Adele",
        "song": "Million Years Ago"
    },
    {
        "number": 748,
        "name": "Beatles",
        "song": "Something"
    },
    {
        "number": 749,
        "name": "John Denver",
        "song": "Leaving On A Jetplane"
    },
    {
        "number": 750,
        "name": "De Kast",
        "song": "In Nije Dei"
    },
    {
        "number": 751,
        "name": "Bon Jovi",
        "song": "It's My Life"
    },
    {
        "number": 752,
        "name": "Derek & The Dominos",
        "song": "Layla"
    },
    {
        "number": 753,
        "name": "Mumford & Sons",
        "song": "I Will Wait"
    },
    {
        "number": 754,
        "name": "Offspring",
        "song": "Self Esteem"
    },
    {
        "number": 755,
        "name": "Lynyrd Skynyrd",
        "song": "Sweet Home Alabama"
    },
    {
        "number": 756,
        "name": "Florence + The Machine",
        "song": "Dog Days Are Over"
    },
    {
        "number": 757,
        "name": "ABBA",
        "song": "Knowing Me Knowing You"
    },
    {
        "number": 758,
        "name": "Marillion",
        "song": "Lavender"
    },
    {
        "number": 759,
        "name": "Simple Minds",
        "song": "Waterfront"
    },
    {
        "number": 760,
        "name": "Melissa Etheridge",
        "song": "Like The Way I Do"
    },
    {
        "number": 761,
        "name": "Elton John",
        "song": "Goodbye Yellow Brick Road"
    },
    {
        "number": 762,
        "name": "Bryan Adams",
        "song": "(Everything I Do) I Do It For You"
    },
    {
        "number": 763,
        "name": "Beatles",
        "song": "Penny Lane"
    },
    {
        "number": 764,
        "name": "Suzan & Freek & Snelle",
        "song": "De Overkant"
    },
    {
        "number": 765,
        "name": "John Mayer",
        "song": "Gravity"
    },
    {
        "number": 766,
        "name": "Queen",
        "song": "Breakthru"
    },
    {
        "number": 767,
        "name": "Black Pumas",
        "song": "Colors"
    },
    {
        "number": 768,
        "name": "Crosby, Stills, Nash & Young",
        "song": "Our House"
    },
    {
        "number": 769,
        "name": "Louis Armstrong",
        "song": "What A Wonderful World"
    },
    {
        "number": 770,
        "name": "Pink ft. Nate Ruess",
        "song": "Just Give Me A Reason"
    },
    {
        "number": 771,
        "name": "Rolling Stones",
        "song": "She's A Rainbow"
    },
    {
        "number": 772,
        "name": "Rag'n'Bone Man",
        "song": "Human"
    },
    {
        "number": 773,
        "name": "Dean Lewis",
        "song": "How Do I Say Goodbye"
    },
    {
        "number": 774,
        "name": "Rowwen H\u00e8ze",
        "song": "Auto Vliegtuug"
    },
    {
        "number": 775,
        "name": "Van Halen",
        "song": "Runnin' With The Devil"
    },
    {
        "number": 776,
        "name": "Pink",
        "song": "What About Us"
    },
    {
        "number": 777,
        "name": "Henk Westbroek",
        "song": "Zelfs Je Naam Is Mooi"
    },
    {
        "number": 778,
        "name": "Paul de Leeuw & Simone Kleinsma",
        "song": "Zonder Jou"
    },
    {
        "number": 779,
        "name": "Van Morrison",
        "song": "Have I Told You Lately"
    },
    {
        "number": 780,
        "name": "Billie Eilish",
        "song": "Birds Of A Feather"
    },
    {
        "number": 781,
        "name": "Cure",
        "song": "Friday I'm In Love"
    },
    {
        "number": 782,
        "name": "Mariah Carey",
        "song": "All I Want For Christmas Is You"
    },
    {
        "number": 783,
        "name": "Herman Van Veen",
        "song": "Liefde Van Later"
    },
    {
        "number": 784,
        "name": "Cat Stevens",
        "song": "Father And Son"
    },
    {
        "number": 785,
        "name": "Poema's",
        "song": "Zij Maakt Het Verschil"
    },
    {
        "number": 786,
        "name": "Bee Gees",
        "song": "More Than A Woman"
    },
    {
        "number": 787,
        "name": "David Bowie",
        "song": "Let's Dance"
    },
    {
        "number": 788,
        "name": "Neil Young",
        "song": "Like A Hurricane"
    },
    {
        "number": 789,
        "name": "Frank Boeijen",
        "song": "Zwart-Wit"
    },
    {
        "number": 790,
        "name": "Men At Work",
        "song": "Down Under"
    },
    {
        "number": 791,
        "name": "Dolly Parton",
        "song": "9 To 5"
    },
    {
        "number": 792,
        "name": "Santana",
        "song": "She's Not There"
    },
    {
        "number": 793,
        "name": "Guns N' Roses",
        "song": "Don't Cry"
    },
    {
        "number": 794,
        "name": "Supertramp",
        "song": "Give A Little Bit"
    },
    {
        "number": 795,
        "name": "Guns N' Roses",
        "song": "Civil War"
    },
    {
        "number": 796,
        "name": "Dire Straits",
        "song": "Tunnel Of Love"
    },
    {
        "number": 797,
        "name": "Talking Heads",
        "song": "Once In A Lifetime"
    },
    {
        "number": 798,
        "name": "John Mayer",
        "song": "Daughters"
    },
    {
        "number": 799,
        "name": "Porcupine Tree",
        "song": "Arriving Somewhere But Not Here"
    },
    {
        "number": 800,
        "name": "Bruce Springsteen",
        "song": "Jersey Girl (Live)"
    },
    {
        "number": 801,
        "name": "Depeche Mode",
        "song": "Personal Jesus"
    },
    {
        "number": 802,
        "name": "AC/DC",
        "song": "Let There Be Rock"
    },
    {
        "number": 803,
        "name": "The Gathering",
        "song": "Strange Machines"
    },
    {
        "number": 804,
        "name": "Alan Parsons Project",
        "song": "The Turn Of A Friendly Card"
    },
    {
        "number": 805,
        "name": "Bruce Springsteen",
        "song": "Jungleland"
    },
    {
        "number": 806,
        "name": "Froukje",
        "song": "Als Ik God Was"
    },
    {
        "number": 807,
        "name": "Stevie Wonder",
        "song": "Superstition"
    },
    {
        "number": 808,
        "name": "De Jeugd Van Tegenwoordig",
        "song": "Watskeburt"
    },
    {
        "number": 809,
        "name": "Keane",
        "song": "Sovereign Light Cafe"
    },
    {
        "number": 810,
        "name": "Eddie Vedder",
        "song": "Guaranteed"
    },
    {
        "number": 811,
        "name": "The Script",
        "song": "The Man Who Can't Be Moved"
    },
    {
        "number": 812,
        "name": "U2",
        "song": "I Will Follow (Live)"
    },
    {
        "number": 813,
        "name": "Nickelback",
        "song": "How You Remind Me"
    },
    {
        "number": 814,
        "name": "Metallica",
        "song": "The Unforgiven II"
    },
    {
        "number": 815,
        "name": "Queen",
        "song": "A Kind Of Magic"
    },
    {
        "number": 816,
        "name": "Imagine Dragons",
        "song": "Thunder"
    },
    {
        "number": 817,
        "name": "Pixies",
        "song": "Where Is My Mind"
    },
    {
        "number": 818,
        "name": "Eagles",
        "song": "Lyin' Eyes"
    },
    {
        "number": 819,
        "name": "Kinks",
        "song": "Lola (Live)"
    },
    {
        "number": 820,
        "name": "War On Drugs",
        "song": "Red Eyes"
    },
    {
        "number": 821,
        "name": "Rowwen H\u00e8ze",
        "song": "De Neus Umhoeg"
    },
    {
        "number": 822,
        "name": "Guus Meeuwis",
        "song": "Tranen Gelachen"
    },
    {
        "number": 823,
        "name": "George Michael",
        "song": "Father Figure"
    },
    {
        "number": 824,
        "name": "Spandau Ballet",
        "song": "Through The Barricades"
    },
    {
        "number": 825,
        "name": "Spandau Ballet",
        "song": "Gold"
    },
    {
        "number": 826,
        "name": "Ed Sheeran",
        "song": "Castle On The Hill"
    },
    {
        "number": 827,
        "name": "Joni Mitchell",
        "song": "Both Sides Now"
    },
    {
        "number": 828,
        "name": "Mark Knopfler",
        "song": "What It Is"
    },
    {
        "number": 829,
        "name": "Daniel Lohues",
        "song": "Prachtig Mooie Dag"
    },
    {
        "number": 830,
        "name": "Dusty Springfield",
        "song": "Son Of A Preacher Man"
    },
    {
        "number": 831,
        "name": "Niall Horan",
        "song": "This Town"
    },
    {
        "number": 832,
        "name": "Elvis Presley",
        "song": "I Just Can't Help Believin'"
    },
    {
        "number": 833,
        "name": "Macklemore",
        "song": "Hind's Hall"
    },
    {
        "number": 834,
        "name": "Bl\u00f8f",
        "song": "Blauwe Ruis"
    },
    {
        "number": 835,
        "name": "Ed Sheeran",
        "song": "Thinking Out Loud"
    },
    {
        "number": 836,
        "name": "Fleetwood Mac",
        "song": "Silver Springs"
    },
    {
        "number": 837,
        "name": "ABBA",
        "song": "Super Trouper"
    },
    {
        "number": 838,
        "name": "Maan",
        "song": "Ze Huilt Maar Ze Lacht"
    },
    {
        "number": 839,
        "name": "UB40",
        "song": "Red Red Wine"
    },
    {
        "number": 840,
        "name": "Madness",
        "song": "One Step Beyond"
    },
    {
        "number": 841,
        "name": "Ludovico Einaudi",
        "song": "Una Mattina"
    },
    {
        "number": 842,
        "name": "Bon Jovi",
        "song": "You Give Love A Bad Name"
    },
    {
        "number": 843,
        "name": "Focus",
        "song": "Hocus Pocus"
    },
    {
        "number": 844,
        "name": "Beastie Boys",
        "song": "Sabotage"
    },
    {
        "number": 845,
        "name": "Andr\u00e9 Hazes Jr.",
        "song": "Leef"
    },
    {
        "number": 846,
        "name": "Gilbert O'Sullivan",
        "song": "Nothing Rhymed"
    },
    {
        "number": 847,
        "name": "Dire Straits",
        "song": "Your Latest Trick"
    },
    {
        "number": 848,
        "name": "Beach Boys",
        "song": "Good Vibrations"
    },
    {
        "number": 849,
        "name": "Bastille",
        "song": "Pompeii"
    },
    {
        "number": 850,
        "name": "Mike Oldfield",
        "song": "Tubular Bells"
    },
    {
        "number": 851,
        "name": "Neil Diamond",
        "song": "Beautiful Noise"
    },
    {
        "number": 852,
        "name": "Carly Simon",
        "song": "You're So Vain"
    },
    {
        "number": 853,
        "name": "Foo Fighters",
        "song": "Walk"
    },
    {
        "number": 854,
        "name": "Racoon",
        "song": "Don't Give Up The Fight"
    },
    {
        "number": 855,
        "name": "Michael Jackson",
        "song": "Ben"
    },
    {
        "number": 856,
        "name": "U2",
        "song": "Running To Stand Still"
    },
    {
        "number": 857,
        "name": "Foo Fighters",
        "song": "My Hero (Live)"
    },
    {
        "number": 858,
        "name": "C\u00e9line Dion",
        "song": "It's All Coming Back To Me"
    },
    {
        "number": 859,
        "name": "Genesis",
        "song": "Follow You Follow Me"
    },
    {
        "number": 860,
        "name": "Queen",
        "song": "Thank God It's Christmas"
    },
    {
        "number": 861,
        "name": "Coldplay",
        "song": "Everglow"
    },
    {
        "number": 862,
        "name": "Queen",
        "song": "You're My Best Friend"
    },
    {
        "number": 863,
        "name": "Aretha Franklin",
        "song": "Respect"
    },
    {
        "number": 864,
        "name": "Tori Amos",
        "song": "Winter"
    },
    {
        "number": 865,
        "name": "Armin van Buuren ft. Trevor Guthrie",
        "song": "This Is What It Feels Like"
    },
    {
        "number": 866,
        "name": "Nits",
        "song": "In The Dutch Mountains"
    },
    {
        "number": 867,
        "name": "Jeff Wayne",
        "song": "The Eve Of The War"
    },
    {
        "number": 868,
        "name": "Davina Michelle",
        "song": "Duurt te lang"
    },
    {
        "number": 869,
        "name": "Amy Winehouse",
        "song": "Tears Dry On Their Own"
    },
    {
        "number": 870,
        "name": "Beatles",
        "song": "The Long And Winding Road"
    },
    {
        "number": 871,
        "name": "Rolling Stones",
        "song": "Start Me Up"
    },
    {
        "number": 872,
        "name": "Mark Ronson ft. Bruno Mars",
        "song": "Uptown Funk!"
    },
    {
        "number": 873,
        "name": "Venice",
        "song": "The Family Tree"
    },
    {
        "number": 874,
        "name": "Joe Jackson",
        "song": "Is She Really Going Out With Him? (Live)"
    },
    {
        "number": 875,
        "name": "Eagles",
        "song": "New Kid In Town"
    },
    {
        "number": 876,
        "name": "Fools Garden",
        "song": "Lemon Tree"
    },
    {
        "number": 877,
        "name": "Johnny Cash",
        "song": "A Boy Named Sue"
    },
    {
        "number": 878,
        "name": "Anouk",
        "song": "Michel"
    },
    {
        "number": 879,
        "name": "The Band",
        "song": "The Weight"
    },
    {
        "number": 880,
        "name": "Michael Jackson",
        "song": "Black Or White"
    },
    {
        "number": 881,
        "name": "Cockney Rebel",
        "song": "Sebastian"
    },
    {
        "number": 882,
        "name": "Enya",
        "song": "Only Time"
    },
    {
        "number": 883,
        "name": "Ed Sheeran",
        "song": "I See Fire"
    },
    {
        "number": 884,
        "name": "Rolling Stones",
        "song": "Brown Sugar"
    },
    {
        "number": 885,
        "name": "Dr. Dre ft. Snoop Dogg",
        "song": "The Next Episode"
    },
    {
        "number": 886,
        "name": "Marco Borsato",
        "song": "Margherita"
    },
    {
        "number": 887,
        "name": "Taylor Swift",
        "song": "Blank Space"
    },
    {
        "number": 888,
        "name": "AC/DC",
        "song": "Hells Bells"
    },
    {
        "number": 889,
        "name": "Rob de Nijs",
        "song": "Malle Babbe"
    },
    {
        "number": 890,
        "name": "Yes",
        "song": "Owner Of A Lonely Heart"
    },
    {
        "number": 891,
        "name": "Train",
        "song": "Drops Of Jupiter (Tell Me)"
    },
    {
        "number": 892,
        "name": "Jimi Hendrix Experience",
        "song": "Hey Joe"
    },
    {
        "number": 893,
        "name": "Andrea Bocelli",
        "song": "Con Te Partiro"
    },
    {
        "number": 894,
        "name": "Uriah Heep",
        "song": "Easy Livin'"
    },
    {
        "number": 895,
        "name": "Herman Brood & His Wild Romance",
        "song": "Never Be Clever"
    },
    {
        "number": 896,
        "name": "Red Hot Chili Peppers",
        "song": "Road Trippin'"
    },
    {
        "number": 897,
        "name": "Iggy Pop",
        "song": "The Passenger"
    },
    {
        "number": 898,
        "name": "Prodigy",
        "song": "Firestarter"
    },
    {
        "number": 899,
        "name": "Linkin Park",
        "song": "One Step Closer"
    },
    {
        "number": 900,
        "name": "Within Temptation",
        "song": "Faster"
    },
    {
        "number": 901,
        "name": "Dotan",
        "song": "Home"
    },
    {
        "number": 902,
        "name": "Paul Simon",
        "song": "You Can Call Me Al"
    },
    {
        "number": 903,
        "name": "Bruce Springsteen",
        "song": "The Rising"
    },
    {
        "number": 904,
        "name": "Temptations",
        "song": "Papa Was A Rolling Stone"
    },
    {
        "number": 905,
        "name": "Beatles",
        "song": "Norwegian Wood"
    },
    {
        "number": 906,
        "name": "Red Hot Chili Peppers",
        "song": "Can't Stop"
    },
    {
        "number": 907,
        "name": "David Bowie",
        "song": "Ziggy Stardust"
    },
    {
        "number": 908,
        "name": "Donna Summer",
        "song": "State Of Independence"
    },
    {
        "number": 909,
        "name": "Blue Nile",
        "song": "Tinseltown In The Rain"
    },
    {
        "number": 910,
        "name": "Linkin Park",
        "song": "What I've Done"
    },
    {
        "number": 911,
        "name": "Within Temptation",
        "song": "Stand My Ground"
    },
    {
        "number": 912,
        "name": "Doe Maar",
        "song": "Is Dit Alles"
    },
    {
        "number": 913,
        "name": "Nirvana",
        "song": "Heart-Shaped Box"
    },
    {
        "number": 914,
        "name": "Mike Oldfield ft. Maggie Reilly",
        "song": "Moonlight Shadow"
    },
    {
        "number": 915,
        "name": "Bryan Adams",
        "song": "Heaven"
    },
    {
        "number": 916,
        "name": "Harry Styles",
        "song": "Golden"
    },
    {
        "number": 917,
        "name": "Beatles",
        "song": "Get Back"
    },
    {
        "number": 918,
        "name": "ABBA",
        "song": "S.O.S."
    },
    {
        "number": 919,
        "name": "Ten Sharp",
        "song": "You"
    },
    {
        "number": 920,
        "name": "Killing Joke",
        "song": "Love Like Blood"
    },
    {
        "number": 921,
        "name": "Status Quo",
        "song": "Roll Over Lay Down (Live)"
    },
    {
        "number": 922,
        "name": "Black Eyed Peas",
        "song": "I Gotta Feeling"
    },
    {
        "number": 923,
        "name": "K's Choice",
        "song": "Not An Addict"
    },
    {
        "number": 924,
        "name": "Righteous Brothers",
        "song": "Unchained Melody"
    },
    {
        "number": 925,
        "name": "Queen",
        "song": "'39"
    },
    {
        "number": 926,
        "name": "Supertramp",
        "song": "Goodbye Stranger"
    },
    {
        "number": 927,
        "name": "Herman Brood",
        "song": "My Way"
    },
    {
        "number": 928,
        "name": "Typhoon",
        "song": "Zandloper"
    },
    {
        "number": 929,
        "name": "Dexy's Midnight Runners",
        "song": "Come On Eileen"
    },
    {
        "number": 930,
        "name": "Phil Collins",
        "song": "Can't Stop Loving You"
    },
    {
        "number": 931,
        "name": "Fischer-Z",
        "song": "So Long"
    },
    {
        "number": 932,
        "name": "Fleetwood Mac",
        "song": "Need Your Love So Bad"
    },
    {
        "number": 933,
        "name": "Aretha Franklin",
        "song": "Think (Blues Brothers Version)"
    },
    {
        "number": 934,
        "name": "Gloria Gaynor",
        "song": "I Will Survive"
    },
    {
        "number": 935,
        "name": "Cream",
        "song": "White Room"
    },
    {
        "number": 936,
        "name": "Paul Simon",
        "song": "Diamonds On The Soles Of Her Shoes"
    },
    {
        "number": 937,
        "name": "Frank Sinatra",
        "song": "That's Life"
    },
    {
        "number": 938,
        "name": "Tears For Fears",
        "song": "Shout"
    },
    {
        "number": 939,
        "name": "Crowded House",
        "song": "Four Seasons In One Day"
    },
    {
        "number": 940,
        "name": "David Guetta & Sia",
        "song": "Titanium"
    },
    {
        "number": 941,
        "name": "Pink",
        "song": "Try"
    },
    {
        "number": 942,
        "name": "Armin van Buuren ft. Kensington",
        "song": "Heading Up High"
    },
    {
        "number": 943,
        "name": "Supertramp",
        "song": "Breakfast In America"
    },
    {
        "number": 944,
        "name": "Leonard Cohen",
        "song": "You Want It Darker"
    },
    {
        "number": 945,
        "name": "Police",
        "song": "Every Little Thing She Does Is Magic"
    },
    {
        "number": 946,
        "name": "Smiths",
        "song": "Bigmouth Strikes Again"
    },
    {
        "number": 947,
        "name": "U2",
        "song": "All I Want Is You"
    },
    {
        "number": 948,
        "name": "Dire Straits",
        "song": "Lady Writer"
    },
    {
        "number": 949,
        "name": "Golden Earring",
        "song": "She Flies On Strange Wings"
    },
    {
        "number": 950,
        "name": "Nena & Kim Wilde",
        "song": "Anyplace Anywhere Anytime"
    },
    {
        "number": 951,
        "name": "Joe Jackson",
        "song": "Real Men"
    },
    {
        "number": 952,
        "name": "Andr\u00e9 Hazes",
        "song": "Ik Leef Mijn Eigen Leven"
    },
    {
        "number": 953,
        "name": "Red Hot Chili Peppers",
        "song": "Dark Necessities"
    },
    {
        "number": 954,
        "name": "Joe Jackson",
        "song": "Be My Number Two"
    },
    {
        "number": 955,
        "name": "Genesis",
        "song": "Land Of Confusion"
    },
    {
        "number": 956,
        "name": "Gorillaz",
        "song": "Clint Eastwood"
    },
    {
        "number": 957,
        "name": "Froukje",
        "song": "Een Teken"
    },
    {
        "number": 958,
        "name": "Muse",
        "song": "Unintended"
    },
    {
        "number": 959,
        "name": "George Michael",
        "song": "Praying For Time"
    },
    {
        "number": 960,
        "name": "Smashing Pumpkins",
        "song": "Disarm"
    },
    {
        "number": 961,
        "name": "Bl\u00f8f",
        "song": "Alles Is Liefde"
    },
    {
        "number": 962,
        "name": "Bl\u00f8f",
        "song": "Hou Vol Hou Vast"
    },
    {
        "number": 963,
        "name": "Taylor Swift",
        "song": "Karma"
    },
    {
        "number": 964,
        "name": "M\u00e5neskin",
        "song": "Zitti E Buoni"
    },
    {
        "number": 965,
        "name": "Anouk",
        "song": "Birds"
    },
    {
        "number": 966,
        "name": "Oos Joos",
        "song": "Bloemkole"
    },
    {
        "number": 967,
        "name": "Adele",
        "song": "All I Ask"
    },
    {
        "number": 968,
        "name": "Di-Rect",
        "song": "Times Are Changing"
    },
    {
        "number": 969,
        "name": "Khruangbin & Leon Bridges",
        "song": "Texas Sun"
    },
    {
        "number": 970,
        "name": "Radiohead",
        "song": "Fake Plastic Trees"
    },
    {
        "number": 971,
        "name": "Stone Temple Pilots",
        "song": "Plush"
    },
    {
        "number": 972,
        "name": "Survivor",
        "song": "Eye Of The Tiger"
    },
    {
        "number": 973,
        "name": "The Killers",
        "song": "Human"
    },
    {
        "number": 974,
        "name": "Sia",
        "song": "Chandelier"
    },
    {
        "number": 975,
        "name": "Rolling Stones",
        "song": "Ruby Tuesday"
    },
    {
        "number": 976,
        "name": "Ed Sheeran",
        "song": "The A Team"
    },
    {
        "number": 977,
        "name": "Doobie Brothers",
        "song": "Listen To The Music"
    },
    {
        "number": 978,
        "name": "Talk Talk",
        "song": "It's My Life"
    },
    {
        "number": 979,
        "name": "Robbie Williams",
        "song": "Let Me Entertain You"
    },
    {
        "number": 980,
        "name": "Coldplay",
        "song": "Christmas Lights"
    },
    {
        "number": 981,
        "name": "Arctic Monkeys",
        "song": "When The Sun Goes Down"
    },
    {
        "number": 982,
        "name": "Simon & Garfunkel",
        "song": "El Condor Pasa (If I Could)"
    },
    {
        "number": 983,
        "name": "Twenty One Pilots",
        "song": "Stressed Out"
    },
    {
        "number": 984,
        "name": "Sade",
        "song": "Smooth Operator"
    },
    {
        "number": 985,
        "name": "Prince & The Revolution",
        "song": "Raspberry Beret"
    },
    {
        "number": 986,
        "name": "David Bowie & Mick Jagger",
        "song": "Dancing In The Street"
    },
    {
        "number": 987,
        "name": "Bee Gees",
        "song": "Words"
    },
    {
        "number": 988,
        "name": "Limp Bizkit",
        "song": "Behind Blue Eyes"
    },
    {
        "number": 989,
        "name": "Marco Borsato",
        "song": "Rood"
    },
    {
        "number": 990,
        "name": "Eros Ramazzotti",
        "song": "Musica E"
    },
    {
        "number": 991,
        "name": "Enya",
        "song": "Orinoco Flow (Sail Away)"
    },
    {
        "number": 992,
        "name": "Supertramp",
        "song": "Crime Of The Century"
    },
    {
        "number": 993,
        "name": "Prodigy",
        "song": "Smack My Bitch Up"
    },
    {
        "number": 994,
        "name": "Toontje Lager",
        "song": "Stiekem Gedanst"
    },
    {
        "number": 995,
        "name": "Beyonc\u00e9",
        "song": "Halo"
    },
    {
        "number": 996,
        "name": "Elton John",
        "song": "Tiny Dancer"
    },
    {
        "number": 997,
        "name": "Maaike Ouboter",
        "song": "Dat ik je Mis"
    },
    {
        "number": 998,
        "name": "Supertramp",
        "song": "Take The Long Way Home"
    },
    {
        "number": 999,
        "name": "Poema's",
        "song": "Mijn Houten Hart"
    },
    {
        "number": 1000,
        "name": "Clouseau",
        "song": "Daar Gaat Ze"
    },
    {
        "number": 1001,
        "name": "Meat Loaf",
        "song": "You Took The Words Right Out Of My Mouth"
    },
    {
        "number": 1002,
        "name": "DJ Paul Elstak",
        "song": "Luv U More"
    },
    {
        "number": 1003,
        "name": "Soft Cell",
        "song": "Tainted Love"
    },
    {
        "number": 1004,
        "name": "Niall Horan",
        "song": "Heaven"
    },
    {
        "number": 1005,
        "name": "Whitesnake",
        "song": "Here I Go Again"
    },
    {
        "number": 1006,
        "name": "Bee Gees",
        "song": "To Love Somebody"
    },
    {
        "number": 1007,
        "name": "Olivia Rodrigo",
        "song": "Vampire"
    },
    {
        "number": 1008,
        "name": "Michel Sardou",
        "song": "Les Lacs Du Connemara"
    },
    {
        "number": 1009,
        "name": "Skunk Anansie",
        "song": "Weak"
    },
    {
        "number": 1010,
        "name": "David Bowie",
        "song": "Ashes To Ashes"
    },
    {
        "number": 1011,
        "name": "Air",
        "song": "All I Need"
    },
    {
        "number": 1012,
        "name": "Diggy Dex",
        "song": "De Zon Op"
    },
    {
        "number": 1013,
        "name": "Coldplay",
        "song": "Hymn For The Weekend"
    },
    {
        "number": 1014,
        "name": "Teskey Brothers",
        "song": "Pain And Misery"
    },
    {
        "number": 1015,
        "name": "Creedence Clearwater Revival",
        "song": "Suzie Q (part 1)"
    },
    {
        "number": 1016,
        "name": "Billie Eilish",
        "song": "When The Party's Over"
    },
    {
        "number": 1017,
        "name": "Heart",
        "song": "Barracuda"
    },
    {
        "number": 1018,
        "name": "Yann Tiersen",
        "song": "Comptine D'Un Autre \u00c9t\u00e9: L'Apr\u00e8s-Midi (Am\u00e9lie)"
    },
    {
        "number": 1019,
        "name": "Smashing Pumpkins",
        "song": "1979"
    },
    {
        "number": 1020,
        "name": "Radiohead",
        "song": "Jigsaw Falling Into Place"
    },
    {
        "number": 1021,
        "name": "David Bowie",
        "song": "Absolute Beginners"
    },
    {
        "number": 1022,
        "name": "Gigi D'agostino",
        "song": "L'amour Toujours"
    },
    {
        "number": 1023,
        "name": "Rowwen H\u00e8ze",
        "song": "Vlinder"
    },
    {
        "number": 1024,
        "name": "R.E.M.",
        "song": "Find The River"
    },
    {
        "number": 1025,
        "name": "Depeche Mode",
        "song": "Just Can't Get Enough (Live)"
    },
    {
        "number": 1026,
        "name": "Paolo Nutini",
        "song": "Through The Echoes"
    },
    {
        "number": 1027,
        "name": "Taylor Swift",
        "song": "Cowboy Like Me"
    },
    {
        "number": 1028,
        "name": "Eddie Vedder",
        "song": "Hard Sun"
    },
    {
        "number": 1029,
        "name": "Barbra Streisand",
        "song": "Woman In Love"
    },
    {
        "number": 1030,
        "name": "De Dijk",
        "song": "Bloedend Hart"
    },
    {
        "number": 1031,
        "name": "Cats",
        "song": "Marian"
    },
    {
        "number": 1032,
        "name": "Eminem & Rihanna",
        "song": "Love The Way You Lie"
    },
    {
        "number": 1033,
        "name": "John Denver & Placido Domingo",
        "song": "Perhaps Love"
    },
    {
        "number": 1034,
        "name": "Froukje",
        "song": "Niets Tussen"
    },
    {
        "number": 1035,
        "name": "Queen",
        "song": "Good Old-Fashioned Lover Boy"
    },
    {
        "number": 1036,
        "name": "David Bowie",
        "song": "Changes"
    },
    {
        "number": 1037,
        "name": "Genesis",
        "song": "Jesus He Knows Me"
    },
    {
        "number": 1038,
        "name": "Aretha Franklin",
        "song": "(You Make Me Feel Like A) Natural Woman"
    },
    {
        "number": 1039,
        "name": "Coldplay",
        "song": "Magic"
    },
    {
        "number": 1040,
        "name": "Leonard Cohen",
        "song": "Dance Me To The End Of Love"
    },
    {
        "number": 1041,
        "name": "Live",
        "song": "I Alone"
    },
    {
        "number": 1042,
        "name": "Nina Simone",
        "song": "Ain't Got No, I Got Life"
    },
    {
        "number": 1043,
        "name": "Chi Coltrane",
        "song": "Go Like Elijah"
    },
    {
        "number": 1044,
        "name": "Cure",
        "song": "Close To Me"
    },
    {
        "number": 1045,
        "name": "B\u00f6kkers",
        "song": "Iederene Hef Een Reden"
    },
    {
        "number": 1046,
        "name": "Neil Young",
        "song": "Harvest Moon"
    },
    {
        "number": 1047,
        "name": "Spice Girls",
        "song": "Wannabe"
    },
    {
        "number": 1048,
        "name": "Elvis Costello",
        "song": "I Want You"
    },
    {
        "number": 1049,
        "name": "Xavier Rudd",
        "song": "Follow The Sun"
    },
    {
        "number": 1050,
        "name": "Backstreet Boys",
        "song": "I Want It That Way"
    },
    {
        "number": 1051,
        "name": "Lewis Capaldi",
        "song": "Before You Go"
    },
    {
        "number": 1052,
        "name": "Racoon",
        "song": "Liverpool Rain"
    },
    {
        "number": 1053,
        "name": "Quincy Jones",
        "song": "Chump Change"
    },
    {
        "number": 1054,
        "name": "No Doubt",
        "song": "Don't Speak"
    },
    {
        "number": 1055,
        "name": "Andr\u00e9 Hazes & Paul de Leeuw",
        "song": "Droomland"
    },
    {
        "number": 1056,
        "name": "Kensington",
        "song": "War"
    },
    {
        "number": 1057,
        "name": "Harry Styles",
        "song": "Watermelon Sugar"
    },
    {
        "number": 1058,
        "name": "Rolling Stones",
        "song": "Miss You"
    },
    {
        "number": 1059,
        "name": "George Michael",
        "song": "Killer / Papa Was A Rollin' Stone"
    },
    {
        "number": 1060,
        "name": "Harry Styles",
        "song": "Kiwi"
    },
    {
        "number": 1061,
        "name": "Tracy Chapman",
        "song": "Baby Can I Hold You"
    },
    {
        "number": 1062,
        "name": "Elvis Presley",
        "song": "Jailhouse Rock"
    },
    {
        "number": 1063,
        "name": "Chef'Special",
        "song": "Afraid of the dark"
    },
    {
        "number": 1064,
        "name": "Phil Collins & Philip Bailey",
        "song": "Easy Lover"
    },
    {
        "number": 1065,
        "name": "Status Quo",
        "song": "Down Down"
    },
    {
        "number": 1066,
        "name": "Beth Hart & Joe Bonamassa",
        "song": "I'll Take Care Of You"
    },
    {
        "number": 1067,
        "name": "Rammstein",
        "song": "Radio"
    },
    {
        "number": 1068,
        "name": "Opposites",
        "song": "Slapeloze Nachten"
    },
    {
        "number": 1069,
        "name": "ZZ Top",
        "song": "Sharp Dressed Man"
    },
    {
        "number": 1070,
        "name": "Robert Miles",
        "song": "Children"
    },
    {
        "number": 1071,
        "name": "Di-Rect",
        "song": "OMG It's Happening"
    },
    {
        "number": 1072,
        "name": "Metallica",
        "song": "The Unforgiven III"
    },
    {
        "number": 1073,
        "name": "BAP",
        "song": "Kristallnach"
    },
    {
        "number": 1074,
        "name": "Queens Of The Stone Age",
        "song": "Go With The Flow"
    },
    {
        "number": 1075,
        "name": "Imagine Dragons",
        "song": "Whatever It Takes"
    },
    {
        "number": 1076,
        "name": "The Beatles",
        "song": "Now And Then"
    },
    {
        "number": 1077,
        "name": "Temple Of The Dog",
        "song": "Hunger Strike"
    },
    {
        "number": 1078,
        "name": "Andr\u00e9 Hazes",
        "song": "'n Beetje Verliefd"
    },
    {
        "number": 1079,
        "name": "Toto",
        "song": "Pamela"
    },
    {
        "number": 1080,
        "name": "Joe Cocker",
        "song": "You Are So Beautiful"
    },
    {
        "number": 1081,
        "name": "Black Keys",
        "song": "Lonely Boy"
    },
    {
        "number": 1082,
        "name": "Lisa Lois",
        "song": "Hallelujah"
    },
    {
        "number": 1083,
        "name": "Skunk Anansie",
        "song": "Hedonism"
    },
    {
        "number": 1084,
        "name": "Rick Astley",
        "song": "Never Gonna Give You Up"
    },
    {
        "number": 1085,
        "name": "Oasis",
        "song": "Live Forever"
    },
    {
        "number": 1086,
        "name": "UB40",
        "song": "Kingston Town"
    },
    {
        "number": 1087,
        "name": "Damien Rice",
        "song": "9 Crimes"
    },
    {
        "number": 1088,
        "name": "Pearl Jam",
        "song": "Better Man"
    },
    {
        "number": 1089,
        "name": "Bob Dylan",
        "song": "Like A Rollin' Stone"
    },
    {
        "number": 1090,
        "name": "Bee Gees",
        "song": "I Started A Joke"
    },
    {
        "number": 1091,
        "name": "Rod Stewart",
        "song": "Sailing"
    },
    {
        "number": 1092,
        "name": "Leonard Cohen",
        "song": "So Long Marianne"
    },
    {
        "number": 1093,
        "name": "Keane",
        "song": "Everybody's Changing"
    },
    {
        "number": 1094,
        "name": "Keane",
        "song": "Bedshaped"
    },
    {
        "number": 1095,
        "name": "Mark Knopfler & James Taylor",
        "song": "Sailing To Philadelphia"
    },
    {
        "number": 1096,
        "name": "Donna Summer",
        "song": "MacArthur Park"
    },
    {
        "number": 1097,
        "name": "Tavares",
        "song": "Heaven Must Be Missing An Angel"
    },
    {
        "number": 1098,
        "name": "Nick Cave & The Bad Seeds",
        "song": "Red Right Hand"
    },
    {
        "number": 1099,
        "name": "Frank Sinatra",
        "song": "Fly Me To The Moon"
    },
    {
        "number": 1100,
        "name": "Shocking Blue",
        "song": "Venus"
    },
    {
        "number": 1101,
        "name": "Taylor Swift",
        "song": "You Need To Calm Down"
    },
    {
        "number": 1102,
        "name": "Ram Jam",
        "song": "Black Betty"
    },
    {
        "number": 1103,
        "name": "David Bowie",
        "song": "Wild is the Wind"
    },
    {
        "number": 1104,
        "name": "Iron Butterfly",
        "song": "In A Gadda Da Vida"
    },
    {
        "number": 1105,
        "name": "Olivia Rodrigo",
        "song": "Drivers License"
    },
    {
        "number": 1106,
        "name": "Bob Dylan",
        "song": "Blowin' In The Wind"
    },
    {
        "number": 1107,
        "name": "One Direction",
        "song": "One Way Or Another (Teenage Kicks)"
    },
    {
        "number": 1108,
        "name": "Bruce Springsteen",
        "song": "Waitin' On A Sunny Day"
    },
    {
        "number": 1109,
        "name": "Bl\u00f8f",
        "song": "Mooie Dag"
    },
    {
        "number": 1110,
        "name": "Kanye West & Chris Martin",
        "song": "Homecoming"
    },
    {
        "number": 1111,
        "name": "Ronde",
        "song": "Hard To Say Goodbye"
    },
    {
        "number": 1112,
        "name": "Cranberries",
        "song": "Ode To My Family"
    },
    {
        "number": 1113,
        "name": "Rolling Stones",
        "song": "Waiting On A Friend"
    },
    {
        "number": 1114,
        "name": "Zucchero",
        "song": "Il Volo"
    },
    {
        "number": 1115,
        "name": "Carole King",
        "song": "You've Got A Friend"
    },
    {
        "number": 1116,
        "name": "Queen",
        "song": "Spread Your Wings"
    },
    {
        "number": 1117,
        "name": "Toto",
        "song": "Mushanga"
    },
    {
        "number": 1118,
        "name": "Roxy Dekker",
        "song": "Sugardaddy"
    },
    {
        "number": 1119,
        "name": "Lady Gaga",
        "song": "Bad Romance"
    },
    {
        "number": 1120,
        "name": "Nazareth",
        "song": "Love Hurts"
    },
    {
        "number": 1121,
        "name": "Racoon",
        "song": "No Mercy"
    },
    {
        "number": 1122,
        "name": "Lauren Daigle",
        "song": "You say"
    },
    {
        "number": 1123,
        "name": "Crosby, Stills, Nash & Young",
        "song": "Teach Your Children"
    },
    {
        "number": 1124,
        "name": "Doors",
        "song": "People Are Strange"
    },
    {
        "number": 1125,
        "name": "Police",
        "song": "So Lonely"
    },
    {
        "number": 1126,
        "name": "Coldplay",
        "song": "Speed Of Sound"
    },
    {
        "number": 1127,
        "name": "Little River Band",
        "song": "It's A Long Way There"
    },
    {
        "number": 1128,
        "name": "Paul McCartney & Wings",
        "song": "Band On The Run"
    },
    {
        "number": 1129,
        "name": "G\u00e9 Reinders",
        "song": "Bloasmuziek"
    },
    {
        "number": 1130,
        "name": "Cyndi Lauper",
        "song": "True Colors"
    },
    {
        "number": 1131,
        "name": "Phil Collins",
        "song": "I Wish It Would Rain Down"
    },
    {
        "number": 1132,
        "name": "Chris de Burgh",
        "song": "The Lady In Red"
    },
    {
        "number": 1133,
        "name": "Snowy White",
        "song": "Bird Of Paradise"
    },
    {
        "number": 1134,
        "name": "Bryan Adams",
        "song": "Run To You"
    },
    {
        "number": 1135,
        "name": "Creedence Clearwater Revival",
        "song": "I Heard It Through The Grapevine"
    },
    {
        "number": 1136,
        "name": "Kansas",
        "song": "Carry On Wayward Son"
    },
    {
        "number": 1137,
        "name": "Heart",
        "song": "Crazy On You"
    },
    {
        "number": 1138,
        "name": "Editors",
        "song": "Munich"
    },
    {
        "number": 1139,
        "name": "Ed Sheeran",
        "song": "Shape Of You"
    },
    {
        "number": 1140,
        "name": "Creedence Clearwater Revival",
        "song": "Proud Mary"
    },
    {
        "number": 1141,
        "name": "Jimi Hendrix Experience",
        "song": "Little Wing"
    },
    {
        "number": 1142,
        "name": "Simon & Garfunkel",
        "song": "Homeward Bound"
    },
    {
        "number": 1143,
        "name": "John Mayer",
        "song": "In The Blood"
    },
    {
        "number": 1144,
        "name": "Cats",
        "song": "Scarlet Ribbons"
    },
    {
        "number": 1145,
        "name": "Daft Punk",
        "song": "One More Time"
    },
    {
        "number": 1146,
        "name": "Amy Winehouse",
        "song": "You Know I'm No Good"
    },
    {
        "number": 1147,
        "name": "Paul Weller",
        "song": "You Do Something To Me"
    },
    {
        "number": 1148,
        "name": "Manic Street Preachers",
        "song": "If You Tolerate This Your Children Will Be Next"
    },
    {
        "number": 1149,
        "name": "Kaleo",
        "song": "Way Down We Go"
    },
    {
        "number": 1150,
        "name": "Pink Floyd",
        "song": "One Of These Days"
    },
    {
        "number": 1151,
        "name": "Racoon",
        "song": "Hee Joh Jip"
    },
    {
        "number": 1152,
        "name": "Moby",
        "song": "Why Does My Heart Feel So Bad"
    },
    {
        "number": 1153,
        "name": "Etta James",
        "song": "At Last"
    },
    {
        "number": 1154,
        "name": "Charles Aznavour",
        "song": "Yesterday When I Was Young"
    },
    {
        "number": 1155,
        "name": "Cranberries",
        "song": "Dreams"
    },
    {
        "number": 1156,
        "name": "Roxy Music",
        "song": "Avalon"
    },
    {
        "number": 1157,
        "name": "Alanis Morissette",
        "song": "Uninvited"
    },
    {
        "number": 1158,
        "name": "Alphaville",
        "song": "Big In Japan"
    },
    {
        "number": 1159,
        "name": "ZZ Top",
        "song": "Gimme All Your Lovin'"
    },
    {
        "number": 1160,
        "name": "Santana",
        "song": "Black Magic Woman"
    },
    {
        "number": 1161,
        "name": "Douwe Bob",
        "song": "This World Is Our Home"
    },
    {
        "number": 1162,
        "name": "The Weeknd",
        "song": "Save Your Tears"
    },
    {
        "number": 1163,
        "name": "Iggy Pop",
        "song": "Lust For Life"
    },
    {
        "number": 1164,
        "name": "De Dijk",
        "song": "Nergens Goed Voor"
    },
    {
        "number": 1165,
        "name": "Rush",
        "song": "Spirit Of Radio"
    },
    {
        "number": 1166,
        "name": "Split Enz",
        "song": "Message To My Girl"
    },
    {
        "number": 1167,
        "name": "John Farnham",
        "song": "You're The Voice"
    },
    {
        "number": 1168,
        "name": "Nothing But Thieves",
        "song": "Welcome To The DCC"
    },
    {
        "number": 1169,
        "name": "Wham",
        "song": "Wake Me Up Before You Go Go"
    },
    {
        "number": 1170,
        "name": "Bee Gees",
        "song": "Nights On Broadway"
    },
    {
        "number": 1171,
        "name": "Rolling Stones",
        "song": "Fool To Cry"
    },
    {
        "number": 1172,
        "name": "Rufus Wainwright",
        "song": "Going To A Town"
    },
    {
        "number": 1173,
        "name": "Elton John",
        "song": "Candle In The Wind '97"
    },
    {
        "number": 1174,
        "name": "U2 & Green Day",
        "song": "The Saints Are Coming"
    },
    {
        "number": 1175,
        "name": "Kendrick Lamar",
        "song": "King Kunta"
    },
    {
        "number": 1176,
        "name": "Barry White",
        "song": "You're The First, The Last, My Everything"
    },
    {
        "number": 1177,
        "name": "Lady Gaga",
        "song": "Born This Way"
    },
    {
        "number": 1178,
        "name": "Beatles",
        "song": "In My Life"
    },
    {
        "number": 1179,
        "name": "Queen",
        "song": "I Want It All"
    },
    {
        "number": 1180,
        "name": "Red Hot Chili Peppers",
        "song": "Dani California"
    },
    {
        "number": 1181,
        "name": "Smiths",
        "song": "How Soon Is Now"
    },
    {
        "number": 1182,
        "name": "Moody Blues",
        "song": "Question"
    },
    {
        "number": 1183,
        "name": "Paul Simon",
        "song": "50 Ways To Leave Your Lover"
    },
    {
        "number": 1184,
        "name": "Midnight Oil",
        "song": "Beds Are Burning"
    },
    {
        "number": 1185,
        "name": "Paul Kalkbrenner",
        "song": "Sky And Sand"
    },
    {
        "number": 1186,
        "name": "Robbie Williams",
        "song": "Mr. Bojangles"
    },
    {
        "number": 1187,
        "name": "Ilse DeLange",
        "song": "I Still Cry"
    },
    {
        "number": 1188,
        "name": "Doe Maar",
        "song": "Pa"
    },
    {
        "number": 1189,
        "name": "Paul McCartney & Frog Chorus",
        "song": "We All Stand Together"
    },
    {
        "number": 1190,
        "name": "U2",
        "song": "Stuck In A Moment You Can't Get Out Of"
    },
    {
        "number": 1191,
        "name": "Scorpions",
        "song": "Send Me An Angel"
    },
    {
        "number": 1192,
        "name": "Madness",
        "song": "Our House"
    },
    {
        "number": 1193,
        "name": "Earth & Fire",
        "song": "Storm And Thunder"
    },
    {
        "number": 1194,
        "name": "Suzan & Freek & Claude",
        "song": "Vas-Y (Ga Maar)"
    },
    {
        "number": 1195,
        "name": "Karin Bloemen",
        "song": "Geen Kind Meer"
    },
    {
        "number": 1196,
        "name": "Rammstein",
        "song": "Amerika"
    },
    {
        "number": 1197,
        "name": "Clannad & Bono",
        "song": "In A Lifetime"
    },
    {
        "number": 1198,
        "name": "Macklemore & Ryan Lewis",
        "song": "Can't Hold Us"
    },
    {
        "number": 1199,
        "name": "Anouk",
        "song": "Girl"
    },
    {
        "number": 1200,
        "name": "Ben E. King",
        "song": "Stand By Me"
    },
    {
        "number": 1201,
        "name": "Alice Cooper",
        "song": "How You Gonna See Me Now"
    },
    {
        "number": 1202,
        "name": "Marco Borsato",
        "song": "De Bestemming"
    },
    {
        "number": 1203,
        "name": "Robert Long",
        "song": "Flink Zijn"
    },
    {
        "number": 1204,
        "name": "Lou Reed",
        "song": "Walk On The Wild Side"
    },
    {
        "number": 1205,
        "name": "ABBA",
        "song": "Angel Eyes"
    },
    {
        "number": 1206,
        "name": "Pharrell Williams",
        "song": "Happy"
    },
    {
        "number": 1207,
        "name": "Wildstylez ft. Niels Geusebroek",
        "song": "Year Of Summer"
    },
    {
        "number": 1208,
        "name": "Black Eyed Peas",
        "song": "Where Is The Love"
    },
    {
        "number": 1209,
        "name": "Bob Marley & The Wailers",
        "song": "Could You Be Loved"
    },
    {
        "number": 1210,
        "name": "Kraftwerk",
        "song": "Autobahn"
    },
    {
        "number": 1211,
        "name": "Prince & The Revolution",
        "song": "Kiss"
    },
    {
        "number": 1212,
        "name": "Whitney Houston",
        "song": "I Wanna Dance With Somebody"
    },
    {
        "number": 1213,
        "name": "Blues Brothers",
        "song": "Everybody Needs Somebody To Love"
    },
    {
        "number": 1214,
        "name": "Chainsmokers & Coldplay",
        "song": "Something Just Like This"
    },
    {
        "number": 1215,
        "name": "Elbow",
        "song": "Lippy Kids"
    },
    {
        "number": 1216,
        "name": "Chicago",
        "song": "If You Leave Me Now"
    },
    {
        "number": 1217,
        "name": "Carpenters",
        "song": "Top Of The World"
    },
    {
        "number": 1218,
        "name": "De Dijk",
        "song": "Als Het Golft"
    },
    {
        "number": 1219,
        "name": "War On Drugs",
        "song": "Pain"
    },
    {
        "number": 1220,
        "name": "Crosby, Stills, Nash & Young",
        "song": "Almost Cut My Hair"
    },
    {
        "number": 1221,
        "name": "Blondie",
        "song": "Denis"
    },
    {
        "number": 1222,
        "name": "Rowwen H\u00e8ze",
        "song": "Bestel Mar"
    },
    {
        "number": 1223,
        "name": "Normaal",
        "song": "De Boer Dat Is De Keerl"
    },
    {
        "number": 1224,
        "name": "Coldplay",
        "song": "Trouble"
    },
    {
        "number": 1225,
        "name": "Eminem",
        "song": "Sing For The Moment"
    },
    {
        "number": 1226,
        "name": "Arctic Monkeys",
        "song": "Fluorescent Adolescent"
    },
    {
        "number": 1227,
        "name": "Keane",
        "song": "Bend And Break"
    },
    {
        "number": 1228,
        "name": "Band Aid",
        "song": "Do They Know It's Christmas"
    },
    {
        "number": 1229,
        "name": "Bruno Mars",
        "song": "When I Was Your Man"
    },
    {
        "number": 1230,
        "name": "Racoon",
        "song": "Geef Je Hart Niet Zomaar Weg"
    },
    {
        "number": 1231,
        "name": "Daft Punk ft. Pharrell Williams",
        "song": "Get Lucky"
    },
    {
        "number": 1232,
        "name": "Sniff 'n The Tears",
        "song": "Driver's Seat"
    },
    {
        "number": 1233,
        "name": "Barbra Streisand & Barry Gibb",
        "song": "Guilty"
    },
    {
        "number": 1234,
        "name": "De Dijk",
        "song": "Kan Ik Iets Voor Je Doen?"
    },
    {
        "number": 1235,
        "name": "Queen",
        "song": "Fat Bottomed Girls"
    },
    {
        "number": 1236,
        "name": "First Aid Kit",
        "song": "My Silver Lining"
    },
    {
        "number": 1237,
        "name": "Taylor Swift ft. The National",
        "song": "Coney Island"
    },
    {
        "number": 1238,
        "name": "Marco Borsato",
        "song": "Ik Leef Niet Meer Voor Jou"
    },
    {
        "number": 1239,
        "name": "Muse",
        "song": "Time Is Running Out"
    },
    {
        "number": 1240,
        "name": "Fleetwood Mac",
        "song": "You Make Lovin' Fun"
    },
    {
        "number": 1241,
        "name": "Elvis Presley",
        "song": "(You're) The Devil In Disguise"
    },
    {
        "number": 1242,
        "name": "Claw Boys Claw",
        "song": "Rosie"
    },
    {
        "number": 1243,
        "name": "Bob Dylan",
        "song": "Knockin' On Heaven's Door"
    },
    {
        "number": 1244,
        "name": "Michael Jackson",
        "song": "Bad"
    },
    {
        "number": 1245,
        "name": "John Hiatt",
        "song": "Have A Little Faith In Me"
    },
    {
        "number": 1246,
        "name": "Neil Diamond",
        "song": "September Morn'"
    },
    {
        "number": 1247,
        "name": "Simple Minds",
        "song": "Someone Somewhere In Summertime"
    },
    {
        "number": 1248,
        "name": "Harry Styles",
        "song": "Treat People With Kindness"
    },
    {
        "number": 1249,
        "name": "Bruno Mars",
        "song": "Locked Out Of Heaven"
    },
    {
        "number": 1250,
        "name": "Jimi Hendrix",
        "song": "Voodoo Child (Slight Return)"
    },
    {
        "number": 1251,
        "name": "Coldplay",
        "song": "Adventure Of A Lifetime"
    },
    {
        "number": 1252,
        "name": "Eros Ramazzotti & Tina Turner",
        "song": "Cose Della Vita"
    },
    {
        "number": 1253,
        "name": "Mecano",
        "song": "Hijo De La Luna"
    },
    {
        "number": 1254,
        "name": "Bon Jovi",
        "song": "Wanted (Dead Or Alive)"
    },
    {
        "number": 1255,
        "name": "REO Speedwagon",
        "song": "Keep On Loving You"
    },
    {
        "number": 1256,
        "name": "Dire Straits",
        "song": "Why Worry"
    },
    {
        "number": 1257,
        "name": "Madness",
        "song": "Nightboat To Cairo"
    },
    {
        "number": 1258,
        "name": "Roxette",
        "song": "Listen To Your Heart"
    },
    {
        "number": 1259,
        "name": "Kenny Rogers",
        "song": "The Gambler"
    },
    {
        "number": 1260,
        "name": "Suzan & Freek",
        "song": "Blauwe Dag"
    },
    {
        "number": 1261,
        "name": "Marco Borsato, Armin van Buuren & Davina Michelle",
        "song": "Hoe Het Danst"
    },
    {
        "number": 1262,
        "name": "Imagine Dragons",
        "song": "Natural"
    },
    {
        "number": 1263,
        "name": "C\u00e9line Dion",
        "song": "My Heart Will Go On"
    },
    {
        "number": 1264,
        "name": "Green Day",
        "song": "Holiday"
    },
    {
        "number": 1265,
        "name": "Kate Bush",
        "song": "Babooshka"
    },
    {
        "number": 1266,
        "name": "Ilse DeLange",
        "song": "Miracle"
    },
    {
        "number": 1267,
        "name": "Meat Loaf",
        "song": "Two Out Of Three Ain't Bad"
    },
    {
        "number": 1268,
        "name": "Gladys Knight & The Pips",
        "song": "Midnight Train To Georgia"
    },
    {
        "number": 1269,
        "name": "Alice In Chains",
        "song": "Rooster"
    },
    {
        "number": 1270,
        "name": "Darude",
        "song": "Sandstorm"
    },
    {
        "number": 1271,
        "name": "Marianne Rosenberg",
        "song": "Ich Bin Wie Du"
    },
    {
        "number": 1272,
        "name": "Fleetwood Mac",
        "song": "Seven Wonders"
    },
    {
        "number": 1273,
        "name": "Talking Heads",
        "song": "Road To Nowhere"
    },
    {
        "number": 1274,
        "name": "Who",
        "song": "Pinball Wizard"
    },
    {
        "number": 1275,
        "name": "Kim Wilde",
        "song": "Cambodia"
    },
    {
        "number": 1276,
        "name": "Marco Borsato",
        "song": "Afscheid Nemen Bestaat Niet"
    },
    {
        "number": 1277,
        "name": "George Michael",
        "song": "You Have Been Loved"
    },
    {
        "number": 1278,
        "name": "Nena",
        "song": "Nur Getraumt"
    },
    {
        "number": 1279,
        "name": "Christina Aguilera",
        "song": "Hurt"
    },
    {
        "number": 1280,
        "name": "David Bowie",
        "song": "Sound And Vision"
    },
    {
        "number": 1281,
        "name": "Billy Joel",
        "song": "Scenes From An Italian Restaurant"
    },
    {
        "number": 1282,
        "name": "Anouk",
        "song": "One Word"
    },
    {
        "number": 1283,
        "name": "Nina Simone",
        "song": "Feeling Good"
    },
    {
        "number": 1284,
        "name": "Clash",
        "song": "London Calling"
    },
    {
        "number": 1285,
        "name": "Elvis Presley",
        "song": "An American Trilogy"
    },
    {
        "number": 1286,
        "name": "Racoon",
        "song": "Nickel For Goodbye"
    },
    {
        "number": 1287,
        "name": "Roxette",
        "song": "It Must Have Been Love"
    },
    {
        "number": 1288,
        "name": "3 Doors Down",
        "song": "Here Without You"
    },
    {
        "number": 1289,
        "name": "Billy Joel",
        "song": "We Didn't Start The Fire"
    },
    {
        "number": 1290,
        "name": "Jimi Hendrix Experience",
        "song": "The Wind Cries Mary"
    },
    {
        "number": 1291,
        "name": "Manic Street Preachers",
        "song": "Motorcycle Emptiness"
    },
    {
        "number": 1292,
        "name": "Veldhuis & Kemper",
        "song": "Ik Wou Dat Ik Jou Was"
    },
    {
        "number": 1293,
        "name": "Bruce Springsteen",
        "song": "No Surrender"
    },
    {
        "number": 1294,
        "name": "Bee Gees",
        "song": "You Should Be Dancing"
    },
    {
        "number": 1295,
        "name": "Green Day",
        "song": "21 Guns"
    },
    {
        "number": 1296,
        "name": "Alanis Morissette",
        "song": "You Oughta Know"
    },
    {
        "number": 1297,
        "name": "Ti\u00ebsto",
        "song": "Adagio For Strings"
    },
    {
        "number": 1298,
        "name": "Wham",
        "song": "Club Tropicana"
    },
    {
        "number": 1299,
        "name": "Matthias Reim",
        "song": "Verdammt Ich Lieb' Dich"
    },
    {
        "number": 1300,
        "name": "George Michael & Mary J. Blige",
        "song": "As"
    },
    {
        "number": 1301,
        "name": "Jethro Tull",
        "song": "Locomotive Breath"
    },
    {
        "number": 1302,
        "name": "Common Linnets",
        "song": "Calm After The Storm"
    },
    {
        "number": 1303,
        "name": "Imagine Dragons",
        "song": "Enemy"
    },
    {
        "number": 1304,
        "name": "John Denver",
        "song": "Calypso"
    },
    {
        "number": 1305,
        "name": "Counting Crows",
        "song": "Mr. Jones"
    },
    {
        "number": 1306,
        "name": "Blink-182",
        "song": "All The Small Things"
    },
    {
        "number": 1307,
        "name": "Placebo",
        "song": "Pure Morning"
    },
    {
        "number": 1308,
        "name": "Flemming",
        "song": "Automatisch"
    },
    {
        "number": 1309,
        "name": "Fray",
        "song": "How To Save A Life"
    },
    {
        "number": 1310,
        "name": "Gorki",
        "song": "Mia"
    },
    {
        "number": 1311,
        "name": "Boudewijn De Groot",
        "song": "Land Van Maas En Waal"
    },
    {
        "number": 1312,
        "name": "The Killers",
        "song": "Somebody Told Me"
    },
    {
        "number": 1313,
        "name": "Madness",
        "song": "Baggy Trousers"
    },
    {
        "number": 1314,
        "name": "Taylor Swift",
        "song": "Bad Blood (Taylor's Version)"
    },
    {
        "number": 1315,
        "name": "Temper Trap",
        "song": "Sweet Disposition"
    },
    {
        "number": 1316,
        "name": "Michael Kiwanuka",
        "song": "Love And Hate"
    },
    {
        "number": 1317,
        "name": "Justin Timberlake",
        "song": "Mirrors"
    },
    {
        "number": 1318,
        "name": "Alannah Myles",
        "song": "Black Velvet"
    },
    {
        "number": 1319,
        "name": "Communards & Sarah Jane Morris",
        "song": "Don't Leave Me This Way"
    },
    {
        "number": 1320,
        "name": "Beatles",
        "song": "Michelle"
    },
    {
        "number": 1321,
        "name": "Kings Of Leon",
        "song": "Use Somebody"
    },
    {
        "number": 1322,
        "name": "Harry Styles",
        "song": "Adore You"
    },
    {
        "number": 1323,
        "name": "Lenny Kravitz",
        "song": "Are You Gonna Go My Way"
    },
    {
        "number": 1324,
        "name": "MGMT",
        "song": "Kids"
    },
    {
        "number": 1325,
        "name": "Stevie Nicks",
        "song": "Edge Of Seventeen"
    },
    {
        "number": 1326,
        "name": "Lee Towers",
        "song": "You'll Never Walk Alone"
    },
    {
        "number": 1327,
        "name": "Ed Sheeran",
        "song": "Photograph"
    },
    {
        "number": 1328,
        "name": "Taylor Swift",
        "song": "I Knew You Were Trouble"
    },
    {
        "number": 1329,
        "name": "Chuck Berry",
        "song": "Johnny B. Goode"
    },
    {
        "number": 1330,
        "name": "Herman Van Veen",
        "song": "Hilversum 3"
    },
    {
        "number": 1331,
        "name": "Is Ook Schitterend",
        "song": "Voltooid Verleden Tijd"
    },
    {
        "number": 1332,
        "name": "Alderliefste & Paul de Leeuw",
        "song": "Une Belle Histoire / Een Mooi Verhaal"
    },
    {
        "number": 1333,
        "name": "Queen",
        "song": "Bicycle Race"
    },
    {
        "number": 1334,
        "name": "S10",
        "song": "De Diepte"
    },
    {
        "number": 1335,
        "name": "Janis Joplin",
        "song": "Mercedes Benz"
    },
    {
        "number": 1336,
        "name": "Rolling Stones",
        "song": "Honky Tonk Women"
    },
    {
        "number": 1337,
        "name": "Rob de Nijs",
        "song": "Alles Wat Ademt"
    },
    {
        "number": 1338,
        "name": "Triggerfinger",
        "song": "I Follow Rivers"
    },
    {
        "number": 1339,
        "name": "Bl\u00f8f",
        "song": "Aanzoek Zonder Ringen"
    },
    {
        "number": 1340,
        "name": "Beatles",
        "song": "The Fool On The Hill"
    },
    {
        "number": 1341,
        "name": "Bee Gees",
        "song": "Night Fever"
    },
    {
        "number": 1342,
        "name": "Queen",
        "song": "Friends Will Be Friends"
    },
    {
        "number": 1343,
        "name": "Ike & Tina Turner",
        "song": "Nutbush City Limits"
    },
    {
        "number": 1344,
        "name": "Ronde",
        "song": "Love Myself"
    },
    {
        "number": 1345,
        "name": "Het Goede Doel",
        "song": "Vriendschap"
    },
    {
        "number": 1346,
        "name": "Sabrina Carpenter",
        "song": "Espresso"
    },
    {
        "number": 1347,
        "name": "Jeff Buckley",
        "song": "Lover, You Should've Come Over"
    },
    {
        "number": 1348,
        "name": "Simon & Garfunkel",
        "song": "Scarborough Fair"
    },
    {
        "number": 1349,
        "name": "Kanye West & Jay Z",
        "song": "Niggas In Paris"
    },
    {
        "number": 1350,
        "name": "Lynyrd Skynyrd",
        "song": "Simple Man"
    },
    {
        "number": 1351,
        "name": "Earth, Wind & Fire",
        "song": "Boogie Wonderland"
    },
    {
        "number": 1352,
        "name": "Arcade Fire",
        "song": "Everything Now"
    },
    {
        "number": 1353,
        "name": "Les Poppys",
        "song": "Non Non Rien N'A Chang\u00e9"
    },
    {
        "number": 1354,
        "name": "Michael Kiwanuka",
        "song": "Home Again"
    },
    {
        "number": 1355,
        "name": "Marc Cohn",
        "song": "Walking In Memphis"
    },
    {
        "number": 1356,
        "name": "Green Day",
        "song": "Jesus Of Suburbia"
    },
    {
        "number": 1357,
        "name": "Elton John & Dua Lipa",
        "song": "Cold Heart (Pnau Remix)"
    },
    {
        "number": 1358,
        "name": "Melanie",
        "song": "Beautiful People"
    },
    {
        "number": 1359,
        "name": "Guus Meeuwis",
        "song": "De Weg"
    },
    {
        "number": 1360,
        "name": "Bob Dylan",
        "song": "The Times They Are A Changin'"
    },
    {
        "number": 1361,
        "name": "Janis Joplin",
        "song": "Cry Baby"
    },
    {
        "number": 1362,
        "name": "The The",
        "song": "Uncertain Smile"
    },
    {
        "number": 1363,
        "name": "Meau ft. Racoon",
        "song": "Dans M'n Ogen Dicht"
    },
    {
        "number": 1364,
        "name": "White Lies",
        "song": "Farewell To The Fairground"
    },
    {
        "number": 1365,
        "name": "Eagles",
        "song": "Tequila Sunrise"
    },
    {
        "number": 1366,
        "name": "Ti\u00ebsto",
        "song": "Traffic"
    },
    {
        "number": 1367,
        "name": "Talk Talk",
        "song": "Life's What You Make It"
    },
    {
        "number": 1368,
        "name": "Lucifer",
        "song": "House For Sale"
    },
    {
        "number": 1369,
        "name": "Di-rect",
        "song": "90s Kid"
    },
    {
        "number": 1370,
        "name": "Nirvana",
        "song": "About A Girl (Unplugged)"
    },
    {
        "number": 1371,
        "name": "Steppenwolf",
        "song": "Born To Be Wild"
    },
    {
        "number": 1372,
        "name": "U2 & BB King",
        "song": "When Love Comes To Town"
    },
    {
        "number": 1373,
        "name": "Harry Styles",
        "song": "Late Night Talking"
    },
    {
        "number": 1374,
        "name": "Bob Marley & The Wailers",
        "song": "Is This Love"
    },
    {
        "number": 1375,
        "name": "Pearl Jam",
        "song": "Daughter"
    },
    {
        "number": 1376,
        "name": "2Pac",
        "song": "Dear Mama"
    },
    {
        "number": 1377,
        "name": "Johan",
        "song": "Tumble And Fall"
    },
    {
        "number": 1378,
        "name": "Teskey Brothers",
        "song": "Hold Me"
    },
    {
        "number": 1379,
        "name": "Muse",
        "song": "Madness"
    },
    {
        "number": 1380,
        "name": "Doe Maar",
        "song": "Nederwiet"
    },
    {
        "number": 1381,
        "name": "Tears For Fears",
        "song": "Sowing The Seeds Of Love"
    },
    {
        "number": 1382,
        "name": "Faithless",
        "song": "We Come 1"
    },
    {
        "number": 1383,
        "name": "Kensington",
        "song": "Do I Ever"
    },
    {
        "number": 1384,
        "name": "Status Quo",
        "song": "Rockin' All Over The World"
    },
    {
        "number": 1385,
        "name": "Led Zeppelin",
        "song": "Since I\u2019ve Been Loving You"
    },
    {
        "number": 1386,
        "name": "Bl\u00f8f",
        "song": "Dichterbij Dan Ooit"
    },
    {
        "number": 1387,
        "name": "Ed Sheeran",
        "song": "Supermarket Flowers"
    },
    {
        "number": 1388,
        "name": "Pink Floyd",
        "song": "Breathe (In The Air)"
    },
    {
        "number": 1389,
        "name": "Snow Patrol",
        "song": "Just Say Yes"
    },
    {
        "number": 1390,
        "name": "Mark Knopfler",
        "song": "Going Home (Theme From Local Hero)"
    },
    {
        "number": 1391,
        "name": "Foo Fighters",
        "song": "Best Of You"
    },
    {
        "number": 1392,
        "name": "Lenny Kravitz",
        "song": "Let Love Rule"
    },
    {
        "number": 1393,
        "name": "Human League",
        "song": "Don't You Want Me"
    },
    {
        "number": 1394,
        "name": "Creedence Clearwater Revival",
        "song": "Down On The Corner"
    },
    {
        "number": 1395,
        "name": "Fleetwood Mac",
        "song": "Oh Well (Part I)"
    },
    {
        "number": 1396,
        "name": "Bee Gees",
        "song": "You Win Again"
    },
    {
        "number": 1397,
        "name": "Taylor Swift",
        "song": "We Are Never Ever Getting Back Together"
    },
    {
        "number": 1398,
        "name": "Laura Pausini",
        "song": "La Solitudine"
    },
    {
        "number": 1399,
        "name": "Mike & The Mechanics",
        "song": "The Living Years"
    },
    {
        "number": 1400,
        "name": "Seal",
        "song": "Crazy"
    },
    {
        "number": 1401,
        "name": "Nirvana",
        "song": "In Bloom"
    },
    {
        "number": 1402,
        "name": "Duran Duran",
        "song": "Save A Prayer"
    },
    {
        "number": 1403,
        "name": "Red Hot Chili Peppers",
        "song": "Give It Away"
    },
    {
        "number": 1404,
        "name": "Mr. Mister",
        "song": "Broken Wings"
    },
    {
        "number": 1405,
        "name": "Kensington",
        "song": "Riddles"
    },
    {
        "number": 1406,
        "name": "Spider Murphy Gang",
        "song": "Skandal Im Sperrbezirk"
    },
    {
        "number": 1407,
        "name": "Rob de Nijs",
        "song": "Niet Voor Het Laatst"
    },
    {
        "number": 1408,
        "name": "Manu Chao",
        "song": "Me Gustas Tu"
    },
    {
        "number": 1409,
        "name": "Creedence Clearwater Revival",
        "song": "Long As I Can See The Light"
    },
    {
        "number": 1410,
        "name": "Barbra Streisand",
        "song": "Memory"
    },
    {
        "number": 1411,
        "name": "Madonna",
        "song": "Frozen"
    },
    {
        "number": 1412,
        "name": "Thomas Acda, Paul de Munnik, Maan & Typhoon",
        "song": "Als Ik Je Weer Zie"
    },
    {
        "number": 1413,
        "name": "Lukas Graham",
        "song": "7 Years"
    },
    {
        "number": 1414,
        "name": "America",
        "song": "Ventura Highway"
    },
    {
        "number": 1415,
        "name": "Frank Boeijen",
        "song": "Hier Komt De Storm"
    },
    {
        "number": 1416,
        "name": "R.E.M.",
        "song": "Drive"
    },
    {
        "number": 1417,
        "name": "The Script ft. Will.I.Am",
        "song": "Hall Of Fame"
    },
    {
        "number": 1418,
        "name": "Andr\u00e9 Hazes",
        "song": "'n Vriend"
    },
    {
        "number": 1419,
        "name": "Live",
        "song": "The Dolphin's Cry"
    },
    {
        "number": 1420,
        "name": "David Bowie",
        "song": "Rebel Rebel"
    },
    {
        "number": 1421,
        "name": "Bangles",
        "song": "Eternal Flame"
    },
    {
        "number": 1422,
        "name": "Muse",
        "song": "Resistance"
    },
    {
        "number": 1423,
        "name": "Doobie Brothers",
        "song": "What A Fool Believes"
    },
    {
        "number": 1424,
        "name": "Nirvana",
        "song": "Something In The Way"
    },
    {
        "number": 1425,
        "name": "Post Malone",
        "song": "Circles"
    },
    {
        "number": 1426,
        "name": "Fleetwood Mac",
        "song": "Gypsy"
    },
    {
        "number": 1427,
        "name": "Leonard Cohen",
        "song": "Take This Waltz"
    },
    {
        "number": 1428,
        "name": "Marco Borsato",
        "song": "De Waarheid"
    },
    {
        "number": 1429,
        "name": "Doors",
        "song": "Roadhouse Blues"
    },
    {
        "number": 1430,
        "name": "Trammps",
        "song": "Disco Inferno"
    },
    {
        "number": 1431,
        "name": "Stevie Wonder",
        "song": "I Wish"
    },
    {
        "number": 1432,
        "name": "R.E.M.",
        "song": "Man On The Moon"
    },
    {
        "number": 1433,
        "name": "Muse",
        "song": "Undisclosed Desires"
    },
    {
        "number": 1434,
        "name": "Benson Boone",
        "song": "Beautiful Things"
    },
    {
        "number": 1435,
        "name": "Olivia Rodrigo",
        "song": "Good 4 U"
    },
    {
        "number": 1436,
        "name": "Imagine Dragons",
        "song": "On Top Of The World"
    },
    {
        "number": 1437,
        "name": "Eminem & Rihanna",
        "song": "The Monster"
    },
    {
        "number": 1438,
        "name": "Simon & Garfunkel",
        "song": "Cecilia"
    },
    {
        "number": 1439,
        "name": "Justin Timberlake",
        "song": "Can't Stop The Feeling!"
    },
    {
        "number": 1440,
        "name": "Peter Gabriel",
        "song": "Sledgehammer"
    },
    {
        "number": 1441,
        "name": "Earth & Fire",
        "song": "Memories"
    },
    {
        "number": 1442,
        "name": "Michael Andrews ft. Gary Jules",
        "song": "Mad World"
    },
    {
        "number": 1443,
        "name": "U2",
        "song": "Vertigo"
    },
    {
        "number": 1444,
        "name": "Tom Petty & The Heartbreakers",
        "song": "Learning To Fly"
    },
    {
        "number": 1445,
        "name": "Whitney Houston",
        "song": "I Have Nothing"
    },
    {
        "number": 1446,
        "name": "Bill Withers",
        "song": "Lovely Day"
    },
    {
        "number": 1447,
        "name": "Chappell Roan",
        "song": "Good Luck, Babe!"
    },
    {
        "number": 1448,
        "name": "Lady Gaga",
        "song": "Poker Face"
    },
    {
        "number": 1449,
        "name": "Jamiroquai",
        "song": "Virtual Insanity"
    },
    {
        "number": 1450,
        "name": "Beth Hart",
        "song": "L.A. Song"
    },
    {
        "number": 1451,
        "name": "Cure",
        "song": "Lovesong"
    },
    {
        "number": 1452,
        "name": "Bl\u00f8f",
        "song": "Wat Zou Je Doen"
    },
    {
        "number": 1453,
        "name": "Adele",
        "song": "Rumour Has It"
    },
    {
        "number": 1454,
        "name": "Ilse DeLange",
        "song": "I'm Not So Tough"
    },
    {
        "number": 1455,
        "name": "Kate Bush",
        "song": "Army Dreamers"
    },
    {
        "number": 1456,
        "name": "Smiths",
        "song": "Heaven Knows I'm Miserable Now"
    },
    {
        "number": 1457,
        "name": "Drs. P",
        "song": "Dodenrit"
    },
    {
        "number": 1458,
        "name": "Peter Gabriel",
        "song": "Biko"
    },
    {
        "number": 1459,
        "name": "Paul McCartney & Wings",
        "song": "Mull Of Kintyre"
    },
    {
        "number": 1460,
        "name": "Tom Waits",
        "song": "Tom Traubert's Blues (Waltzing Mathilda)"
    },
    {
        "number": 1461,
        "name": "Outfield",
        "song": "Your Love"
    },
    {
        "number": 1462,
        "name": "Spinvis",
        "song": "Bagagedrager"
    },
    {
        "number": 1463,
        "name": "Doobie Brothers",
        "song": "Long Train Running"
    },
    {
        "number": 1464,
        "name": "Dave Brubeck Quartet",
        "song": "Take Five"
    },
    {
        "number": 1465,
        "name": "Pet Shop Boys",
        "song": "It's A Sin"
    },
    {
        "number": 1466,
        "name": "Pommelien Thijs & Jaap Reesema",
        "song": "Nu Wij Niet Meer Praten"
    },
    {
        "number": 1467,
        "name": "John Mayer",
        "song": "Free Fallin' (Live)"
    },
    {
        "number": 1468,
        "name": "Alice Cooper",
        "song": "School's Out"
    },
    {
        "number": 1469,
        "name": "Golden Earring",
        "song": "Back Home"
    },
    {
        "number": 1470,
        "name": "Fugees",
        "song": "Killing Me Softly"
    },
    {
        "number": 1471,
        "name": "Danny Vera",
        "song": "Pressure Makes Diamonds (2020)"
    },
    {
        "number": 1472,
        "name": "Frank Ocean",
        "song": "Lost"
    },
    {
        "number": 1473,
        "name": "Robert Long",
        "song": "Kalverliefde"
    },
    {
        "number": 1474,
        "name": "Ralph McTell",
        "song": "Streets Of London"
    },
    {
        "number": 1475,
        "name": "Normaal",
        "song": "Alie"
    },
    {
        "number": 1476,
        "name": "Eminem",
        "song": "Like Toy Soldiers"
    },
    {
        "number": 1477,
        "name": "George Baker Selection",
        "song": "Little Green Bag"
    },
    {
        "number": 1478,
        "name": "The Script",
        "song": "If You Could See Me Now"
    },
    {
        "number": 1479,
        "name": "Imagine Dragons",
        "song": "Bones"
    },
    {
        "number": 1480,
        "name": "Foo Fighters",
        "song": "Times Like These"
    },
    {
        "number": 1481,
        "name": "Joe Cocker",
        "song": "N'Oubliez Jamais"
    },
    {
        "number": 1482,
        "name": "Sophie Ellis Bextor",
        "song": "Murder On The Dancefloor"
    },
    {
        "number": 1483,
        "name": "Herman Van Veen",
        "song": "Suzanne"
    },
    {
        "number": 1484,
        "name": "Of Monsters And Men",
        "song": "Little Talks"
    },
    {
        "number": 1485,
        "name": "Stevie Ray Vaughan",
        "song": "Pride And Joy"
    },
    {
        "number": 1486,
        "name": "Hall & Oates",
        "song": "Maneater"
    },
    {
        "number": 1487,
        "name": "Hollies",
        "song": "He Ain't Heavy, He's My Brother"
    },
    {
        "number": 1488,
        "name": "Iggy Pop & Kate Pierson",
        "song": "Candy"
    },
    {
        "number": 1489,
        "name": "Janis Ian",
        "song": "At Seventeen"
    },
    {
        "number": 1490,
        "name": "Billy Joel",
        "song": "Uptown Girl"
    },
    {
        "number": 1491,
        "name": "Simply Red",
        "song": "Stars"
    },
    {
        "number": 1492,
        "name": "Guns N' Roses",
        "song": "Live And Let Die"
    },
    {
        "number": 1493,
        "name": "Flemming",
        "song": "Amsterdam"
    },
    {
        "number": 1494,
        "name": "Metejoor & Hannah Mae",
        "song": "Wat Wil Je Van Mij"
    },
    {
        "number": 1495,
        "name": "Creedence Clearwater Revival",
        "song": "Up Around The Bend"
    },
    {
        "number": 1496,
        "name": "Led Zeppelin",
        "song": "Dazed And Confused"
    },
    {
        "number": 1497,
        "name": "Di-Rect",
        "song": "Devil Don't Care"
    },
    {
        "number": 1498,
        "name": "George Harrison",
        "song": "My Sweet Lord"
    },
    {
        "number": 1499,
        "name": "Cock Robin",
        "song": "The Promise You Made"
    },
    {
        "number": 1500,
        "name": "Level 42",
        "song": "Lessons In Love"
    },
    {
        "number": 1501,
        "name": "Pet Shop Boys",
        "song": "West End Girls"
    },
    {
        "number": 1502,
        "name": "Ben Howard",
        "song": "Keep Your Head Up"
    },
    {
        "number": 1503,
        "name": "War On Drugs",
        "song": "I Don't Live Here Anymore"
    },
    {
        "number": 1504,
        "name": "Lana Del Rey",
        "song": "Radio"
    },
    {
        "number": 1505,
        "name": "Elbow",
        "song": "Magnificent (She Says)"
    },
    {
        "number": 1506,
        "name": "U2",
        "song": "City Of Blinding Lights"
    },
    {
        "number": 1507,
        "name": "Smiths ",
        "song": "This Charming Man"
    },
    {
        "number": 1508,
        "name": "Faith No More",
        "song": "Epic"
    },
    {
        "number": 1509,
        "name": "Adele",
        "song": "Turning Tables"
    },
    {
        "number": 1510,
        "name": "Paolo Nutini",
        "song": "Candy"
    },
    {
        "number": 1511,
        "name": "Electric Light Orchestra",
        "song": "Don't Bring Me Down"
    },
    {
        "number": 1512,
        "name": "Sam Cooke",
        "song": "A Change Is Gonna Come"
    },
    {
        "number": 1513,
        "name": "Extreme",
        "song": "More Than Words"
    },
    {
        "number": 1514,
        "name": "Pat Benatar",
        "song": "Love Is A Battlefield"
    },
    {
        "number": 1515,
        "name": "Loreen",
        "song": "Euphoria"
    },
    {
        "number": 1516,
        "name": "Offspring",
        "song": "Pretty Fly (For A White Guy)"
    },
    {
        "number": 1517,
        "name": "Jeff Wayne & Justin Hayward",
        "song": "Forever Autumn"
    },
    {
        "number": 1518,
        "name": "Coldplay",
        "song": "Every Teardrop Is A Waterfall"
    },
    {
        "number": 1519,
        "name": "Acda & De Munnik",
        "song": "Mooi Liedje"
    },
    {
        "number": 1520,
        "name": "Michael Jackson",
        "song": "Stranger In Moscow"
    },
    {
        "number": 1521,
        "name": "Brian May",
        "song": "Too Much Love Will Kill You"
    },
    {
        "number": 1522,
        "name": "Cuby & the Blizzards",
        "song": "Somebody Will Know Someday"
    },
    {
        "number": 1523,
        "name": "David Bowie",
        "song": "Lazarus"
    },
    {
        "number": 1524,
        "name": "Golden Earring",
        "song": "Hold Me Now"
    },
    {
        "number": 1525,
        "name": "Walk The Moon",
        "song": "Shut Up And Dance"
    },
    {
        "number": 1526,
        "name": "Harry Styles",
        "song": "Music For A Sushi Restaurant"
    },
    {
        "number": 1527,
        "name": "Bl\u00f8f",
        "song": "Zaterdag"
    },
    {
        "number": 1528,
        "name": "Arctic Monkeys",
        "song": "Why'd You Only Call Me When You're High?"
    },
    {
        "number": 1529,
        "name": "Normaal",
        "song": "Ik Bun Moar Een Eenvoudige Boerenlul"
    },
    {
        "number": 1530,
        "name": "Nick & Simon",
        "song": "Pak Maar M'n Hand"
    },
    {
        "number": 1531,
        "name": "Andr\u00e9 Hazes",
        "song": "Het Laatste Rondje"
    },
    {
        "number": 1532,
        "name": "Radiohead",
        "song": "High And Dry"
    },
    {
        "number": 1533,
        "name": "C\u00e9line Dion & Barbra Streisand",
        "song": "Tell Him"
    },
    {
        "number": 1534,
        "name": "Tom Petty",
        "song": "Free Fallin'"
    },
    {
        "number": 1535,
        "name": "Bruce Hornsby & The Range",
        "song": "The Way It Is"
    },
    {
        "number": 1536,
        "name": "Dua Lipa",
        "song": "Houdini"
    },
    {
        "number": 1537,
        "name": "Pulp",
        "song": "Common People"
    },
    {
        "number": 1538,
        "name": "Eva Cassidy",
        "song": "Songbird"
    },
    {
        "number": 1539,
        "name": "Owl City",
        "song": "Fireflies"
    },
    {
        "number": 1540,
        "name": "R.E.M.",
        "song": "Shiny Happy People"
    },
    {
        "number": 1541,
        "name": "Yes",
        "song": "Roundabout"
    },
    {
        "number": 1542,
        "name": "P!nk & Willow Sage Hart",
        "song": "Cover Me In Sunshine"
    },
    {
        "number": 1543,
        "name": "Michael Jackson",
        "song": "Rock With You"
    },
    {
        "number": 1544,
        "name": "Beatles",
        "song": "Help"
    },
    {
        "number": 1545,
        "name": "Black",
        "song": "Wonderful Life"
    },
    {
        "number": 1546,
        "name": "Delerium ft. Sarah McLachlan",
        "song": "Silence (Tiesto Mix)"
    },
    {
        "number": 1547,
        "name": "Katie Melua",
        "song": "Nine Million Bicycles"
    },
    {
        "number": 1548,
        "name": "House Of Pain",
        "song": "Jump Around"
    },
    {
        "number": 1549,
        "name": "Elton John & Kiki Dee",
        "song": "Don't Go Breaking My Heart"
    },
    {
        "number": 1550,
        "name": "Andre Hazes",
        "song": "Ik Meen 't"
    },
    {
        "number": 1551,
        "name": "Eminem",
        "song": "Cleanin' Out My Closet"
    },
    {
        "number": 1552,
        "name": "Madonna",
        "song": "Live To Tell"
    },
    {
        "number": 1553,
        "name": "Kodaline",
        "song": "All I Want"
    },
    {
        "number": 1554,
        "name": "Queen",
        "song": "Save Me"
    },
    {
        "number": 1555,
        "name": "Blondie",
        "song": "Heart Of Glass"
    },
    {
        "number": 1556,
        "name": "Whitney Houston",
        "song": "Greatest Love Of All"
    },
    {
        "number": 1557,
        "name": "Robbie Williams",
        "song": "She's The One"
    },
    {
        "number": 1558,
        "name": "Herman Van Veen",
        "song": "Anne"
    },
    {
        "number": 1559,
        "name": "Lionel Richie",
        "song": "Hello"
    },
    {
        "number": 1560,
        "name": "David Bowie & Pat Metheny Group",
        "song": "This Is Not America"
    },
    {
        "number": 1561,
        "name": "Dire Straits",
        "song": "So Far Away"
    },
    {
        "number": 1562,
        "name": "Paolo Conte",
        "song": "Max"
    },
    {
        "number": 1563,
        "name": "Orchestral Manoeuvres In The Dark",
        "song": "Enola Gay"
    },
    {
        "number": 1564,
        "name": "Queens Of The Stone Age",
        "song": "Make It Wit Chu"
    },
    {
        "number": 1565,
        "name": "Robert Plant",
        "song": "Big Log"
    },
    {
        "number": 1566,
        "name": "Marco Borsato",
        "song": "Zij"
    },
    {
        "number": 1567,
        "name": "Cuby & the Blizzards",
        "song": "Appleknockers Flophouse"
    },
    {
        "number": 1568,
        "name": "Bush",
        "song": "Glycerine"
    },
    {
        "number": 1569,
        "name": "Meat Loaf",
        "song": "For Crying Out Loud"
    },
    {
        "number": 1570,
        "name": "Tom Petty & The Heartbreakers",
        "song": "Mary Jane's Last Dance"
    },
    {
        "number": 1571,
        "name": "Thin Lizzy",
        "song": "The Boys Are Back In Town"
    },
    {
        "number": 1572,
        "name": "Prodigy",
        "song": "No Good (Start The Dance)"
    },
    {
        "number": 1573,
        "name": "Florence + The Machine",
        "song": "You've Got The Love"
    },
    {
        "number": 1574,
        "name": "Elvis Presley",
        "song": "Love Me Tender"
    },
    {
        "number": 1575,
        "name": "Stromae",
        "song": "Tous Les Memes"
    },
    {
        "number": 1576,
        "name": "Typhoon",
        "song": "Hemel Valt"
    },
    {
        "number": 1577,
        "name": "Queen",
        "song": "You Don't Fool Me"
    },
    {
        "number": 1578,
        "name": "Haevn",
        "song": "Where The Heart Is"
    },
    {
        "number": 1579,
        "name": "Ilse DeLange",
        "song": "So Incredible"
    },
    {
        "number": 1580,
        "name": "Bob Marley & The Wailers",
        "song": "Stir It Up (Live)"
    },
    {
        "number": 1581,
        "name": "One Republic",
        "song": "Counting Stars"
    },
    {
        "number": 1582,
        "name": "Steve Harley & Cockney Rebel",
        "song": "Make Me Smile (Come Up And See Me)"
    },
    {
        "number": 1583,
        "name": "Michael Jackson",
        "song": "Human Nature"
    },
    {
        "number": 1584,
        "name": "Dubliners",
        "song": "Wild Rover"
    },
    {
        "number": 1585,
        "name": "Beatles",
        "song": "All You Need Is Love"
    },
    {
        "number": 1586,
        "name": "Gorillaz",
        "song": "On Melancholy Hill"
    },
    {
        "number": 1587,
        "name": "Tom Odell",
        "song": "Grow Old With Me"
    },
    {
        "number": 1588,
        "name": "Patti Smith Group",
        "song": "Because The Night"
    },
    {
        "number": 1589,
        "name": "Bruce Springsteen",
        "song": "Human Touch"
    },
    {
        "number": 1590,
        "name": "Cure",
        "song": "Just Like Heaven"
    },
    {
        "number": 1591,
        "name": "Pink",
        "song": "Raise Your Glass"
    },
    {
        "number": 1592,
        "name": "The National",
        "song": "Bloodbuzz Ohio"
    },
    {
        "number": 1593,
        "name": "ABBA",
        "song": "Summer Night City"
    },
    {
        "number": 1594,
        "name": "Live",
        "song": "Run To The Water"
    },
    {
        "number": 1595,
        "name": "Elvis Presley",
        "song": "Guitar Man"
    },
    {
        "number": 1596,
        "name": "Tracy Chapman",
        "song": "Talkin' Bout A Revolution"
    },
    {
        "number": 1597,
        "name": "Simply Red",
        "song": "If You Don't Know Me By Now"
    },
    {
        "number": 1598,
        "name": "Chris Stapleton",
        "song": "Cold"
    },
    {
        "number": 1599,
        "name": "Danny Vera",
        "song": "Hold On To Let Go"
    },
    {
        "number": 1600,
        "name": "The Pogues",
        "song": "Dirty Old Town"
    },
    {
        "number": 1601,
        "name": "Bruce Springsteen",
        "song": "Secret Garden"
    },
    {
        "number": 1602,
        "name": "Lana Del Rey",
        "song": "Doin' Time"
    },
    {
        "number": 1603,
        "name": "Stealers Wheel",
        "song": "Stuck In The Middle With You"
    },
    {
        "number": 1604,
        "name": "Crowded House",
        "song": "Weather With You"
    },
    {
        "number": 1605,
        "name": "Frank Boeijen",
        "song": "Winter In Hamburg"
    },
    {
        "number": 1606,
        "name": "Imagine Dragons",
        "song": "Bad Liar"
    },
    {
        "number": 1607,
        "name": "Snollebollekes",
        "song": "Links Rechts"
    },
    {
        "number": 1608,
        "name": "Moody Blues",
        "song": "Tuesday Afternoon"
    },
    {
        "number": 1609,
        "name": "Willie Nelson",
        "song": "Always On My Mind"
    },
    {
        "number": 1610,
        "name": "Tears For Fears",
        "song": "Head Over Heels"
    },
    {
        "number": 1611,
        "name": "The Rolling Stones",
        "song": "Angry"
    },
    {
        "number": 1612,
        "name": "Patrick Hernandez",
        "song": "Born To Be Alive"
    },
    {
        "number": 1613,
        "name": "Alan Parsons Project",
        "song": "Don't Answer Me"
    },
    {
        "number": 1614,
        "name": "Supertramp",
        "song": "Hide In Your Shell"
    },
    {
        "number": 1615,
        "name": "Julio Iglesias",
        "song": "Quiero"
    },
    {
        "number": 1616,
        "name": "Andr\u00e9 van Duin",
        "song": "Als De Zon Schijnt"
    },
    {
        "number": 1617,
        "name": "Clouseau",
        "song": "Domino"
    },
    {
        "number": 1618,
        "name": "Japan",
        "song": "Nightporter"
    },
    {
        "number": 1619,
        "name": "Rod Stewart",
        "song": "Maggie May"
    },
    {
        "number": 1620,
        "name": "Duran Duran",
        "song": "The Reflex"
    },
    {
        "number": 1621,
        "name": "Chris Stapleton",
        "song": "White Horse"
    },
    {
        "number": 1622,
        "name": "Coldplay",
        "song": "Charlie Brown"
    },
    {
        "number": 1623,
        "name": "S10",
        "song": "Adem Je In"
    },
    {
        "number": 1624,
        "name": "Toto",
        "song": "Home Of The Brave"
    },
    {
        "number": 1625,
        "name": "Snelle & Maan",
        "song": "Blijven Slapen"
    },
    {
        "number": 1626,
        "name": "Madonna",
        "song": "La Isla Bonita"
    },
    {
        "number": 1627,
        "name": "Dido",
        "song": "White Flag"
    },
    {
        "number": 1628,
        "name": "Frans Halsema & Jenny Arean",
        "song": "Vluchten Kan Niet Meer"
    },
    {
        "number": 1629,
        "name": "Elton John",
        "song": "Sorry Seems To Be The Hardest Word"
    },
    {
        "number": 1630,
        "name": "Billy Idol",
        "song": "Eyes Without A Face"
    },
    {
        "number": 1631,
        "name": "Adele",
        "song": "Water Under The Bridge"
    },
    {
        "number": 1632,
        "name": "Elton John",
        "song": "Can You Feel The Love Tonight"
    },
    {
        "number": 1633,
        "name": "Kane",
        "song": "Damn Those Eyes"
    },
    {
        "number": 1634,
        "name": "Patrick Bruel",
        "song": "Casser La Voix (Live)"
    },
    {
        "number": 1635,
        "name": "Tim Hardin",
        "song": "How Can We Hang On To A Dream"
    },
    {
        "number": 1636,
        "name": "Ramses Shaffy",
        "song": "Sammy"
    },
    {
        "number": 1637,
        "name": "Clannad",
        "song": "Theme From 'Harry's Game'"
    },
    {
        "number": 1638,
        "name": "Tina Turner",
        "song": "We Don't Need Another Hero"
    },
    {
        "number": 1639,
        "name": "Douwe Bob & Jacqueline Govaert",
        "song": "I Do"
    },
    {
        "number": 1640,
        "name": "Bruce Springsteen",
        "song": "Racing In The Street"
    },
    {
        "number": 1641,
        "name": "Snow Patrol",
        "song": "Shut Your Eyes"
    },
    {
        "number": 1642,
        "name": "Stevie Wonder",
        "song": "Sir Duke"
    },
    {
        "number": 1643,
        "name": "Who",
        "song": "Won't Get Fooled Again"
    },
    {
        "number": 1644,
        "name": "Within Temptation",
        "song": "Memories"
    },
    {
        "number": 1645,
        "name": "Bruno Mars",
        "song": "Grenade"
    },
    {
        "number": 1646,
        "name": "Rolling Stones",
        "song": "Under My Thumb"
    },
    {
        "number": 1647,
        "name": "Etta James",
        "song": "I'd Rather Go Blind"
    },
    {
        "number": 1648,
        "name": "George Michael & Aretha Franklin",
        "song": "I Knew You Were Waiting"
    },
    {
        "number": 1649,
        "name": "Dire Straits",
        "song": "Water Of Love"
    },
    {
        "number": 1650,
        "name": "Jean Michel Jarre",
        "song": "Oxygene IV"
    },
    {
        "number": 1651,
        "name": "Thin Lizzy",
        "song": "Whisky In The Jar"
    },
    {
        "number": 1652,
        "name": "Eric Clapton",
        "song": "Cocaine"
    },
    {
        "number": 1653,
        "name": "Guns N' Roses",
        "song": "You Could Be Mine"
    },
    {
        "number": 1654,
        "name": "Brainbox",
        "song": "Summertime"
    },
    {
        "number": 1655,
        "name": "Stereophonics",
        "song": "Dakota"
    },
    {
        "number": 1656,
        "name": "Genesis",
        "song": "Home By The Sea"
    },
    {
        "number": 1657,
        "name": "Roberta Flack",
        "song": "The First Time Ever I Saw Your Face"
    },
    {
        "number": 1658,
        "name": "Michael Jackson",
        "song": "Will You Be There"
    },
    {
        "number": 1659,
        "name": "Amy Winehouse",
        "song": "Love Is A Losing Game"
    },
    {
        "number": 1660,
        "name": "Johnny Cash",
        "song": "San Quentin"
    },
    {
        "number": 1661,
        "name": "Joe Cocker",
        "song": "Unchain My Heart"
    },
    {
        "number": 1662,
        "name": "ABBA",
        "song": "Money Money Money"
    },
    {
        "number": 1663,
        "name": "Niall Horan",
        "song": "Slow Hands"
    },
    {
        "number": 1664,
        "name": "De Dijk",
        "song": "Laat Het Vanavond Gebeuren"
    },
    {
        "number": 1665,
        "name": "Nits",
        "song": "Nescio"
    },
    {
        "number": 1666,
        "name": "Krezip",
        "song": "Lost Without You"
    },
    {
        "number": 1667,
        "name": "Rolling Stones",
        "song": "Little Red Rooster"
    },
    {
        "number": 1668,
        "name": "Paul de Leeuw",
        "song": "Vlieg Met Me Mee (Live)"
    },
    {
        "number": 1669,
        "name": "Amanda Marshall",
        "song": "Beautiful Goodbye"
    },
    {
        "number": 1670,
        "name": "Hollies",
        "song": "The Air That I Breathe"
    },
    {
        "number": 1671,
        "name": "Golden Earring",
        "song": "I Can't Sleep Without You (Live)"
    },
    {
        "number": 1672,
        "name": "Suzanne Vega",
        "song": "Luka"
    },
    {
        "number": 1673,
        "name": "Ed Sheeran",
        "song": "Bad Habits"
    },
    {
        "number": 1674,
        "name": "Police",
        "song": "Walking On The Moon"
    },
    {
        "number": 1675,
        "name": "Stereophonics",
        "song": "Maybe Tomorrow"
    },
    {
        "number": 1676,
        "name": "Twarres",
        "song": "Wer Bisto"
    },
    {
        "number": 1677,
        "name": "Roy Orbison",
        "song": "In Dreams"
    },
    {
        "number": 1678,
        "name": "Cyndi Lauper",
        "song": "Time After Time"
    },
    {
        "number": 1679,
        "name": "Barry Ryan",
        "song": "Eloise"
    },
    {
        "number": 1680,
        "name": "USA for Africa",
        "song": "We Are The World"
    },
    {
        "number": 1681,
        "name": "Therapy?",
        "song": "Diane"
    },
    {
        "number": 1682,
        "name": "Fleetwood Mac",
        "song": "Big Love"
    },
    {
        "number": 1683,
        "name": "Sia",
        "song": "Unstoppable"
    },
    {
        "number": 1684,
        "name": "Bruno Mars",
        "song": "24K Magic"
    },
    {
        "number": 1685,
        "name": "UB40",
        "song": "Food For Thought"
    },
    {
        "number": 1686,
        "name": "Swedish House Mafia ft. The Weeknd",
        "song": "Moth To A Flame"
    },
    {
        "number": 1687,
        "name": "Elvis Presley",
        "song": "Return To Sender"
    },
    {
        "number": 1688,
        "name": "Michael Jackson",
        "song": "Don't Stop 'til You Get Enough"
    },
    {
        "number": 1689,
        "name": "Andr\u00e9 Hazes",
        "song": "Het Is Koud Zonder Jou"
    },
    {
        "number": 1690,
        "name": "Hans De Booij",
        "song": "Annabel"
    },
    {
        "number": 1691,
        "name": "David Bowie",
        "song": "Golden Years"
    },
    {
        "number": 1692,
        "name": "The Weeknd ft. Daft Punk",
        "song": "Starboy"
    },
    {
        "number": 1693,
        "name": "Don Henley",
        "song": "New York Minute"
    },
    {
        "number": 1694,
        "name": "Meat Loaf",
        "song": "Heaven Can Wait"
    },
    {
        "number": 1695,
        "name": "Diggy Dex & Vali",
        "song": "La Vie Est Belle"
    },
    {
        "number": 1696,
        "name": "Peter Gabriel",
        "song": "In Your Eyes"
    },
    {
        "number": 1697,
        "name": "Beatles",
        "song": "She's Leaving Home"
    },
    {
        "number": 1698,
        "name": "Babys",
        "song": "Everytime I Think Of You"
    },
    {
        "number": 1699,
        "name": "Coldplay",
        "song": "Green Eyes"
    },
    {
        "number": 1700,
        "name": "Youp van 't Hek",
        "song": "Flappie"
    },
    {
        "number": 1701,
        "name": "Backstreet Boys",
        "song": "Everybody (Backstreet's Back)"
    },
    {
        "number": 1702,
        "name": "Metallica",
        "song": "Memory Remains"
    },
    {
        "number": 1703,
        "name": "The Verve",
        "song": "The Drugs Don't Work"
    },
    {
        "number": 1704,
        "name": "Who",
        "song": "Overture (Tommy)"
    },
    {
        "number": 1705,
        "name": "Volbeat ft. Sarah Blackwood",
        "song": "Lonesome Rider"
    },
    {
        "number": 1706,
        "name": "KISS",
        "song": "Sure Know Something"
    },
    {
        "number": 1707,
        "name": "Smashing Pumpkins",
        "song": "Bullet With Butterfly Wings"
    },
    {
        "number": 1708,
        "name": "James Blunt",
        "song": "Goodbye My Lover"
    },
    {
        "number": 1709,
        "name": "Guano Apes",
        "song": "Open Your Eyes"
    },
    {
        "number": 1710,
        "name": "Norah Jones",
        "song": "Sunrise"
    },
    {
        "number": 1711,
        "name": "Stevie Wonder",
        "song": "Isn't She Lovely"
    },
    {
        "number": 1712,
        "name": "John Mayer",
        "song": "Last Train Home"
    },
    {
        "number": 1713,
        "name": "Prince & The Revolution",
        "song": "I Would Die 4 U"
    },
    {
        "number": 1714,
        "name": "Talk Talk",
        "song": "Living In Another World"
    },
    {
        "number": 1715,
        "name": "Sugarhill Gang",
        "song": "Rapper's Delight"
    },
    {
        "number": 1716,
        "name": "Martin Garrix",
        "song": "Animals"
    },
    {
        "number": 1717,
        "name": "Red Hot Chili Peppers",
        "song": "By The Way"
    },
    {
        "number": 1718,
        "name": "Chef'Special",
        "song": "Speed Of Light"
    },
    {
        "number": 1719,
        "name": "Black Crowes",
        "song": "Remedy"
    },
    {
        "number": 1720,
        "name": "Alan Walker",
        "song": "Faded"
    },
    {
        "number": 1721,
        "name": "Frankie Goes To Hollywood",
        "song": "Relax"
    },
    {
        "number": 1722,
        "name": "Ed Sheeran",
        "song": "Shivers"
    },
    {
        "number": 1723,
        "name": "Anouk",
        "song": "For Bitter Or Worse"
    },
    {
        "number": 1724,
        "name": "Weather Girls",
        "song": "It's Raining Men"
    },
    {
        "number": 1725,
        "name": "Creed",
        "song": "With Arms Wide Open"
    },
    {
        "number": 1726,
        "name": "Herman Brood & Henny Vrienten",
        "song": "Als Je Wint"
    },
    {
        "number": 1727,
        "name": "Kings Of Leon",
        "song": "Pyro"
    },
    {
        "number": 1728,
        "name": "Chris Rea",
        "song": "Josephine"
    },
    {
        "number": 1729,
        "name": "S10 & Blof",
        "song": "Laat Me Los"
    },
    {
        "number": 1730,
        "name": "Cats",
        "song": "Times Were When"
    },
    {
        "number": 1731,
        "name": "Danny Vera",
        "song": "The Devil's Son"
    },
    {
        "number": 1732,
        "name": "Empire Of The Sun",
        "song": "Walking On A Dream"
    },
    {
        "number": 1733,
        "name": "Tom Jones",
        "song": "Green Green Grass Of Home"
    },
    {
        "number": 1734,
        "name": "Earth & Fire",
        "song": "Weekend"
    },
    {
        "number": 1735,
        "name": "Yes",
        "song": "Close To The Edge"
    },
    {
        "number": 1736,
        "name": "Prodigy",
        "song": "Breathe"
    },
    {
        "number": 1737,
        "name": "Rolling Stones",
        "song": "Midnight Rambler"
    },
    {
        "number": 1738,
        "name": "The National",
        "song": "I Need My Girl"
    },
    {
        "number": 1739,
        "name": "Chicago",
        "song": "25 Or 6 To 4"
    },
    {
        "number": 1740,
        "name": "Vance Joy",
        "song": "Riptide"
    },
    {
        "number": 1741,
        "name": "Jacques Brel",
        "song": "Mijn Vlakke Land"
    },
    {
        "number": 1742,
        "name": "Youssou N'Dour & Neneh Cherry",
        "song": "7 Seconds"
    },
    {
        "number": 1743,
        "name": "Avicii",
        "song": "Addicted To You"
    },
    {
        "number": 1744,
        "name": "Bee Gees",
        "song": "Spicks And Specks"
    },
    {
        "number": 1745,
        "name": "The Hollies",
        "song": "Long Cool Woman (In A Black Dress)"
    },
    {
        "number": 1746,
        "name": "Imagine Dragons",
        "song": "Sharks"
    },
    {
        "number": 1747,
        "name": "Foo Fighters",
        "song": "All My Life"
    },
    {
        "number": 1748,
        "name": "Tanita Tikaram",
        "song": "Twist In My Sobriety"
    },
    {
        "number": 1749,
        "name": "Curtis Mayfield",
        "song": "Move On Up"
    },
    {
        "number": 1750,
        "name": "Black Keys",
        "song": "Gold On The Ceiling"
    },
    {
        "number": 1751,
        "name": "Editors",
        "song": "An End Has A Start"
    },
    {
        "number": 1752,
        "name": "Bl\u00f8f",
        "song": "Hier"
    },
    {
        "number": 1753,
        "name": "Buoys",
        "song": "Give Up Your Guns"
    },
    {
        "number": 1754,
        "name": "Guus Meeuwis",
        "song": "'t Dondert En 't Bliksemt"
    },
    {
        "number": 1755,
        "name": "Marvin Gaye",
        "song": "I Heard It Through The Grapevine"
    },
    {
        "number": 1756,
        "name": "Roger Glover & Guests",
        "song": "Love Is All"
    },
    {
        "number": 1757,
        "name": "Coldplay",
        "song": "Talk"
    },
    {
        "number": 1758,
        "name": "Marvin Gaye",
        "song": "Sexual Healing"
    },
    {
        "number": 1759,
        "name": "Floor Jansen",
        "song": "Fire"
    },
    {
        "number": 1760,
        "name": "Armin van Buuren",
        "song": "Blah Blah Blah"
    },
    {
        "number": 1761,
        "name": "ABBA",
        "song": "The Name Of The Game"
    },
    {
        "number": 1762,
        "name": "Led Zeppelin",
        "song": "Black Dog"
    },
    {
        "number": 1763,
        "name": "One Direction",
        "song": "Night Changes"
    },
    {
        "number": 1764,
        "name": "R.E.M.",
        "song": "The One I Love"
    },
    {
        "number": 1765,
        "name": "Hozier",
        "song": "Too Sweet"
    },
    {
        "number": 1766,
        "name": "Wheatus",
        "song": "Teenage Dirtbag"
    },
    {
        "number": 1767,
        "name": "Neil Diamond",
        "song": "Love On The Rocks"
    },
    {
        "number": 1768,
        "name": "Jimi Hendrix Experience",
        "song": "Purple Haze"
    },
    {
        "number": 1769,
        "name": "Michael Bubl\u00e9",
        "song": "Feeling Good"
    },
    {
        "number": 1770,
        "name": "Eminem",
        "song": "My Name Is"
    },
    {
        "number": 1771,
        "name": "Elvis vs. Junkie XL",
        "song": "A Little Less Conversation"
    },
    {
        "number": 1772,
        "name": "U2",
        "song": "Angel Of Harlem"
    },
    {
        "number": 1773,
        "name": "Crash Test Dummies",
        "song": "MMm MMm MMm MMm"
    },
    {
        "number": 1774,
        "name": "Cyndi Lauper",
        "song": "Girls Just Want To Have Fun"
    },
    {
        "number": 1775,
        "name": "Rolling Stones",
        "song": "Jumpin' Jack Flash"
    },
    {
        "number": 1776,
        "name": "The Script",
        "song": "Breakeven"
    },
    {
        "number": 1777,
        "name": "Van Halen",
        "song": "Panama"
    },
    {
        "number": 1778,
        "name": "Queen",
        "song": "Tie Your Mother Down"
    },
    {
        "number": 1779,
        "name": "Boudewijn De Groot",
        "song": "Prikkebeen"
    },
    {
        "number": 1780,
        "name": "Emerson, Lake & Palmer",
        "song": "Peter Gunn Theme"
    },
    {
        "number": 1781,
        "name": "Ronan Keating",
        "song": "When You Say Nothing At All"
    },
    {
        "number": 1782,
        "name": "Cutting Crew",
        "song": "I Just Died In Your Arms Tonight"
    },
    {
        "number": 1783,
        "name": "Michael Jackson",
        "song": "The Way You Make Me Feel"
    },
    {
        "number": 1784,
        "name": "Lewis Capaldi",
        "song": "Wish You The Best"
    },
    {
        "number": 1785,
        "name": "Mika",
        "song": "Grace Kelly"
    },
    {
        "number": 1786,
        "name": "Rihanna ft. Mikky Ekko",
        "song": "Stay"
    },
    {
        "number": 1787,
        "name": "Ronde",
        "song": "Bright Eyes"
    },
    {
        "number": 1788,
        "name": "Outkast",
        "song": "Hey Ya!"
    },
    {
        "number": 1789,
        "name": "Alain Clark",
        "song": "Father & Friend"
    },
    {
        "number": 1790,
        "name": "Billy Joel",
        "song": "New York State Of Mind"
    },
    {
        "number": 1791,
        "name": "Racoon",
        "song": "Shoes Of Lightning"
    },
    {
        "number": 1792,
        "name": "Herbert Gr\u00f6nemeyer",
        "song": "Mensch"
    },
    {
        "number": 1793,
        "name": "Rowwen H\u00e8ze",
        "song": "'T Roeie Klied"
    },
    {
        "number": 1794,
        "name": "Ramses Shaffy",
        "song": "Wij Zullen Doorgaan"
    },
    {
        "number": 1795,
        "name": "Alanis Morissette",
        "song": "Thank U"
    },
    {
        "number": 1796,
        "name": "Creedence Clearwater Revival",
        "song": "Born On The Bayou"
    },
    {
        "number": 1797,
        "name": "Prince",
        "song": "The Cross"
    },
    {
        "number": 1798,
        "name": "Sting & Cheb Mami",
        "song": "Desert Rose"
    },
    {
        "number": 1799,
        "name": "Marvin Gaye & Tammi Terrell",
        "song": "Ain't No Mountain High Enough"
    },
    {
        "number": 1800,
        "name": "Luke Combs",
        "song": "Fast Car"
    },
    {
        "number": 1801,
        "name": "Herman Brood & His Wild Romance",
        "song": "Still Believe"
    },
    {
        "number": 1802,
        "name": "Billy Ocean",
        "song": "Love Really Hurts Without You"
    },
    {
        "number": 1803,
        "name": "Van Morrison",
        "song": "Into The Mystic"
    },
    {
        "number": 1804,
        "name": "A-Ha",
        "song": "Hunting High And Low"
    },
    {
        "number": 1805,
        "name": "Paul Simon",
        "song": "Late In The Evening"
    },
    {
        "number": 1806,
        "name": "Post Malone",
        "song": "Chemical"
    },
    {
        "number": 1807,
        "name": "Ultravox",
        "song": "Dancing With Tears In My Eyes"
    },
    {
        "number": 1808,
        "name": "Maarten van Roozendaal",
        "song": "Red Mij Niet"
    },
    {
        "number": 1809,
        "name": "Michael Jackson",
        "song": "Off The Wall"
    },
    {
        "number": 1810,
        "name": "Grover Washington jr. & Bill Withers",
        "song": "Just The Two Of Us"
    },
    {
        "number": 1811,
        "name": "David Bowie",
        "song": "The Man Who Sold The World"
    },
    {
        "number": 1812,
        "name": "Editors",
        "song": "The Racing Rats"
    },
    {
        "number": 1813,
        "name": "Armand",
        "song": "Ben Ik Te Min"
    },
    {
        "number": 1814,
        "name": "Joe Cocker & Jennifer Warnes",
        "song": "Up Where We Belong"
    },
    {
        "number": 1815,
        "name": "Elvis Presley",
        "song": "Are You Lonesome Tonight"
    },
    {
        "number": 1816,
        "name": "Cher",
        "song": "Believe"
    },
    {
        "number": 1817,
        "name": "Pink",
        "song": "Never Gonna Not Dance Again"
    },
    {
        "number": 1818,
        "name": "Beastie Boys",
        "song": "Fight For Your Right (To Party)"
    },
    {
        "number": 1819,
        "name": "Spinvis",
        "song": "Voor Ik Vergeet"
    },
    {
        "number": 1820,
        "name": "Billy Joel",
        "song": "Honesty"
    },
    {
        "number": 1821,
        "name": "Beatles",
        "song": "I Am The Walrus"
    },
    {
        "number": 1822,
        "name": "James Taylor",
        "song": "Fire And Rain"
    },
    {
        "number": 1823,
        "name": "U2",
        "song": "Ordinary Love"
    },
    {
        "number": 1824,
        "name": "Van Morrison",
        "song": "Moondance"
    },
    {
        "number": 1825,
        "name": "David Bowie",
        "song": "Blackstar"
    },
    {
        "number": 1826,
        "name": "Notorious B.I.G.",
        "song": "Hypnotize"
    },
    {
        "number": 1827,
        "name": "Pink",
        "song": "Dear Mr President"
    },
    {
        "number": 1828,
        "name": "LP",
        "song": "Lost On You"
    },
    {
        "number": 1829,
        "name": "Snelle",
        "song": "Re\u00fcnie"
    },
    {
        "number": 1830,
        "name": "Prince & The Revolution",
        "song": "Let's Go Crazy"
    },
    {
        "number": 1831,
        "name": "Deep Purple",
        "song": "Black Night"
    },
    {
        "number": 1832,
        "name": "Ed Sheeran",
        "song": "Galway Girl"
    },
    {
        "number": 1833,
        "name": "Guus Meeuwis",
        "song": "Proosten"
    },
    {
        "number": 1834,
        "name": "Beatles",
        "song": "Lucy In The Sky With Diamonds"
    },
    {
        "number": 1835,
        "name": "Foreigner",
        "song": "Cold As Ice"
    },
    {
        "number": 1836,
        "name": "Bob Marley & The Wailers",
        "song": "Buffalo Soldier"
    },
    {
        "number": 1837,
        "name": "Bill Medley & Jennifer Warnes",
        "song": "I've Had The Time Of My Life"
    },
    {
        "number": 1838,
        "name": "James Taylor",
        "song": "You've Got A Friend"
    },
    {
        "number": 1839,
        "name": "Beatles",
        "song": "Ob La Di, Ob La Da"
    },
    {
        "number": 1840,
        "name": "Bruce Springsteen",
        "song": "Brilliant Disguise"
    },
    {
        "number": 1841,
        "name": "Sweet",
        "song": "Fox On The Run"
    },
    {
        "number": 1842,
        "name": "Vandenberg",
        "song": "Burning Heart"
    },
    {
        "number": 1843,
        "name": "Coldplay",
        "song": "A Head Full Of Dreams"
    },
    {
        "number": 1844,
        "name": "De Kast",
        "song": "Hart Van Mijn Gevoel"
    },
    {
        "number": 1845,
        "name": "Boudewijn De Groot",
        "song": "Als De Rook Om Je Hoofd Is Verdwenen"
    },
    {
        "number": 1846,
        "name": "Bruce Springsteen",
        "song": "Hungry Heart"
    },
    {
        "number": 1847,
        "name": "Frankie Goes To Hollywood",
        "song": "Two Tribes"
    },
    {
        "number": 1848,
        "name": "Toto",
        "song": "I'll Be Over You"
    },
    {
        "number": 1849,
        "name": "Drukwerk",
        "song": "Schijn een lichtje op mij"
    },
    {
        "number": 1850,
        "name": "AC/DC",
        "song": "It's A Long Way To The Top (If You Wanna Rock 'N Roll)"
    },
    {
        "number": 1851,
        "name": "Reinhard Mey",
        "song": "Gute Nacht Freunde"
    },
    {
        "number": 1852,
        "name": "Tears For Fears",
        "song": "Mad World"
    },
    {
        "number": 1853,
        "name": "Electric Light Orchestra",
        "song": "Livin' Thing"
    },
    {
        "number": 1854,
        "name": "Ramones",
        "song": "Blitzkrieg Bop"
    },
    {
        "number": 1855,
        "name": "Gilbert Becaud",
        "song": "Nathalie"
    },
    {
        "number": 1856,
        "name": "Barbra Streisand",
        "song": "The Way We Were"
    },
    {
        "number": 1857,
        "name": "Dolly Dots",
        "song": "Love Me Just A Little Bit More"
    },
    {
        "number": 1858,
        "name": "Prodigy",
        "song": "Out Of Space"
    },
    {
        "number": 1859,
        "name": "Stevie Wonder",
        "song": "As"
    },
    {
        "number": 1860,
        "name": "Bruno Mars",
        "song": "Just The Way You Are"
    },
    {
        "number": 1861,
        "name": "2 Brothers On The 4Th Floor",
        "song": "Come Take My Hand"
    },
    {
        "number": 1862,
        "name": "Bonnie Raitt",
        "song": "I Can't Make You Love Me"
    },
    {
        "number": 1863,
        "name": "Boudewijn De Groot",
        "song": "Een Meisje Van 16"
    },
    {
        "number": 1864,
        "name": "Nina Simone",
        "song": "My Baby Just Cares For Me"
    },
    {
        "number": 1865,
        "name": "Mumford & Sons",
        "song": "Hopeless Wanderer"
    },
    {
        "number": 1866,
        "name": "Swedish House Mafia ft. John Martin",
        "song": "Don't You Worry Child"
    },
    {
        "number": 1867,
        "name": "Paul Simon",
        "song": "Homeless"
    },
    {
        "number": 1868,
        "name": "Boney M",
        "song": "Rivers Of Babylon"
    },
    {
        "number": 1869,
        "name": "Coldplay",
        "song": "In My Place"
    },
    {
        "number": 1870,
        "name": "Sera",
        "song": "Head Held High"
    },
    {
        "number": 1871,
        "name": "Van Halen",
        "song": "Why Can't This Be Love"
    },
    {
        "number": 1872,
        "name": "Beatles",
        "song": "Sgt. Pepper\u2019s Lonely Hearts Club Band"
    },
    {
        "number": 1873,
        "name": "Vitesse",
        "song": "Rosalyn"
    },
    {
        "number": 1874,
        "name": "B\u00f6kkers",
        "song": "Kold Bloed"
    },
    {
        "number": 1875,
        "name": "George Michael",
        "song": "One More Try"
    },
    {
        "number": 1876,
        "name": "Diesel",
        "song": "Sausolito Summernight"
    },
    {
        "number": 1877,
        "name": "Whitney Houston",
        "song": "One Moment In Time"
    },
    {
        "number": 1878,
        "name": "Robert Cray Band",
        "song": "Right Next Door (Because Of Me)"
    },
    {
        "number": 1879,
        "name": "Run DMC ft. Aerosmith",
        "song": "Walk This Way"
    },
    {
        "number": 1880,
        "name": "Queen",
        "song": "A Winter's Tale"
    },
    {
        "number": 1881,
        "name": "Dan Hartman",
        "song": "Relight My Fire"
    },
    {
        "number": 1882,
        "name": "Doe Maar",
        "song": "Tijd Genoeg"
    },
    {
        "number": 1883,
        "name": "Beatles",
        "song": "Here There And Everywhere"
    },
    {
        "number": 1884,
        "name": "Coldplay x BTS",
        "song": "My Universe"
    },
    {
        "number": 1885,
        "name": "Beyonc\u00e9",
        "song": "Love On Top"
    },
    {
        "number": 1886,
        "name": "Scott McKenzie",
        "song": "San Francisco (Be Sure To Wear Some Flowers In Your Hair)"
    },
    {
        "number": 1887,
        "name": "Golden Earring",
        "song": "Weekend Love"
    },
    {
        "number": 1888,
        "name": "Doors",
        "song": "Love Her Madly"
    },
    {
        "number": 1889,
        "name": "Rob de Nijs",
        "song": "Zondag"
    },
    {
        "number": 1890,
        "name": "Steely Dan",
        "song": "Do It Again"
    },
    {
        "number": 1891,
        "name": "Beyonc\u00e9 & Jay-Z",
        "song": "Crazy In Love"
    },
    {
        "number": 1892,
        "name": "Genesis",
        "song": "Invisible Touch"
    },
    {
        "number": 1893,
        "name": "Boney M",
        "song": "Rasputin"
    },
    {
        "number": 1894,
        "name": "Crowded House",
        "song": "Into Temptation"
    },
    {
        "number": 1895,
        "name": "Kinks",
        "song": "Waterloo Sunset"
    },
    {
        "number": 1896,
        "name": "Chris Isaak",
        "song": "Blue Hotel"
    },
    {
        "number": 1897,
        "name": "Otis Redding",
        "song": "I've Got Dreams To Remember"
    },
    {
        "number": 1898,
        "name": "PHD",
        "song": "I Won't Let You Down"
    },
    {
        "number": 1899,
        "name": "Flemming",
        "song": "Paracetamollen"
    },
    {
        "number": 1900,
        "name": "Willie Nelson",
        "song": "On The Road Again"
    },
    {
        "number": 1901,
        "name": "2 Unlimited",
        "song": "No Limit"
    },
    {
        "number": 1902,
        "name": "Phil Collins",
        "song": "Take Me Home"
    },
    {
        "number": 1903,
        "name": "Arctic Monkeys",
        "song": "Snap Out Of It"
    },
    {
        "number": 1904,
        "name": "Ten Years After",
        "song": "I'm Going Home"
    },
    {
        "number": 1905,
        "name": "Nielson",
        "song": "IJskoud"
    },
    {
        "number": 1906,
        "name": "George Michael",
        "song": "Older"
    },
    {
        "number": 1907,
        "name": "Santana",
        "song": "Europa (Earth's Cry Heaven's Smile)"
    },
    {
        "number": 1908,
        "name": "Status Quo",
        "song": "In The Army Now"
    },
    {
        "number": 1909,
        "name": "Kensington",
        "song": "All For Nothing"
    },
    {
        "number": 1910,
        "name": "Kane",
        "song": "No Surrender"
    },
    {
        "number": 1911,
        "name": "Muse",
        "song": "Feeling Good"
    },
    {
        "number": 1912,
        "name": "Ella Fitzgerald & Louis Armstrong",
        "song": "Summertime"
    },
    {
        "number": 1913,
        "name": "Green Day",
        "song": "When I Come Around"
    },
    {
        "number": 1914,
        "name": "Leonard Cohen",
        "song": "Famous Blue Raincoat"
    },
    {
        "number": 1915,
        "name": "Fleetwood Mac",
        "song": "Never Going Back Again"
    },
    {
        "number": 1916,
        "name": "Niall Horan",
        "song": "Nice To Meet Ya"
    },
    {
        "number": 1917,
        "name": "Drukwerk",
        "song": "Je Loog Tegen Mij"
    },
    {
        "number": 1918,
        "name": "Duncan Browne",
        "song": "Wild Places"
    },
    {
        "number": 1919,
        "name": "John Mayer",
        "song": "Waiting On The World To Change"
    },
    {
        "number": 1920,
        "name": "Blaudzun",
        "song": "Promises Of No Man's Land"
    },
    {
        "number": 1921,
        "name": "Dire Straits",
        "song": "Calling Elvis"
    },
    {
        "number": 1922,
        "name": "Foster The People",
        "song": "Pumped Up Kicks"
    },
    {
        "number": 1923,
        "name": "Grace Jones",
        "song": "La Vie En Rose"
    },
    {
        "number": 1924,
        "name": "Phil Collins",
        "song": "You Can't Hurry Love"
    },
    {
        "number": 1925,
        "name": "Stef Bos",
        "song": "Ik Heb Je Lief"
    },
    {
        "number": 1926,
        "name": "Phil Collins",
        "song": "Something Happened On The Way To Heaven"
    },
    {
        "number": 1927,
        "name": "Babys",
        "song": "Isn't It Time"
    },
    {
        "number": 1928,
        "name": "Boston",
        "song": "Don't Look Back"
    },
    {
        "number": 1929,
        "name": "Pink",
        "song": "Family Portrait"
    },
    {
        "number": 1930,
        "name": "Joe Cocker",
        "song": "You Can Leave Your Hat On"
    },
    {
        "number": 1931,
        "name": "Beach Boys",
        "song": "Sloop John B"
    },
    {
        "number": 1932,
        "name": "James Blunt",
        "song": "You're Beautiful"
    },
    {
        "number": 1933,
        "name": "Bon Jovi",
        "song": "In These Arms"
    },
    {
        "number": 1934,
        "name": "Fats Domino",
        "song": "Blueberry Hill"
    },
    {
        "number": 1935,
        "name": "Michael Jackson",
        "song": "Liberian Girl"
    },
    {
        "number": 1936,
        "name": "Guus Meeuwis & Vagant",
        "song": "Per Spoor (Kedeng Kedeng)"
    },
    {
        "number": 1937,
        "name": "INXS",
        "song": "Need You Tonight"
    },
    {
        "number": 1938,
        "name": "Eagles",
        "song": "Peaceful Easy Feelin'"
    },
    {
        "number": 1939,
        "name": "Gossip",
        "song": "Heavy Cross"
    },
    {
        "number": 1940,
        "name": "Jefferson Airplane",
        "song": "Somebody To Love"
    },
    {
        "number": 1941,
        "name": "Fatboy Slim",
        "song": "Praise You"
    },
    {
        "number": 1942,
        "name": "Johnny Cash",
        "song": "A Thing Called Love"
    },
    {
        "number": 1943,
        "name": "Coldplay",
        "song": "Higher Power"
    },
    {
        "number": 1944,
        "name": "Nick & Simon",
        "song": "De Soldaat"
    },
    {
        "number": 1945,
        "name": "Madonna",
        "song": "Vogue"
    },
    {
        "number": 1946,
        "name": "Anouk & Douwe Bob",
        "song": "Hold Me"
    },
    {
        "number": 1947,
        "name": "Tr\u00f6ckener Kecks",
        "song": "Met Hart en Ziel"
    },
    {
        "number": 1948,
        "name": "Jonathan Jeremiah",
        "song": "Happiness"
    },
    {
        "number": 1949,
        "name": "Pearl Jam",
        "song": "Rearviewmirror"
    },
    {
        "number": 1950,
        "name": "Rainbow",
        "song": "Catch The Rainbow"
    },
    {
        "number": 1951,
        "name": "Keane",
        "song": "This Is The Last Time"
    },
    {
        "number": 1952,
        "name": "Roy Orbison",
        "song": "Oh, Pretty Woman"
    },
    {
        "number": 1953,
        "name": "Shania Twain",
        "song": "You're Still The One"
    },
    {
        "number": 1954,
        "name": "Labi Siffre",
        "song": "(Something Inside) So Strong"
    },
    {
        "number": 1955,
        "name": "Outkast",
        "song": "Ms Jackson"
    },
    {
        "number": 1956,
        "name": "Smashing Pumpkins",
        "song": "Tonight, Tonight"
    },
    {
        "number": 1957,
        "name": "Wolfmother",
        "song": "Woman"
    },
    {
        "number": 1958,
        "name": "ABBA",
        "song": "Don't Shut Me Down"
    },
    {
        "number": 1959,
        "name": "Doors",
        "song": "Touch Me"
    },
    {
        "number": 1960,
        "name": "Rolling Stones",
        "song": "As Tears Go By"
    },
    {
        "number": 1961,
        "name": "John Denver",
        "song": "Thank God I'm A Country Boy"
    },
    {
        "number": 1962,
        "name": "Suzan & Freek",
        "song": "Dromen In Kleur"
    },
    {
        "number": 1963,
        "name": "Doors",
        "song": "Break On Through (To The Other Side)"
    },
    {
        "number": 1964,
        "name": "Carpenters",
        "song": "(They Long To Be) Close To You"
    },
    {
        "number": 1965,
        "name": "Womack & Womack",
        "song": "Teardrops"
    },
    {
        "number": 1966,
        "name": "Paul McCartney & Wings",
        "song": "Live And Let Die"
    },
    {
        "number": 1967,
        "name": "Sade",
        "song": "Your Love Is King"
    },
    {
        "number": 1968,
        "name": "Traveling Wilburys",
        "song": "Handle With Care"
    },
    {
        "number": 1969,
        "name": "Smash Mouth",
        "song": "All Star"
    },
    {
        "number": 1970,
        "name": "Creedence Clearwater Revival",
        "song": "Lookin' Out My Back Door"
    },
    {
        "number": 1971,
        "name": "Roxy Music",
        "song": "More Than This"
    },
    {
        "number": 1972,
        "name": "Blackstreet ft. Dr Dre",
        "song": "No Diggity"
    },
    {
        "number": 1973,
        "name": "Damien Rice",
        "song": "The Blower's Daughter"
    },
    {
        "number": 1974,
        "name": "Henk Wijngaard",
        "song": "Met De Vlam In De Pijp"
    },
    {
        "number": 1975,
        "name": "Lorde",
        "song": "Royals"
    },
    {
        "number": 1976,
        "name": "Birdy",
        "song": "Skinny Love"
    },
    {
        "number": 1977,
        "name": "Rihanna",
        "song": "Love On The Brain"
    },
    {
        "number": 1978,
        "name": "Doe Maar",
        "song": "Nachtzuster"
    },
    {
        "number": 1979,
        "name": "Simply Red",
        "song": "Fairground"
    },
    {
        "number": 1980,
        "name": "KISS",
        "song": "Detroit Rock City"
    },
    {
        "number": 1981,
        "name": "Robbie Williams",
        "song": "The Road To Mandalay"
    },
    {
        "number": 1982,
        "name": "Robin S",
        "song": "Show Me Love"
    },
    {
        "number": 1983,
        "name": "Beatles",
        "song": "For No One"
    },
    {
        "number": 1984,
        "name": "Spinvis",
        "song": "Ik Wil Alleen Maar Zwemmen"
    },
    {
        "number": 1985,
        "name": "Pink Floyd",
        "song": "Run Like Hell"
    },
    {
        "number": 1986,
        "name": "Lenny Kravitz",
        "song": "Always On The Run"
    },
    {
        "number": 1987,
        "name": "Elvis Presley",
        "song": "Blue Suede Shoes"
    },
    {
        "number": 1988,
        "name": "U2",
        "song": "Elevation"
    },
    {
        "number": 1989,
        "name": "Beatles",
        "song": "When I'm Sixty-Four"
    },
    {
        "number": 1990,
        "name": "Acda & De Munnik",
        "song": "Als Je Bij Me Weggaat"
    },
    {
        "number": 1991,
        "name": "George Ezra",
        "song": "Budapest"
    },
    {
        "number": 1992,
        "name": "Prince & The New Power Generation",
        "song": "Diamonds And Pearls"
    },
    {
        "number": 1993,
        "name": "Jeff Buckley",
        "song": "Grace"
    },
    {
        "number": 1994,
        "name": "David Bowie",
        "song": "Fame"
    },
    {
        "number": 1995,
        "name": "Gary Moore & Phil Lynott",
        "song": "Out In The Fields"
    },
    {
        "number": 1996,
        "name": "Dire Straits",
        "song": "Once Upon A Time In The West"
    },
    {
        "number": 1997,
        "name": "Bruce Springsteen",
        "song": "Bobby Jean"
    },
    {
        "number": 1998,
        "name": "Goldband",
        "song": "De Langste Nacht"
    },
    {
        "number": 1999,
        "name": "R.E.M.",
        "song": "It's The End Of The World As We Know It"
    },
    {
        "number": 2000,
        "name": "Queens Of The Stone Age",
        "song": "I Sat By The Ocean"
    }
]

let spinning = false;
let spinInterval = null;

const numberEl = document.getElementById('number');
const artistEl = document.getElementById('artist');
const songEl = document.getElementById('song');
const resultEl = document.getElementById('result');
const attractModeEl = document.getElementById('attractMode');
const resultArtistEl = document.getElementById('resultArtist');
const resultSongEl = document.getElementById('resultSong');
const resultNumberEl = document.getElementById('resultNumber');
const albumCoverEl = document.getElementById('albumCover');
const leverContainer = document.querySelector('.lever-wrapper');

function getRandomItem() {
    return data[Math.floor(Math.random() * data.length)];
}

async function fetchAlbumCover(artist, song) {
    try {
        const response = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(artist + ' ' + song)}&entity=song&limit=1`);
        const data = await response.json();

        if (data.results && data.results.length > 0) {
            albumCoverEl.src = data.results[0].artworkUrl100.replace('100x100', '600x600');
            albumCoverEl.classList.remove('hidden');
        } else {
            albumCoverEl.src = '';
            albumCoverEl.classList.add('hidden');
        }
    } catch (error) {
        console.error('Error fetching album cover:', error);
        albumCoverEl.classList.add('hidden');
    }
}

function handleSpin() {
    if (spinning) return;

    // Trigger Lever Animation
    if (leverContainer) {
        leverContainer.classList.add('pull');
        setTimeout(() => {
            leverContainer.classList.remove('pull');
        }, 500); // 0.5s matches CSS transition
    }

    spinning = true;

    // UI State: Spin Started
    resultEl.classList.add('hidden');
    albumCoverEl.classList.add('hidden');
    if (attractModeEl) attractModeEl.classList.remove('hidden');

    // Add blur effect
    numberEl.classList.add('spinning');
    artistEl.classList.add('spinning');
    songEl.classList.add('spinning');

    let spinCount = 0;
    const maxSpins = 30;

    // Start delay to match lever pull down
    setTimeout(() => {
        spinInterval = setInterval(() => {
            const item1 = getRandomItem();
            const item2 = getRandomItem();
            const item3 = getRandomItem();

            numberEl.textContent = item1.number;
            artistEl.textContent = item2.name;
            songEl.textContent = item3.song;

            spinCount++;

            if (spinCount >= maxSpins) {
                clearInterval(spinInterval);
                const finalResult = getRandomItem();

                numberEl.textContent = finalResult.number;
                artistEl.textContent = finalResult.name;
                songEl.textContent = finalResult.song;

                // Remove blur effect
                numberEl.classList.remove('spinning');
                artistEl.classList.remove('spinning');
                songEl.classList.remove('spinning');

                // Show result
                resultArtistEl.textContent = finalResult.name;
                resultSongEl.textContent = finalResult.song;
                resultNumberEl.textContent = `#${finalResult.number}`;

                if (attractModeEl) attractModeEl.classList.add('hidden');
                fetchAlbumCover(finalResult.name, finalResult.song);
                resultEl.classList.remove('hidden');

                spinning = false;
            }
        }, 100);
    }, 300); // Wait 300ms for lever to be halfway down
}
