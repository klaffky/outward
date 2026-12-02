/* Gegner. Quelle: outward.wiki.gg (Enemies/Standard, /Unique, /Bosses; Stand 02.12.2026).
   Zeile: Name|Klasse|HP|Regen/s|Physisch|Äther|Verfall|Blitz|Frost|Feuer|Impact|Schutz|Status-Immunität|Schaden|Löst aus  ("-" = leer / nichts bekannt).
   Negative Resistenz = Schwäche. Bosse: Regen im Wiki nicht angegeben. Forge Master: Impact-Wert im Wiki unplausibel (7000%), hier weggelassen. */
window.ENEMY = `#Standard
Alpha Coralhorn|Wildlife|370|0|15%|0%|0%|0%|40%|-40%|30%|-|-|34 Physical|-
Alpha Tuanosaur|Wildlife|725|1.5|15%|0%|40%|0%|-40%|0%|55%|-|Poison|60 Physical|Bleeding
Ancient Dweller (The Three Brothers)|Dweller|1200|0|35%|70%|20%|-50%|0%|0%|70%|-|Bleeding, Poison|40 Physical|Mild Petrification, Despirited, Haunted
Animated Skeleton|Undead (Skeleton)|150|0|10%|20%|20%|20%|20%|20%|15%|3|Bleeding, Poison|26.2 Physical / 33.6 Physical|-
Animated Skeleton (Miner)|Undead (Skeleton)|90|0|2%|0%|0%|0%|0%|0%|2%|-|Bleeding, Poison|17 Physical|-
Arcane Elemental (Decay) (The Soroboreans)|Elemental|325 oder 425|0|10%|0%|0%|40%|0%|0%|30%|-|-|-|-
Arcane Elemental (Ethereal) (The Soroboreans)|Elemental|325 oder 425|0|10%|0%|0%|40%|0%|0%|30%|-|-|-|-
Arcane Elemental (Fire) (The Soroboreans)|Elemental|325 oder 425|0|10%|0%|0%|40%|0%|0%|30%|-|-|-|-
Arcane Elemental (Frost) (The Soroboreans)|Elemental|325 oder 425|0|10%|0%|0%|40%|0%|0%|30%|-|-|-|-
Arcane Elemental (Lightning) (The Soroboreans)|Elemental|325 oder 425|0|10%|0%|0%|40%|0%|0%|30%|-|-|-|-
Armored Hyena|Wildlife|200|0|20%|0%|0%|-40%|0%|-40%|20%|-|-|19 Physical|Infection
Armored Troglodyte|Troglodyte|225|0|20%|0%|40%|-40%|0%|0%|30%|9|-|26.45 Physical|Poisoned
Ash Giant|Giant|850|1.5|10%|0%|0%|0%|-40%|0%|67%|-|-|45 Physical|-
Ash Giant Priest|Giant|800|1.5|10%|0%|0%|0%|-40%|0%|65%|-|-|22.5 Physical, 22.5 Lightning|-
Assassin Bug|Wildlife|250|0|20%|0%|0%|0%|-40%|0%|20%|10|-|21 Physical|Crippled, Extreme Bleeding
Bandit|Bandit|90|0|15%|0%|-40%|0%|0%|0%|19%|-|-|14 Physical / 17 Physical|-
Bandit Archer|Bandit|100|0|16%|0%|-40%|0%|0%|0%|18%|-|-|31.2 / 20 Physical|-
Bandit Captain|Bandit|175|0|54%|40%|0%|40%|40%|40%|52%|7|-|36.4 Physical|-
Bandit Defender|Bandit|150|0|58%|20%|-20%|20%|20%|20%|52%|10|-|33.35 Physical|Confusion
Bandit Lieutenant|Bandit|125|0|30%|20%|-20%|20%|20%|20%|30%|3|-|26.45 Physical / 25.3 Physical|-
Bandit Manhunter|Bandit|150|0|63%|60%|20%|60%|60%|60%|71%|12|-|71.3 Physical|Slow Down
Bandit Slave|Bandit|90|0|4%|0%|-35%|0%|0%|0%|4%|-|-|17 Physical|-
Beast Golem|Golem|225|0|30%|-40%|0%|0%|0%|0%|30%|7|Bleeding, Burning, Poison|26 Physical|Pain
Blade Dancer|Golem|345|0|30%|-40%|40%|-40%|0%|0%|40%|5|Bleeding, Poison|15.5 Physical, 15.5 Decay|-
Blood Sorcerer (The Soroboreans)|Bandit|175|0|44%|45%|-40%|0%|0%|0%|32%|5|-|38 Physical|-
Bloody Beast (The Soroboreans)|Reptilian|250|0|30%|0%|20%|0%|0%|-40%|15%|-|Poison|28 Physical|Bleeding (50%), Extreme Bleeding (25%), Infection (10% chance), Burning (49%)
Bonded Beastmaster (The Soroboreans)|Bandit|225|0|48%|0%|-40%|0%|0%|0%|30%|6|-|31 Physical|Weaken
Boozu (The Soroboreans)|Wildlife|345|0|30%|-20%|40%|-20%|25%|-40%|40%|4|Poison|31 Physical|-
Boreo (The Three Brothers)|Wildlife|450|0|40%|20%|20%|20%|20%|20%|65%|-|-|35 Physical|-
Burning Man|Fire Elemental|250|0|0%|0%|0%|0%|-40%|100%|10%|-|Burning|-|Burning
Calixa's Squire (The Three Brothers)|Humanoid|900|0|71%|0%|-25%|40%|20%|30%|73%|7|-|35 Physical|-
Calygrey (The Three Brothers)|Calygrey|350|0|25%|20%|-60%|30%|30%|0%|50%|-|-|33 Physical, 11 Lightning|-
Coralhorn|Wildlife|130|0|0%|0%|0%|0%|40%|-40%|10%|-|-|34 Physical|-
Corruption Spirit (The Soroboreans)|Undead|110|0|30%|0%|0%|0%|0%|0%|0%|-|-|20 Fire|Scorched
Crescent Shark|Wildlife|325|0|10%|0%|0%|40%|0%|0%|30%|-|-|24 Physical, 8 Ethereal|Elemental Vulnerability
Desert Archer|Bandit|150|0|36%|20%|-20%|20%|20%|20%|53%|3|-|57.35 Physical / 31 Physical|Slow Down
Desert Bandit|Bandit|125|0|36%|20%|-20%|20%|20%|20%|53%|3|-|27.3 bis 43 Physical|-
Desert Captain|Bandit|200|0|60%|40%|60%|40%|40%|40%|59%|9|-|30.23 Physical, 10.07 Lightning / 32.5 Physical|-
Desert Lieutenant|Bandit|150|0|57%|20%|-20%|20%|20%|20%|48%|8|-|28.75 Physical|-
Dorion (Gladiator's Arena)|Humanoid|625|0|59%|10%|-5%|10%|10%|10%|52%|8|-|28 Physical, 10 Lightning|-
Drifting Medyse|Wildlife|650|2.5|75%|-25%|50%|-20%|50%|-20%|48%|-|Bleeding, Poison|-|Aetherbomb
Elder Calygrey|Calygrey|550|0|25%|45%|-30%|40%|40%|0%|60%|-|-|11 Frost, 11 Lightning, 33 Physical|Panic
Elder Medyse|Wildlife|800|2.5|15%|0%|100%|-50%|-20%|25%|58%|-|Bleeding, Poison|-|Plague, Despirited
Elite Armored Troglodyte|Troglodyte|350|0|20%|0%|40%|-40%|0%|0%|30%|9|-|23 Physical|Poisoned
Elite Mana Troglodyte|Troglodyte|350|0|0%|40%|40%|-40%|0%|0%|10%|-|-|5.5 Physical, 5.5 Ethereal|-
Elite Troglodyte Grenadier|Troglodyte|220|0|0%|0%|40%|-40%|0%|0%|10%|-|-|21 Physical|Poisoned
Evangeline (Gladiator's Arena)|Humanoid|500|0|46%|10%|20%|10%|10%|10%|45%|7|-|29 Physical, 10 Frost|-
Fire Beetle|Wildlife|225|0|30%|0%|0%|0%|-40%|40%|35%|-|-|25 Physical|Burning, Meeka Fever
Forge Golem|Golem|175|0|30%|-40%|40%|0%|0%|40%|20%|-|Bleeding, Burning, Poison|18 Physical|Pain
Galvanic Golem|Golem|600|0|55%|-50%|40%|0%|0%|0%|60%|-|Bleeding, Poison, Burning|-|Sapped
Gargoyle|Gargoyle|750|0|65%|-60%|30%|50%|0%|0%|75%|20|Bleeding, Poison, Confusion|55 Physical|Pain, Mild Petrification
Gastrocin|Wildlife|850|0|50%|0%|80%|0%|0%|40%|80%|-|-|-|Plague, Burning
Ghost (Caldera)|Undead (Ghost)|180|0|80%|-100%|0%|0%|0%|0%|35%|-|Bleeding, Poison|27 Ethereal, 5 Fire|-
Ghost (Green)|Undead (Ghost)|125|0|40%|-100%|0%|0%|0%|0%|0%|-|Bleeding, Poison|12.75 Physical, 4.25 Ethereal|-
Ghost (Purple)|Undead (Ghost)|150|0|80%|-100%|0%|0%|0%|0%|30%|-|Bleeding, Poison|22 Ethereal|-
Ghost (Red Lady)|Undead (Ghost)|100|0|80%|-100%|0%|0%|0%|0%|20%|-|Bleeding, Poison|20 Ethereal, 5 Fire|-
Ghost (Red)|Undead (Ghost)|350|0|80%|-100%|0%|0%|0%|0%|40%|-|Bleeding, Poison|27 Ethereal|-
Giant Hunter|Giant|900|1.5|25%|0%|20%|0%|-30%|0%|75%|-|-|50 Physical|Breathless, Extreme Poison
Golden Minion|Golem|275|0|30%|-40%|-40%|40%|0%|0%|30%|-|Bleeding, Poison|24 Physical, 8 Lightning|-
Golden Specter (Cannon)|Golem|420|2|80%|-40%|-40%|40%|0%|0%|40%|-|Bleeding, Poison|16 Physical, 16 Lightning|Dizzy
Golden Specter (Melee)|Golem|420|2|80%|-40%|-40%|80%|0%|0%|40%|-|Bleeding, Poison|17 Physical, 17 Lightning|-
Grotesque|Scourge|375|0.5|20%|0%|0%|-50%|0%|0%|55%|-|-|12 Physical, 3 Decay|-
Hive Lord|Hive|720|1.5|10%|0%|-20%|0%|0%|-50%|50%|5|Bleeding|25 Physical, 9 Decay|Pain
Hyena|Wildlife|100|0|0%|0%|0%|0%|0%|-40%|0%|-|-|21 Physical|Infection (10% chance)
Ice Witch|Bandit|200|0|10%|0%|-40%|0%|80%|-40%|20%|-|-|22 Physical|-
Illuminator Horror|Scourge|300|0|0%|0%|0%|-40%|0%|0%|20%|-|-|-|-
Immaculate|Scourge|775|1.5|20%|0%|0%|-50%|0%|0%|50%|5|-|25.5 Physical, 8.5 Decay|-
Immaculate Raider|Scourge|775|1.5|20%|0%|0%|-50%|0%|0%|50%|5|-|22.5 Physical, 7.5 Decay|Sapped
Jade-Lich Acolyte|Bandit|150|0|44%|65%|100%|25%|65%|65%|45%|8|-|53.29 Physical, 10.51 Decay|-
Jewelbird|Wildlife|150|0|0%|0%|0%|0%|0%|0%|0%|-|-|18 Physical|Pain
Josef (Gladiator's Arena)|Humanoid|575|0|46%|10%|-20%|10%|10%|10%|35%|6|-|18 Physical, 6 Fire|-
Kazite Archer|Bandits|175|0|70%|40%|0%|40%|40%|40%|71%|12|-|85.1 Physical|Confusion
Kazite Archer (Antique Plateau)|Bandits|175|0|49%|0%|-40%|0%|0%|0%|38%|5|-|66 Physical|Weaken
Kazite Bandit|Bandits|125|0|55%|20%|-20%|20%|20%|20%|43%|3|-|28.75 Physical|-
Kazite Bandit (Antique Plateau)|Bandits|125|0|45%|0%|-40%|0%|0%|0%|28%|-|-|32 Physical|Weaken
Kazite Bandit (Gladiator's Arena)|Humanoid|450|0|50%|0%|25%|10%|10%|10%|23%|-|-|Varies|-
Kazite Lieutenant|Bandits|175|0|70%|40%|0%|40%|40%|40%|71%|12|-|41.6 Physical|-
Kazite Lieutenant (Antique Plateau)|Bandit|175|0|55%|0%|-40%|0%|0%|0%|41%|7|-|36 Physical|Weaken
Mana Mantis|Wildlife|250|0|25%|40%|0%|0%|-40%|0%|45%|-|-|20.25 Physical, 6.75 Ethereal|-
Mana Troglodyte|Troglodyte|200|0|0%|40%|40%|-40%|0%|0%|10%|-|-|5.5 Physical, 5.5 Ethereal|-
Manticore|Wildlife|750|1.5|20%|0%|0%|0%|0%|-40%|60%|-|-|51 Physical|Extreme Poison
Mantis Shrimp|Wildlife|250|0|20%|0%|-40%|40%|-40%|0%|30%|-|-|27 Physical|-
Marsh Archer|Bandit|150|0|37%|20%|50%|20%|20%|20%|33%|3|-|36.4 Physical|-
Marsh Archer Captain|Bandit|200|0|61%|40%|45%|40%|40%|40%|56%|9|-|80.6 Physical|Slow Down
Marsh Bandit|Bandit|150|0|37%|20%|50%|20%|20%|20%|33%|3|-|26.6 Physical|-
Marsh Captain|Bandit|200|0|61%|40%|45%|40%|40%|40%|56%|9|-|13 Physical, 38 Decay|Elemental Vulnerability
Marsh Guardian|Humanoid|1400|0|62%|3%|60%|0%|0%|0%|59%|7|-|25.5 Physical, 8.5 Lightning|-
Molten Forge Golem|Golem|225|0|30%|-40%|40%|0%|0%|40%|30%|-|Bleeding, Burning, Poison|18 Physical, 6 Fire|Burning, Pain
Myrmitaur|Wildlife|750|0.5|20%|0%|-50%|0%|90%|90%|69%|-|-|15 Physical, 8 Frost, 8 Fire|Cripple, Breathless
Obsidian Elemental|Fire Elemental|400|1|20%|0%|0%|0%|-40%|100%|30%|7|Bleeding, Burning, Poison|17 Physical, 17 Fire|Burning
Obsidian Elemental (Caldera)|Fire Elemental|400|1|20%|0%|0%|0%|-40%|100%|30%|7|Burning, Bleeding, Poison|12 Physical, 12 Fire, 10 Lightning|Holy Blaze
Pearlbird|Wildlife|75|0|0%|0%|0%|0%|0%|0%|0%|-|-|18 Physical|Pain
Pearlbird Cutthroat|Wildlife|300|0|0%|0%|0%|0%|0%|0%|30%|-|-|54 Physical|Pain
Phytoflora|Wildlife|520|1.5|10%|0%|40%|0%|0%|-40%|50%|-|Poison|31 Physical|Poisoned
Phytosaur|Wildlife|350|0|10%|0%|40%|0%|0%|-40%|40%|-|Poison|31 Physical|Poisoned
Pure Illuminator|Scourge|550|0|20%|0%|25%|-40%|0%|0%|35%|5|-|8 Physical, 10 Decay|Curse, Weaken
Quartz Beetle|Wildlife|450|0|30%|0%|0%|0%|80%|0%|45%|8|-|15 Physical, 25 Frost|Hampered, Chill, Meeka Fever
Quartz Gastrocin|Wildlife|850|0|40%|0%|80%|0%|40%|-40%|80%|-|-|-|-
Rock Mantis|Wildlife|350|0|30%|0%|0%|0%|-40%|0%|35%|10|-|30 Physical|Confusion
Rusty Beast Golem|Golem|225|0|30%|-40%|0%|0%|0%|0%|30%|4|Bleeding, Poison, Burning|26 Physical|Pain
Rusty Sword Golem|Golem|250|0|25%|-40%|40%|0%|0%|0%|40%|4|Bleeding, Poison, Burning|18 Physical|Pain
Scarlet Emissary|Fire Elemental|1200|0|65%|-20%|0%|35%|0%|100%|65%|-|Bleeding, Poison|6 Physical, 15 Fire, 15 Lightning|Holy Blaze
Shell Horror|Scourge|750|2.5|30%|0%|0%|-50%|0%|0%|60%|-|-|36.75 Physical, 12.25 Decay|Extreme Poison
Simeon's Squire|Humanoid|900|0|60%|0%|-20%|10%|20%|10%|48%|2|-|39.9 Physical|-
Sirocco Noble|Humanoid|200|0|42%|90%|40%|40%|40%|80%|51%|12|-|107 Physical, 8 Fire|-
Stekosaur|Wildlife|220|0|23%|0%|20%|0%|0%|-40%|10%|-|Poison|28 Physical|Infection
Sublime Shell|Scourge|775|1.5|20%|0%|0%|-50%|0%|0%|78%|-|-|22.5 Physical, 7.5 Decay|-
Sword Golem|Golem|400|0|30%|-40%|40%|0%|0%|0%|40%|6|Bleeding, Burning, Poison|28 Physical|Pain
Torcrab|Wildlife|500|0|70%|0%|-25%|0%|-40%|75%|71%|-|-|24 Physical, 8 Fire, 6 Lightning|-
Troglodyte|Troglodyte|90|0|0%|0%|40%|-40%|0%|0%|0%|-|-|17 Physical|-
Troglodyte Grenadier|Troglodyte|120|0|0%|0%|40%|-40%|0%|0%|10%|-|-|21 Physical|-
Troglodyte Knight|Troglodyte|275|0|35%|0%|40%|-40%|0%|0%|30%|-|-|31.05 Physical|Confusion
Tuanosaur|Wildlife|400|0|15%|0%|40%|0%|-40%|0%|35%|4|Poison|38 Physical|Bleeding
Veaber|Wildlife|110|0|0%|0%|40%|0%|0%|0%|0%|-|-|19 Physical|Weaken, Infection (10% chance)
Vendavel Archer|Bandit|100|0|23%|0%|-40%|0%|0%|0%|22%|-|-|31.2 Physical|-
Vendavel Bandit|Bandit|90|0|37%|0%|-40%|0%|0%|0%|28%|5|-|14-32 Physical|-
Walking Hive|Hive|250|0|0%|0%|-20%|0%|0%|-40%|10%|-|Bleeding|20.25 Physical, 6.75 Decay|Pain
Wendigo|Wendigo|550|1.5|10%|0%|40%|-40%|80%|-40%|40%|-|-|18.5 Physical, 18.5 Frost|Chill
Wolfgang Captain|Bandit|175|0|44%|45%|-40%|0%|0%|0%|32%|5|-|42 Physical|-
Wolfgang Mercenary|Bandit|175|0|44%|45%|-40%|0%|0%|0%|32%|5|-|28 Ethereal|-
Wolfgang Veteran|Bandit|175|0|62%|45%|-40%|0%|0%|0%|44%|7|-|39 Ethereal|-
Wolfgang Veteran (Gladiator's Arena)|Humanoid|2200|0|67%|10%|-20%|10%|10%|10%|59%|5|-|38 Ethereal|-
#Einzigartig
Accursed Wendigo|Wendigo|650|1.5|10%|-60%|40%|-40%|80%|-60%|40%|-|-|18.5 Physical, 18.5 Frost|Chill, Meeka Fever, Extreme Bleeding, Despirited
Altered Gargoyle|Gargoyle|600|0|60%|-60%|30%|50%|0%|0%|67%|12|Bleeding, Poison, Confusion|35 Physical|Pain, Crippled, Poisoned
Ancestral General|Undead (Skeleton)|300|0|44%|0%|100%|0%|0%|0%|32%|5|Poison, Bleeding|39 Ethereal|-
Ancestral Soldier|Undead (Skeleton)|90|0|0%|0%|100%|0%|0%|0%|0%|-|Poison, Bleeding|22 Physical|-
Bloody Alexis|Bandits|220|0|45%|0%|25%|0%|0%|0%|44%|14|-|33 Physical|Weaken
Calygrey Hero (The Three Brothers)|Calygrey|700|0|25%|45%|-30%|40%|40%|0%|73%|-|-|33 Physical, 11 Lightning, 11 Frost|Panic
Chromatic Arcane Elemental|Elemental|400|2|20%|50%|50%|50%|50%|50%|55%|-|-|24 Physical, 8 Ethereal|Sapped, Leywilt
Cracked Gargoyle|Gargoyle|650|0|50%|-60%|30%|50%|0%|0%|75%|10|Bleeding, Poison, Confusion|45 Physical, 10 Fire|Burning, Holy Blaze, Mild Petrification
Elemental Parasite (The Soroboreans)|Scourge|800|0|15%|20%|100%|-25%|20%|0%|30%|-|-|20 Physical, 10 Decay|-
Executioner Bug|Wildlife|400|0|20%|0%|0%|0%|-40%|0%|35%|10|-|21 Physical|Crippled, Extreme Bleeding, Extreme Poison
Ghost of Vanasse|Undead (Ghost)|75|0|80%|-100%|0%|0%|0%|0%|0%|-|Bleeding|15 Ethereal|Haunted
Giant Horror (The Soroboreans)|Giant|1500|0|40%|0%|80%|-25%|15%|-25%|75%|-|-|20 Physical, 10 Decay|-
Glacial Tuanosaur|Wildlife|480|1.5|15%|0%|40%|0%|0%|-40%|49%|4|Poison|30 Physical, 8 Frost|Bleeding
Golden Matriarch|Golem|575|2.5|80%|0%|-40%|100%|0%|0%|55%|6|Bleeding, Poison|15 Lightning|-
Grandmother Medyse|Wildlife|1000|2.5|50%|-25%|50%|-20%|20%|20%|64%|-|Bleeding, Poison|80 Physical|Pain, Aetherbomb, Plague, Despirited
Greater Grotesque|Scourge|750|10|30%|0%|25%|-50%|0%|0%|62%|-|-|12 Physical, 3 Decay|Extreme Bleeding
Guardian of the Compass|Golem|2500|0|25%|-40%|40%|0%|0%|0%|40%|10|Bleeding, Burning, Poison|84 Physical|Pain
Kazite Admiral|Bandit|350|0|60%|0%|0%|0%|15%|0%|45%|4|-|43 Physical|Crippled
Lightning Dancer|Golem|600|2|30%|-40%|40%|-40%|0%|0%|60%|-|Poison, Bleeding|14 Physical, 20 Lightning|Doomed
Liquid-Cooled Golem (The Soroboreans)|Golem|700|0|40%|-50%|40%|0%|25%|-50%|60%|8|Bleeding, Poison, Burning|-|Sapped
Luke the Pearlescent|Bandit|400|0|69%|45%|25%|45%|45%|45%|66%|10|-|83.2 Physical|-
Mad Captain's Bones|Undead (Skeleton)|350|0|0%|-50%|100%|-50%|0%|-50%|40%|-|Bleeding, Poison|55 Physical|-
Matriarch Myrmitaur (The Three Brothers)|Wildlife|1500|2.5|40%|0%|75%|0%|0%|90%|74%|-|-|10 Physical, 8 Fire, 8 Decay|-
Quartz Elemental|Elemental|800|1|30%|0%|0%|0%|100%|-40%|30%|15|Burning, Bleeding, Poison|17 Physical, 17 Frost|Elemental Vulnerability, Slow Down
Razorhorn Stekosaur|Wildlife|350|0|20%|0%|20%|0%|0%|-40%|10%|10|Poison|30 Physical|-
Royal Manticore|Wildlife|2200|4|20%|0%|0%|0%|0%|-40%|70%|12|-|51 Physical|Extreme Poison
Rusted Enforcer|Golem|475|0|45%|-40%|0%|0%|0%|0%|40%|-|Bleeding, Poison, Burning|28 Physical|Pain, Poisoned
Sandrose Horror|Scourge|1000|2.5|30%|0%|0%|-30%|-60%|0%|60%|-|-|26.75 Physical, 12.25 Fire|Burning, Extreme Poison
She Who Speaks|Dweller|1800|2|40%|70%|40%|-50%|0%|0%|78%|-|Bleeding, Poison|60 Physical|Aetherbomb, Mild Petrification, Despirited, Haunted
That Annoying Troglodyte|Troglodyte|125|0|0%|0%|100%|-40%|0%|0%|0%|-|Poison, Bleeding, Burning|-|-
The Crusher|Bandit|300|0|31%|0%|-35%|0%|0%|0%|31%|-|-|42 Physical|Cripple
The First Cannibal|Wendigo|1500|3|10%|0%|40%|-40%|80%|-40%|70%|-|-|18.5 Physical, 18.5 Frost|Chill
The Last Acolyte|Bandit|425|0|37%|20%|55%|-20%|0%|0%|50%|12|-|25 Physical|Curse
Thunderbolt Golem|Golem|350|0|30%|-40%|40%|0%|0%|40%|30%|-|Bleeding, Poison, Burning|18 Physical, 6 Lightning|Holy Blaze, Pain
Titanic Guardian Mk-7 (The Soroboreans)|Golem|1100|0|60%|40%|40%|40%|40%|40%|75%|-|Bleeding, Poison, Burning|Varies|Varies
Troglodyte Archmage|Troglodyte|300|0|0%|40%|40%|-40%|0%|0%|25%|-|-|5.5 Physical, 5.5 Ethereal|-
Tyrant of the Hive|Hive|2000|10|10%|0%|-20%|0%|0%|-50%|70%|10|Bleeding|25 Physical, 9 Decay|Pain
Vile Illuminator|Scourge|450|0|0%|0%|0%|-40%|0%|0%|45%|-|-|-|-
Virulent Hiveman|Hive|400|2|0%|0%|-20%|0%|0%|-50%|30%|-|Bleeding|20.25 Physical, 6.75 Decay|Pain, Hive Infestation, Curse
Volcanic Gastrocin|Wildlife|850|0|50%|0%|80%|0%|0%|100%|80%|-|-|-|Plague, Burning, Blaze
#Boss
Ash Giant Highmonk|Giant|3000|-|10|0|0|0|-40|0|83|-|-|22.5 Physical, 30 Lightning|-
Brand Squire|Humanoid|1500|-|64|45|-25|30|45|45|73|-|-|18 Physical, 18 Frost|Pain, Chill
Breath of Darkness|Dweller|3500|-|35|70|20|-50|0|0|70|-|Bleeding, Poison|40 Physical, 15 Ethereal|-
Calixa|Living Thought|4500|-|50|0|0|0|0|0|75|15|Bleeding, Poison|je 10 Ethereal, Decay, Lightning, Frost, Fire|-
Concealed Knight: ???|Humanoid|1000|-|68|20|20|20|20|100|49|10|-|57 Physical|-
Crimson Avatar|Humanoid|4500|-|65|0|40|30|-30|40|88|-|Bleeding, Poison, Pain, Confusion|50 Physical|Burning, Holy Blaze, Crippled, Mild Petrification
Djinn|Djinn|1200|-|55|75|-20|25|-20|100|55|-|Bleeding|80 Physical|Pain, Confusion
Elite Alpha Tuanosaur|Wildlife|3600|-|45|0|40|0|-40|70|70|8|Poison|60 Physical|Extreme Bleeding
Elite Ash Giant|Giant|1500|-|50|0|0|0|80|-50|60|-|-|45 Physical|-
Elite Beast Golem|Golem|5000|-|30|-40|0|0|0|0|60|9|Bleeding, Burning, Poison|26 Physical|Pain, Bleeding, Confusion, Slow Down, Burning
Elite Boozu|Wildlife|4000|-|35|40|0|-25|25|-40|80|-|-|30 Physical, 15 Ethereal|Confusion
Elite Burning Man|Fire Elemental|2500|-|0|0|0|0|-40|100|89|-|Bleeding, Burning, Poison|-|Burning
Elite Crescent Shark|Wildlife|2500|-|25|40|0|0|0|0|55|-|-|24 Physical, 8 Ethereal|Elemental Vulnerability
Elite Crimson Avatar|Humanoid|6000|-|75|0|60|-20|0|-20|83|-|Bleeding, Poison, Pain, Confusion|35 Physical, 35 Ethereal|-
Elite Gargoyle Alchemist|Gargoyle|1700|-|65|-30|15|30|0|0|85|45|Bleeding, Poison, Confusion|55 Physical|-
Elite Gargoyle Mage|Gargoyle|1700|-|65|-35|50|50|25|25|83|10|Bleeding, Poison, Confusion|55 Physical|-
Elite Gargoyle Warrior|Gargoyle|1700|-|65|-30|15|30|0|0|89|35|Bleeding, Poison, Confusion|60 Physical|-
Elite Krypteia Warrior|Humanoid|700|-|35|0|-20|0|40|-20|50|-|-|35 Physical|-
Elite Krypteia Witch|Humanoid|700|-|35|0|-20|0|40|-20|50|-|-|20 Physical, 20 Frost|-
Elite Mantis Shrimp|Wildlife|3500|-|60|0|0|40|-40|0|85|-|-|27 Physical|-
Elite Obsidian Elemental|Fire Elemental|900|-|30|0|0|0|-40|100|45|-|Bleeding, Burning, Poison|17 Physical, 17 Fire|Burning
Elite Sublime Shell|Scourge|4500|-|20|0|0|-50|0|0|78|-|-|22.5 Physical, 7.5 Decay|-
Elite Torcrab|Wildlife|1650|-|70|0|0|0|-40|75|82|-|-|24 Physical, 8 Fire, 8 Lightning, 8 Frost|-
Forge Master|Lich|850|-|40|-40|40|-20|20|40|-|-|Bleeding, Poison, Burning|-|-
Grandmother|Ghost|500|-|0|0|0|0|0|0|0|-|Bleeding, Poison|-|-
Immaculate Dreamer|Scourge|4500|-|70|-50|0|-30|0|0|78|8|Bleeding, Poison|15 Physical, 40 Ethereal|-
Immaculate's Bird|Humanoid|300|-|95|90|90|90|90|90|95|-|-|je 5 Physical, Ethereal, Decay, Lightning, Frost, Fire|-
Light Mender|Lich|1500|-|40|0|-20|100|0|20|85|-|Bleeding, Poison|15 Physical, 30 Lightning|-
Plague Doctor|Lich|1500|-|40|0|100|-20|20|0|70|-|Bleeding, Poison|-|-
Troglodyte Queen|Troglodyte|2500|-|45|15|75|-40|0|0|80|-|-|24 Physical, 12 Ethereal, 12 Decay|-`;
