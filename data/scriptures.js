// Curated Scripture Golf clue set - well-known verses and chapter headings
// from across the LDS Standard Works.
//
// Each entry:
//   text:    the verse or chapter heading text shown to players
//   book:    one of the books listed in books.js
//   chapter: chapter (or D&C section) number
//   verse:   verse number (omit for chapter headings)
//   type:    "verse" | "heading"
//
// This list intentionally favors recognizable scripture-mastery passages
// and famous narratives so the game is fun for kids.

const SCRIPTURES = [
  // ---------- Book of Mormon ----------
  {
    text: "And it came to pass that I, Nephi, said unto my father: I will go and do the things which the Lord hath commanded, for I know that the Lord giveth no commandments unto the children of men, save he shall prepare a way for them that they may accomplish the thing which he commandeth them.",
    book: "1 Nephi", chapter: 3, verse: 7, type: "verse"
  },
  {
    text: "Wherefore, I, Nephi, did exhort them to give heed unto the word of the Lord; yea, I did exhort them with all the energies of my soul, and with all the faculty which I possessed, that they would give heed to the word of God and remember to keep his commandments always in all things.",
    book: "1 Nephi", chapter: 15, verse: 25, type: "verse"
  },
  {
    text: "For behold, thus saith the Lord God: I will give unto the children of men line upon line, precept upon precept, here a little and there a little; and blessed are those who hearken unto my precepts, and lend an ear unto my counsel, for they shall learn wisdom.",
    book: "2 Nephi", chapter: 28, verse: 30, type: "verse"
  },
  {
    text: "Adam fell that men might be; and men are, that they might have joy.",
    book: "2 Nephi", chapter: 2, verse: 25, type: "verse"
  },
  {
    text: "For we labor diligently to write, to persuade our children, and also our brethren, to believe in Christ, and to be reconciled to God; for we know that it is by grace that we are saved, after all we can do.",
    book: "2 Nephi", chapter: 25, verse: 23, type: "verse"
  },
  {
    text: "O the wisdom of God, his mercy and grace! For behold, if the flesh should rise no more our spirits must become subject to that angel who fell from before the presence of the Eternal God, and became the devil, to rise no more.",
    book: "2 Nephi", chapter: 9, verse: 8, type: "verse"
  },
  {
    text: "And now, my sons, remember, remember that it is upon the rock of our Redeemer, who is Christ, the Son of God, that ye must build your foundation.",
    book: "Helaman", chapter: 5, verse: 12, type: "verse"
  },
  {
    text: "And now, as I said concerning faith—faith is not to have a perfect knowledge of things; therefore if ye have faith ye hope for things which are not seen, which are true.",
    book: "Alma", chapter: 32, verse: 21, type: "verse"
  },
  {
    text: "But behold, if ye will awake and arouse your faculties, even to an experiment upon my words, and exercise a particle of faith, yea, even if ye can no more than desire to believe, let this desire work in you, even until ye believe in a manner that ye can give place for a portion of my words.",
    book: "Alma", chapter: 32, verse: 27, type: "verse"
  },
  {
    text: "Yea, come unto Christ, and be perfected in him, and deny yourselves of all ungodliness; and if ye shall deny yourselves of all ungodliness, and love God with all your might, mind and strength, then is his grace sufficient for you.",
    book: "Moroni", chapter: 10, verse: 32, type: "verse"
  },
  {
    text: "And when ye shall receive these things, I would exhort you that ye would ask God, the Eternal Father, in the name of Christ, if these things are not true; and if ye shall ask with a sincere heart, with real intent, having faith in Christ, he will manifest the truth of it unto you, by the power of the Holy Ghost.",
    book: "Moroni", chapter: 10, verse: 4, type: "verse"
  },
  {
    text: "Behold, I would exhort you that when ye shall read these things, if it be wisdom in God that ye should read them, that ye would remember how merciful the Lord hath been unto the children of men, from the creation of Adam even down until the time that ye shall receive these things, and ponder it in your hearts.",
    book: "Moroni", chapter: 10, verse: 3, type: "verse"
  },
  {
    text: "And now I would that ye should be humble, and be submissive and gentle; easy to be entreated; full of patience and long-suffering; being temperate in all things; being diligent in keeping the commandments of God at all times; asking for whatsoever things ye stand in need, both spiritual and temporal; always returning thanks unto God for whatsoever things ye do receive.",
    book: "Alma", chapter: 7, verse: 23, type: "verse"
  },
  {
    text: "Now I, Nephi, was exceedingly young, nevertheless being large in stature, and also having great desires to know of the mysteries of God, wherefore, I did cry unto the Lord; and behold he did visit me, and did soften my heart that I did believe all the words which had been spoken by my father; wherefore, I did not rebel against him like unto my brothers.",
    book: "1 Nephi", chapter: 2, verse: 16, type: "verse"
  },
  {
    text: "Therefore, what manner of men ought ye to be? Verily I say unto you, even as I am.",
    book: "3 Nephi", chapter: 27, verse: 27, type: "verse"
  },
  {
    text: "Behold, I am Jesus Christ, whom the prophets testified shall come into the world.",
    book: "3 Nephi", chapter: 11, verse: 10, type: "verse"
  },
  {
    text: "Behold, my joy is full.",
    book: "3 Nephi", chapter: 17, verse: 20, type: "verse"
  },
  {
    text: "And it came to pass that he did teach and minister unto the children of the multitude of whom hath been spoken, and he did loose their tongues, and they did speak unto their fathers great and marvelous things, even greater than he had revealed unto the people; and he loosed their tongues that they could utter.",
    book: "3 Nephi", chapter: 26, verse: 14, type: "verse"
  },
  {
    text: "And it came to pass that I did make plates of ore that I might engraven upon them the record of my people. And upon the plates which I made I did engraven the record of my father, and also our journeyings in the wilderness, and the prophecies of my father; and also many of mine own prophecies have I engraven upon them.",
    book: "1 Nephi", chapter: 19, verse: 1, type: "verse"
  },
  {
    text: "King Benjamin's address. He invites his people to take upon themselves the name of Christ.",
    book: "Mosiah", chapter: 5, type: "heading"
  },
  {
    text: "An account of Alma and the people of the Lord, who were driven into the wilderness by the people of King Noah.",
    book: "Mosiah", chapter: 23, type: "heading"
  },
  {
    text: "Alma and Amulek are delivered by the power of God—Alma and Amulek depart from Ammonihah—The Holy Ghost dwells not in unholy temples—Many are baptized in the church.",
    book: "Alma", chapter: 14, type: "heading"
  },
  {
    text: "The sons of Mosiah desire to preach to the Lamanites—Their mission to the Lamanites—They prepare themselves spiritually.",
    book: "Alma", chapter: 17, type: "heading"
  },
  {
    text: "Ammon saves the flocks of King Lamoni and slays his enemies at the waters of Sebus.",
    book: "Alma", chapter: 17, verse: 26, type: "heading"
  },
  {
    text: "And it came to pass that there was a man among them whose name was Mormon, he being a pure descendant of Lehi.",
    book: "3 Nephi", chapter: 5, verse: 20, type: "verse"
  },
  {
    text: "And now, my beloved brethren, all those who are of the house of Israel, and all ye ends of the earth, I speak unto you as the voice of one crying from the dust: Farewell until that great day shall come.",
    book: "Moroni", chapter: 10, verse: 27, type: "verse"
  },
  {
    text: "And now I, Moroni, bid farewell unto the Gentiles, yea, and also unto my brethren whom I love, until we shall meet before the judgment-seat of Christ, where all men shall know that my garments are not spotted with your blood.",
    book: "Ether", chapter: 12, verse: 38, type: "verse"
  },
  {
    text: "And if men come unto me I will show unto them their weakness. I give unto men weakness that they may be humble; and my grace is sufficient for all men that humble themselves before me; for if they humble themselves before me, and have faith in me, then will I make weak things become strong unto them.",
    book: "Ether", chapter: 12, verse: 27, type: "verse"
  },
  {
    text: "And it came to pass that the Lord did visit the brother of Jared, and said unto him: Go to work and build, after the manner of barges which ye have hitherto built. And it came to pass that the brother of Jared did go to work, and also his brethren, and built barges after the manner which they had built, according to the instructions of the Lord. And they were small, and they were light upon the water, even like unto the lightness of a fowl upon the water.",
    book: "Ether", chapter: 2, verse: 16, type: "verse"
  },

  // ---------- Doctrine & Covenants ----------
  {
    text: "Search these commandments, for they are true and faithful, and the prophecies and promises which are in them shall all be fulfilled.",
    book: "Doctrine and Covenants", chapter: 1, verse: 37, type: "verse"
  },
  {
    text: "What I the Lord have spoken, I have spoken, and I excuse not myself; and though the heavens and the earth pass away, my word shall not pass away, but shall all be fulfilled, whether by mine own voice or by the voice of my servants, it is the same.",
    book: "Doctrine and Covenants", chapter: 1, verse: 38, type: "verse"
  },
  {
    text: "Behold, I, the Lord, am God, and have given these things unto you, my servant Joseph Smith, Jun., and have commanded you that you should stand as a witness of these things.",
    book: "Doctrine and Covenants", chapter: 17, verse: 4, type: "verse"
  },
  {
    text: "And whoso receiveth you, there I will be also, for I will go before your face. I will be on your right hand and on your left, and my Spirit shall be in your hearts, and mine angels round about you, to bear you up.",
    book: "Doctrine and Covenants", chapter: 84, verse: 88, type: "verse"
  },
  {
    text: "But verily I say unto you, that in time ye shall have no king nor ruler, for I will be your king and watch over you. Wherefore, hear my voice and follow me, and you shall be a free people, and ye shall have no laws but my laws when I come, for I am your lawgiver, and what can stay my hand?",
    book: "Doctrine and Covenants", chapter: 38, verse: 21, type: "verse"
  },
  {
    text: "Behold, I am Jesus Christ, the Son of God. I created the heavens and the earth, and all things that in them are.",
    book: "Doctrine and Covenants", chapter: 14, verse: 9, type: "verse"
  },
  {
    text: "Wherefore, be not weary in well-doing, for ye are laying the foundation of a great work. And out of small things proceedeth that which is great.",
    book: "Doctrine and Covenants", chapter: 64, verse: 33, type: "verse"
  },
  {
    text: "And no one can assist in this work except he shall be humble and full of love, having faith, hope, and charity, being temperate in all things, whatsoever shall be entrusted to his care.",
    book: "Doctrine and Covenants", chapter: 12, verse: 8, type: "verse"
  },
  {
    text: "Verily, verily, I say unto you, blessed are you for receiving mine everlasting covenant, even the fulness of my gospel, sent forth unto the children of men, that they might have life and be made partakers of the glories which are to be revealed in the last days, as it was written by the prophets and apostles in days of old.",
    book: "Doctrine and Covenants", chapter: 66, verse: 2, type: "verse"
  },
  {
    text: "And if you keep my commandments and endure to the end you shall have eternal life, which gift is the greatest of all the gifts of God.",
    book: "Doctrine and Covenants", chapter: 14, verse: 7, type: "verse"
  },
  {
    text: "If thou art called to pass through tribulation; if thou art in perils among false brethren; if thou art in perils among robbers; if thou art in perils by land or by sea; … know thou, my son, that all these things shall give thee experience, and shall be for thy good.",
    book: "Doctrine and Covenants", chapter: 122, verse: 5, type: "verse"
  },
  {
    text: "Therefore, dearly beloved brethren, let us cheerfully do all things that lie in our power; and then may we stand still, with the utmost assurance, to see the salvation of God, and for his arm to be revealed.",
    book: "Doctrine and Covenants", chapter: 123, verse: 17, type: "verse"
  },
  {
    text: "The Word of Wisdom—a principle with promise.",
    book: "Doctrine and Covenants", chapter: 89, type: "heading"
  },
  {
    text: "Revelation given through Joseph Smith the Prophet on the priesthood, given March 28, 1835. Includes the oath and covenant of the priesthood.",
    book: "Doctrine and Covenants", chapter: 84, type: "heading"
  },
  {
    text: "The vision of the three degrees of glory.",
    book: "Doctrine and Covenants", chapter: 76, type: "heading"
  },
  {
    text: "Revelation on the three glories of heaven; the celestial, the terrestrial, and the telestial.",
    book: "Doctrine and Covenants", chapter: 76, type: "heading"
  },
  {
    text: "And again, more blessed are they who shall believe in your words because that ye shall testify that ye have seen me, and that ye know that I am.",
    book: "Doctrine and Covenants", chapter: 46, verse: 14, type: "verse"
  },

  // ---------- Old Testament ----------
  {
    text: "In the beginning God created the heaven and the earth.",
    book: "Genesis", chapter: 1, verse: 1, type: "verse"
  },
  {
    text: "And God said, Let there be light: and there was light.",
    book: "Genesis", chapter: 1, verse: 3, type: "verse"
  },
  {
    text: "And the LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul.",
    book: "Genesis", chapter: 2, verse: 7, type: "verse"
  },
  {
    text: "Therefore shall a man leave his father and his mother, and shall cleave unto his wife: and they shall be one flesh.",
    book: "Genesis", chapter: 2, verse: 24, type: "verse"
  },
  {
    text: "And Noah did according unto all that the LORD commanded him.",
    book: "Genesis", chapter: 7, verse: 5, type: "verse"
  },
  {
    text: "And it came to pass after these things, that God did tempt Abraham, and said unto him, Abraham: and he said, Behold, here I am.",
    book: "Genesis", chapter: 22, verse: 1, type: "verse"
  },
  {
    text: "Thou shalt have no other gods before me.",
    book: "Exodus", chapter: 20, verse: 3, type: "verse"
  },
  {
    text: "Honour thy father and thy mother: that thy days may be long upon the land which the LORD thy God giveth thee.",
    book: "Exodus", chapter: 20, verse: 12, type: "verse"
  },
  {
    text: "Remember the sabbath day, to keep it holy.",
    book: "Exodus", chapter: 20, verse: 8, type: "verse"
  },
  {
    text: "The Ten Commandments are given to Moses on Mount Sinai.",
    book: "Exodus", chapter: 20, type: "heading"
  },
  {
    text: "Choose you this day whom ye will serve … but as for me and my house, we will serve the LORD.",
    book: "Joshua", chapter: 24, verse: 15, type: "verse"
  },
  {
    text: "Whither thou goest, I will go; and where thou lodgest, I will lodge: thy people shall be my people, and thy God my God.",
    book: "Ruth", chapter: 1, verse: 16, type: "verse"
  },
  {
    text: "Speak; for thy servant heareth.",
    book: "1 Samuel", chapter: 3, verse: 10, type: "verse"
  },
  {
    text: "But the LORD said unto Samuel, Look not on his countenance, or on the height of his stature; because I have refused him: for the LORD seeth not as man seeth; for man looketh on the outward appearance, but the LORD looketh on the heart.",
    book: "1 Samuel", chapter: 16, verse: 7, type: "verse"
  },
  {
    text: "David and Goliath.",
    book: "1 Samuel", chapter: 17, type: "heading"
  },
  {
    text: "The LORD is my shepherd; I shall not want.",
    book: "Psalms", chapter: 23, verse: 1, type: "verse"
  },
  {
    text: "Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth.",
    book: "Psalms", chapter: 46, verse: 10, type: "verse"
  },
  {
    text: "Trust in the LORD with all thine heart; and lean not unto thine own understanding.",
    book: "Proverbs", chapter: 3, verse: 5, type: "verse"
  },
  {
    text: "Train up a child in the way he should go: and when he is old, he will not depart from it.",
    book: "Proverbs", chapter: 22, verse: 6, type: "verse"
  },
  {
    text: "For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace.",
    book: "Isaiah", chapter: 9, verse: 6, type: "verse"
  },
  {
    text: "Come now, and let us reason together, saith the LORD: though your sins be as scarlet, they shall be as white as snow; though they be red like crimson, they shall be as wool.",
    book: "Isaiah", chapter: 1, verse: 18, type: "verse"
  },
  {
    text: "Daniel in the lions' den.",
    book: "Daniel", chapter: 6, type: "heading"
  },
  {
    text: "Jonah is swallowed by a great fish.",
    book: "Jonah", chapter: 1, type: "heading"
  },
  {
    text: "Bring ye all the tithes into the storehouse, that there may be meat in mine house, and prove me now herewith, saith the LORD of hosts, if I will not open you the windows of heaven, and pour you out a blessing, that there shall not be room enough to receive it.",
    book: "Malachi", chapter: 3, verse: 10, type: "verse"
  },

  // ---------- New Testament ----------
  {
    text: "Now the birth of Jesus Christ was on this wise: When as his mother Mary was espoused to Joseph, before they came together, she was found with child of the Holy Ghost.",
    book: "Matthew", chapter: 1, verse: 18, type: "verse"
  },
  {
    text: "Blessed are the poor in spirit: for theirs is the kingdom of heaven.",
    book: "Matthew", chapter: 5, verse: 3, type: "verse"
  },
  {
    text: "Ye are the light of the world. A city that is set on an hill cannot be hid.",
    book: "Matthew", chapter: 5, verse: 14, type: "verse"
  },
  {
    text: "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.",
    book: "Matthew", chapter: 5, verse: 16, type: "verse"
  },
  {
    text: "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.",
    book: "Matthew", chapter: 6, verse: 33, type: "verse"
  },
  {
    text: "Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you.",
    book: "Matthew", chapter: 7, verse: 7, type: "verse"
  },
  {
    text: "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
    book: "Matthew", chapter: 11, verse: 28, type: "verse"
  },
  {
    text: "And he saith unto them, Why are ye fearful, O ye of little faith? Then he arose, and rebuked the winds and the sea; and there was a great calm.",
    book: "Matthew", chapter: 8, verse: 26, type: "verse"
  },
  {
    text: "The Sermon on the Mount.",
    book: "Matthew", chapter: 5, type: "heading"
  },
  {
    text: "Jesus walks on the sea.",
    book: "Matthew", chapter: 14, type: "heading"
  },
  {
    text: "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost.",
    book: "Matthew", chapter: 28, verse: 19, type: "verse"
  },
  {
    text: "And there were in the same country shepherds abiding in the field, keeping watch over their flock by night.",
    book: "Luke", chapter: 2, verse: 8, type: "verse"
  },
  {
    text: "For unto you is born this day in the city of David a Saviour, which is Christ the Lord.",
    book: "Luke", chapter: 2, verse: 11, type: "verse"
  },
  {
    text: "And Jesus increased in wisdom and stature, and in favour with God and man.",
    book: "Luke", chapter: 2, verse: 52, type: "verse"
  },
  {
    text: "The good Samaritan.",
    book: "Luke", chapter: 10, type: "heading"
  },
  {
    text: "The prodigal son.",
    book: "Luke", chapter: 15, type: "heading"
  },
  {
    text: "In the beginning was the Word, and the Word was with God, and the Word was God.",
    book: "John", chapter: 1, verse: 1, type: "verse"
  },
  {
    text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
    book: "John", chapter: 3, verse: 16, type: "verse"
  },
  {
    text: "Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.",
    book: "John", chapter: 14, verse: 6, type: "verse"
  },
  {
    text: "If ye love me, keep my commandments.",
    book: "John", chapter: 14, verse: 15, type: "verse"
  },
  {
    text: "Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.",
    book: "John", chapter: 14, verse: 27, type: "verse"
  },
  {
    text: "Jesus wept.",
    book: "John", chapter: 11, verse: 35, type: "verse"
  },
  {
    text: "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.",
    book: "James", chapter: 1, verse: 5, type: "verse"
  },
  {
    text: "Pure religion and undefiled before God and the Father is this, To visit the fatherless and widows in their affliction, and to keep himself unspotted from the world.",
    book: "James", chapter: 1, verse: 27, type: "verse"
  },
  {
    text: "Faith without works is dead.",
    book: "James", chapter: 2, verse: 26, type: "verse"
  },
  {
    text: "Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up.",
    book: "1 Corinthians", chapter: 13, verse: 4, type: "verse"
  },
  {
    text: "And now abideth faith, hope, charity, these three; but the greatest of these is charity.",
    book: "1 Corinthians", chapter: 13, verse: 13, type: "verse"
  },
  {
    text: "I can do all things through Christ which strengtheneth me.",
    book: "Philippians", chapter: 4, verse: 13, type: "verse"
  },
  {
    text: "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.",
    book: "2 Timothy", chapter: 1, verse: 7, type: "verse"
  },
  {
    text: "Now faith is the substance of things hoped for, the evidence of things not seen.",
    book: "Hebrews", chapter: 11, verse: 1, type: "verse"
  },

  // ---------- Pearl of Great Price ----------
  {
    text: "For behold, this is my work and my glory—to bring to pass the immortality and eternal life of man.",
    book: "Moses", chapter: 1, verse: 39, type: "verse"
  },
  {
    text: "And worlds without number have I created; and I also created them for mine own purpose; and by the Son I created them, which is mine Only Begotten.",
    book: "Moses", chapter: 1, verse: 33, type: "verse"
  },
  {
    text: "And the Lord called his people Zion, because they were of one heart and one mind, and dwelt in righteousness; and there was no poor among them.",
    book: "Moses", chapter: 7, verse: 18, type: "verse"
  },
  {
    text: "And they were set to be a light upon the earth, and to be saviors of men.",
    book: "Abraham", chapter: 3, verse: 23, type: "verse"
  },
  {
    text: "And we will prove them herewith, to see if they will do all things whatsoever the Lord their God shall command them.",
    book: "Abraham", chapter: 3, verse: 25, type: "verse"
  },
  {
    text: "I saw two Personages, whose brightness and glory defy all description, standing above me in the air. One of them spake unto me, calling me by name and said, pointing to the other—This is My Beloved Son. Hear Him!",
    book: "Joseph Smith—History", chapter: 1, verse: 17, type: "verse"
  },
  {
    text: "We believe in God, the Eternal Father, and in His Son, Jesus Christ, and in the Holy Ghost.",
    book: "Articles of Faith", chapter: 1, verse: 1, type: "verse"
  },
  {
    text: "We believe that men will be punished for their own sins, and not for Adam's transgression.",
    book: "Articles of Faith", chapter: 1, verse: 2, type: "verse"
  },
  {
    text: "We believe that the first principles and ordinances of the Gospel are: first, Faith in the Lord Jesus Christ; second, Repentance; third, Baptism by immersion for the remission of sins; fourth, Laying on of hands for the gift of the Holy Ghost.",
    book: "Articles of Faith", chapter: 1, verse: 4, type: "verse"
  },
  {
    text: "We believe in being honest, true, chaste, benevolent, virtuous, and in doing good to all men; indeed, we may say that we follow the admonition of Paul—We believe all things, we hope all things, we have endured many things, and hope to be able to endure all things. If there is anything virtuous, lovely, or of good report or praiseworthy, we seek after these things.",
    book: "Articles of Faith", chapter: 1, verse: 13, type: "verse"
  }
];

module.exports = { SCRIPTURES };
