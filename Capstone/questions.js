// QUESTIONS FILE
// To change the quiz, edit or replace this file only.
// Each question needs: level ("easy", "normal", "hard", or "superhard"),
// question, answers (a list), correct (position of the right answer,
// starting at 0), and explanation.
const questions = [
  // EASY
  {
    level: "easy",
    question: "Who is Luke Skywalker's twin sister?",
    answers: ["Rey", "Leia Organa", "Padmé Amidala", "Ahsoka Tano"],
    correct: 1,
    explanation: "Luke and Leia are twins, separated shortly after birth."
  },
  {
    level: "easy",
    question: "What is the name of Han Solo's ship?",
    answers: ["X-wing", "Ghost", "Millennium Falcon", "Star Destroyer"],
    correct: 2,
    explanation: "Han and Chewbacca travel aboard the Millennium Falcon."
  },
  {
    level: "easy",
    question: "Who is Luke Skywalker's father?",
    answers: ["Darth Vader", "Obi-Wan Kenobi", "Han Solo", "Yoda"],
    correct: 0,
    explanation: "Darth Vader was once Anakin Skywalker, Luke's father."
  },
  {
    level: "easy",
    question: "What kind of weapon do Jedi usually use?",
    answers: ["Bow", "Lightsaber", "Hammer", "Blaster rifle"],
    correct: 1,
    explanation: "Jedi are known for using lightsabers."
  },
  {
    level: "easy",
    question: "Which character is a Wookiee?",
    answers: ["Yoda", "Jabba", "Chewbacca", "R2-D2"],
    correct: 2,
    explanation: "Chewbacca is a Wookiee and Han Solo's companion."
  },
  {
    level: "easy",
    question: "What is the name of the small blue-and-white astromech droid?",
    answers: ["C-3PO", "R2-D2", "BB-8", "K-2SO"],
    correct: 1,
    explanation: "R2-D2 is an astromech droid who accompanies several heroes."
  },
  {
    level: "easy",
    question: "Who trains Luke on Dagobah?",
    answers: ["Yoda", "Palpatine", "Boba Fett", "Lando Calrissian"],
    correct: 0,
    explanation: "Luke travels to Dagobah to learn from Jedi Master Yoda."
  },
  {
    level: "easy",
    question: "What is the Death Star?",
    answers: ["A desert planet", "A space station with a powerful weapon", "A Jedi temple", "A racing ship"],
    correct: 1,
    explanation: "The Death Star is an Imperial battle station capable of destroying planets."
  },
  {
    level: "easy",
    question: "Which planet is Luke raised on?",
    answers: ["Hoth", "Naboo", "Tatooine", "Coruscant"],
    correct: 2,
    explanation: "Luke grows up on the desert planet Tatooine."
  },
  {
    level: "easy",
    question: "Who is the gold-colored protocol droid?",
    answers: ["BB-8", "C-3PO", "R2-D2", "Chopper"],
    correct: 1,
    explanation: "C-3PO is a protocol droid designed to assist with communication and etiquette."
  },
  {
    level: "easy",
    question: "What energy field do Jedi learn to use?",
    answers: ["The Force", "Hyperspace", "The Matrix", "The Shield"],
    correct: 0,
    explanation: "Jedi study and use the Force."
  },
  {
    level: "easy",
    question: "Who is the main villain in the original Star Wars trilogy?",
    answers: ["Jar Jar Binks", "Darth Vader", "Poe Dameron", "Qui-Gon Jinn"],
    correct: 1,
    explanation: "Darth Vader is a central villain throughout the original trilogy."
  },
  {
    level: "easy",
    question: "What color are most stormtrooper helmets in the original trilogy?",
    answers: ["White", "Green", "Orange", "Purple"],
    correct: 0,
    explanation: "Imperial stormtroopers generally wear white armor."
  },
  {
    level: "easy",
    question: "Which pilot destroys the first Death Star?",
    answers: ["Han Solo", "Luke Skywalker", "Poe Dameron", "Anakin Skywalker"],
    correct: 1,
    explanation: "Luke fires the shot that destroys the first Death Star."
  },
  {
    level: "easy",
    question: "What is the name of the desert scavenger who becomes a Jedi in the sequel trilogy?",
    answers: ["Rey", "Leia", "Padmé", "Rose"],
    correct: 0,
    explanation: "Rey lives as a scavenger on Jakku before becoming involved in the Resistance."
  },
  {
    level: "easy",
    question: "What small, furry creatures help the Rebels on Endor?",
    answers: ["Ewoks", "Wookiees", "Jawas", "Porgs"],
    correct: 0,
    explanation: "The Ewoks help the Rebels fight Imperial forces on Endor."
  },

  // NORMAL
  {
    level: "normal",
    question: "Who trained Anakin Skywalker as a Jedi?",
    answers: ["Obi-Wan Kenobi", "Han Solo", "Count Dooku", "Mace Windu"],
    correct: 0,
    explanation: "Obi-Wan becomes Anakin's Jedi Master after Qui-Gon Jinn's death."
  },
  {
    level: "normal",
    question: "What is the name of Anakin and Obi-Wan's former Jedi ally who becomes a Sith lord?",
    answers: ["Count Dooku", "Rex", "Bail Organa", "Wedge Antilles"],
    correct: 0,
    explanation: "Count Dooku was a Jedi before becoming the Sith Lord Darth Tyranus."
  },
  {
    level: "normal",
    question: "On which planet does the Rebel Alliance have a base at the start of The Empire Strikes Back?",
    answers: ["Mustafar", "Hoth", "Tatooine", "Geonosis"],
    correct: 1,
    explanation: "The Rebels establish Echo Base on the icy planet Hoth."
  },
  {
    level: "normal",
    question: "Who is frozen in carbonite in The Empire Strikes Back?",
    answers: ["Luke", "Chewbacca", "Han Solo", "Lando"],
    correct: 2,
    explanation: "Han is frozen in carbonite and taken away by Boba Fett."
  },
  {
    level: "normal",
    question: "Who is the ruler of the Galactic Empire in the original trilogy?",
    answers: ["Emperor Palpatine", "Jabba the Hutt", "Grand Moff Tarkin", "General Grievous"],
    correct: 0,
    explanation: "Emperor Palpatine rules the Galactic Empire."
  },
  {
    level: "normal",
    question: "What is the name of the city where Lando Calrissian meets Han and Leia?",
    answers: ["Theed", "Cloud City", "Mos Eisley", "Coruscant"],
    correct: 1,
    explanation: "Lando is the administrator of Cloud City on Bespin."
  },
  {
    level: "normal",
    question: "Who is Anakin Skywalker's mother?",
    answers: ["Shmi Skywalker", "Padmé Amidala", "Mon Mothma", "Beru Lars"],
    correct: 0,
    explanation: "Shmi Skywalker is Anakin's mother."
  },
  {
    level: "normal",
    question: "What is the name of the bounty hunter who captures Han Solo?",
    answers: ["Greedo", "Boba Fett", "Cad Bane", "Jango Fett"],
    correct: 1,
    explanation: "Boba Fett takes the carbonite-frozen Han to Jabba the Hutt."
  },
  {
    level: "normal",
    question: "Which planet is destroyed by the first Death Star?",
    answers: ["Naboo", "Alderaan", "Hoth", "Dagobah"],
    correct: 1,
    explanation: "The Death Star destroys Alderaan, Leia's adopted home planet."
  },
  {
    level: "normal",
    question: "What is the name of the battle droid army's four-armed general?",
    answers: ["Admiral Ackbar", "General Grievous", "Captain Rex", "Grand Moff Tarkin"],
    correct: 1,
    explanation: "General Grievous leads Separatist forces during the Clone Wars."
  },
  {
    level: "normal",
    question: "Who discovers Anakin Skywalker on Tatooine?",
    answers: ["Qui-Gon Jinn", "Mace Windu", "Han Solo", "Yoda"],
    correct: 0,
    explanation: "Jedi Master Qui-Gon Jinn meets Anakin on Tatooine."
  },
  {
    level: "normal",
    question: "What type of fighter does Luke fly during the attack on the first Death Star?",
    answers: ["TIE fighter", "X-wing", "Naboo starfighter", "A-wing"],
    correct: 1,
    explanation: "Luke flies an X-wing during the Battle of Yavin."
  },
  {
    level: "normal",
    question: "Who is Kylo Ren's mother?",
    answers: ["Rey", "Leia Organa", "Padmé Amidala", "Jyn Erso"],
    correct: 1,
    explanation: "Kylo Ren, originally named Ben Solo, is the son of Leia and Han."
  },
  {
    level: "normal",
    question: "What is the name of the droid that accompanies Rey on Jakku?",
    answers: ["BB-8", "C-3PO", "K-2SO", "R5-D4"],
    correct: 0,
    explanation: "Rey meets the astromech droid BB-8 on Jakku."
  },
  {
    level: "normal",
    question: "Who defeats Darth Maul on Naboo in The Phantom Menace?",
    answers: ["Obi-Wan Kenobi", "Anakin Skywalker", "Han Solo", "Lando Calrissian"],
    correct: 0,
    explanation: "Obi-Wan defeats Maul after Maul mortally wounds Qui-Gon."
  },
  {
    level: "normal",
    question: "What is the homeworld of the Wookiees?",
    answers: ["Kashyyyk", "Coruscant", "Bespin", "Kamino"],
    correct: 0,
    explanation: "Kashyyyk is the forested homeworld of the Wookiees."
  },

  // HARD
  {
    level: "hard",
    question: "What Sith name does Palpatine use?",
    answers: ["Darth Maul", "Darth Sidious", "Darth Tyranus", "Darth Vader"],
    correct: 1,
    explanation: "Palpatine's Sith identity is Darth Sidious."
  },
  {
    level: "hard",
    question: "On which planet is the Republic's clone army created?",
    answers: ["Kamino", "Kashyyyk", "Jakku", "Endor"],
    correct: 0,
    explanation: "The Kaminoans create and train the clone army on Kamino."
  },
  {
    level: "hard",
    question: "Who serves as the genetic template for the Republic's clone troopers?",
    answers: ["Boba Fett", "Jango Fett", "Captain Rex", "Han Solo"],
    correct: 1,
    explanation: "The clone army is created using Jango Fett's genetic material."
  },
  {
    level: "hard",
    question: "What order tells the clone troopers to turn against the Jedi?",
    answers: ["Order 66", "Order 51", "Order 12", "Order 99"],
    correct: 0,
    explanation: "Palpatine issues Order 66, leading clone troopers to attack the Jedi."
  },
  {
    level: "hard",
    question: "Which Jedi Master uses a purple lightsaber in the prequel films?",
    answers: ["Mace Windu", "Plo Koon", "Ki-Adi-Mundi", "Kit Fisto"],
    correct: 0,
    explanation: "Mace Windu is known for his purple lightsaber."
  },
  {
    level: "hard",
    question: "What is the name of the Separatist leader who was once Yoda's apprentice?",
    answers: ["Count Dooku", "General Grievous", "Nute Gunray", "Darth Maul"],
    correct: 0,
    explanation: "Count Dooku trained under Yoda before leaving the Jedi Order."
  },
  {
    level: "hard",
    question: "Where do Obi-Wan and Anakin duel at the end of Revenge of the Sith?",
    answers: ["Mustafar", "Hoth", "Naboo", "Alderaan"],
    correct: 0,
    explanation: "Their duel takes place on the volcanic planet Mustafar."
  },
  {
    level: "hard",
    question: "What is the name of the admiral who commands the Rebel fleet at the Battle of Endor?",
    answers: ["Admiral Ackbar", "Admiral Piett", "Grand Admiral Thrawn", "Admiral Holdo"],
    correct: 0,
    explanation: "Admiral Ackbar commands the Rebel fleet during the battle."
  },
  {
    level: "hard",
    question: "Who kills Jabba the Hutt in Return of the Jedi?",
    answers: ["Leia Organa", "Luke Skywalker", "Boba Fett", "Lando Calrissian"],
    correct: 0,
    explanation: "Leia uses the chain holding her captive to kill Jabba."
  },
  {
    level: "hard",
    question: "Which Rebel pilot is Luke's friend from Tatooine in A New Hope?",
    answers: ["Biggs Darklighter", "Poe Dameron", "Hera Syndulla", "Cassian Andor"],
    correct: 0,
    explanation: "Biggs Darklighter and Luke are friends from Tatooine."
  },
  {
    level: "hard",
    question: "What is the name of the forest moon where the second Death Star is being constructed?",
    answers: ["Endor", "Yavin 4", "Jedha", "Scarif"],
    correct: 0,
    explanation: "The second Death Star orbits the forest moon of Endor."
  },
  {
    level: "hard",
    question: "Who is Anakin Skywalker's Padawan in The Clone Wars?",
    answers: ["Ahsoka Tano", "Barriss Offee", "Rey", "Bo-Katan Kryze"],
    correct: 0,
    explanation: "Ahsoka Tano trains as Anakin's Padawan during the Clone Wars."
  },
  {
    level: "hard",
    question: "What planet houses the Jedi Temple in the prequel films?",
    answers: ["Coruscant", "Bespin", "Tatooine", "Hoth"],
    correct: 0,
    explanation: "The Jedi Temple is located on Coruscant."
  },
  {
    level: "hard",
    question: "What is the name of the Imperial officer who commands the first Death Star?",
    answers: ["Grand Moff Tarkin", "Admiral Ackbar", "General Hux", "Poe Dameron"],
    correct: 0,
    explanation: "Grand Moff Tarkin commands the first Death Star."
  },
  {
    level: "hard",
    question: "Who is the father of Boba Fett?",
    answers: ["Jango Fett", "Darth Vader", "Count Dooku", "Captain Rex"],
    correct: 0,
    explanation: "Boba is an unaltered clone of Jango Fett, who raises him as his son."
  },
  {
    level: "hard",
    question: "Which character leads the mission to steal the Death Star plans in Rogue One?",
    answers: ["Jyn Erso", "Rey", "Leia Organa", "Ahsoka Tano"],
    correct: 0,
    explanation: "Jyn Erso helps lead the Rogue One mission to Scarif."
  },

  // SUPER HARD
  {
    level: "superhard",
    question: "What is Count Dooku's Sith name?",
    answers: ["Darth Tyranus", "Darth Sidious", "Darth Maul", "Darth Vader"],
    correct: 0,
    explanation: "Count Dooku becomes the Sith Lord Darth Tyranus."
  },
  {
    level: "superhard",
    question: "What is the designation of the stormtrooper who becomes Finn?",
    answers: ["FN-2187", "TK-421", "CT-7567", "CC-2224"],
    correct: 0,
    explanation: "Finn's First Order designation is FN-2187."
  },
  {
    level: "superhard",
    question: "What is Captain Rex's clone trooper designation?",
    answers: ["CT-7567", "FN-2187", "TK-421", "CC-2224"],
    correct: 0,
    explanation: "Captain Rex is clone trooper CT-7567."
  },
  {
    level: "superhard",
    question: "Which clone commander accompanies Obi-Wan on Utapau in Revenge of the Sith?",
    answers: ["Commander Cody", "Captain Phasma", "Commander Wolffe", "Admiral Ackbar"],
    correct: 0,
    explanation: "Commander Cody serves alongside Obi-Wan on Utapau."
  },
  {
    level: "superhard",
    question: "What is the name of the creature Luke encounters in the Hoth cave?",
    answers: ["Wampa", "Rancor", "Sarlacc", "Tauntaun"],
    correct: 0,
    explanation: "A wampa captures Luke and hangs him in its ice cave."
  },
  {
    level: "superhard",
    question: "What type of creature does Luke ride on Hoth?",
    answers: ["Tauntaun", "Bantha", "Dewback", "Nexu"],
    correct: 0,
    explanation: "The Rebels use tauntauns as mounts on Hoth."
  },
  {
    level: "superhard",
    question: "What is the name of the creature Luke fights beneath Jabba's palace?",
    answers: ["Rancor", "Wampa", "Sarlacc", "Bantha"],
    correct: 0,
    explanation: "Jabba drops Luke into a pit containing a rancor."
  },
  {
    level: "superhard",
    question: "What is the name of the desert creature in the Great Pit of Carkoon?",
    answers: ["Sarlacc", "Rancor", "Wampa", "Tauntaun"],
    correct: 0,
    explanation: "Jabba plans to feed his prisoners to the sarlacc."
  },
  {
    level: "superhard",
    question: "Who is the commander of Rogue One's reprogrammed Imperial security droid?",
    answers: ["Cassian Andor", "Luke Skywalker", "Anakin Skywalker", "Poe Dameron"],
    correct: 0,
    explanation: "K-2SO works alongside Cassian Andor in Rogue One."
  },
  {
    level: "superhard",
    question: "What is the name of the reprogrammed droid in Rogue One?",
    answers: ["K-2SO", "BB-8", "C-3PO", "R2-D2"],
    correct: 0,
    explanation: "K-2SO is a former Imperial security droid working with the Rebels."
  },
  {
    level: "superhard",
    question: "Which planet contains the Imperial archive targeted in Rogue One?",
    answers: ["Scarif", "Dagobah", "Bespin", "Kamino"],
    correct: 0,
    explanation: "The Death Star plans are stored in an Imperial archive on Scarif."
  },
  {
    level: "superhard",
    question: "Which pilot gives Finn his name?",
    answers: ["Poe Dameron", "Wedge Antilles", "Luke Skywalker", "Biggs Darklighter"],
    correct: 0,
    explanation: "Poe calls FN-2187 'Finn' after they escape the First Order."
  },
  {
    level: "superhard",
    question: "What is the name of Padmé Amidala's home planet?",
    answers: ["Naboo", "Alderaan", "Coruscant", "Geonosis"],
    correct: 0,
    explanation: "Padmé serves as queen and later senator of Naboo."
  },
  {
    level: "superhard",
    question: "What planet hosts the arena battle near the end of Attack of the Clones?",
    answers: ["Geonosis", "Kamino", "Mustafar", "Kashyyyk"],
    correct: 0,
    explanation: "The arena battle on Geonosis marks the beginning of the Clone Wars."
  },
  {
    level: "superhard",
    question: "What is the name of the Rebel base on Hoth?",
    answers: ["Echo Base", "Starkiller Base", "Chopper Base", "Yavin Base"],
    correct: 0,
    explanation: "The Rebel Alliance uses Echo Base on the icy planet Hoth."
  },
  {
    level: "superhard",
    question: "What is the name of Han Solo's ship before it belonged to him?",
    answers: ["Millennium Falcon", "Ghost", "Tantive IV", "Home One"],
    correct: 0,
    explanation: "The Millennium Falcon was known by that name while Lando owned it."
  }
];