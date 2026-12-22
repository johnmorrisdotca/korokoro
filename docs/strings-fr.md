# The tray's words, in English and French

Made from `src/ui/strings.ts` by `pnpm docs:make`; a test fails if the two differ, so this list is never out of date.

**The French has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{n}` and the other braces are filled in when shown.

| Name | English | French |
| --- | --- | --- |
| `dice` | Dice | Dés |
| `die` | Die | Dé |
| `modifier` | Bonus | Bonus |
| `keep` | Keep | Garder |
| `keepAll` | All | Tous |
| `keepHighest` | Highest | Le plus haut |
| `keepLowest` | Lowest | Le plus bas |
| `notation` | Dice notation | Notation des dés |
| `notationHint` | e.g. 1d20+1d4+3, 2d20kh1, 4d6dl1, 3d6!, 4dF | Ex. : 1d20+1d4+3, 2d20kh1, 4d6dl1, 3d6!, 4dF |
| `notationBad` | Not dice notation. Try 3d6+2, 1d20+1d4, 2d20kh1, 4d6dl1, 3d6!, 2d8r<3 or 4dF | Ce n'est pas une notation de dés. Essayez 3d6+2, 1d20+1d4, 2d20kh1, 4d6dl1, 3d6!, 2d8r<3 ou 4dF |
| `notationCount` | “{part}”: roll 1 to 10 dice at a time | « {part} » : lancez de 1 à 10 dés à la fois |
| `notationSides` | “{part}”: a die has 2 to 1000 sides, or is dF | « {part} » : un dé a de 2 à 1000 faces, ou c'est un dF |
| `notationBonus` | “{part}”: a bonus is at most 99 either way | « {part} » : un bonus ne dépasse pas 99, dans un sens comme dans l'autre |
| `notationTwice` | “{part}”: use each modifier once, and keep or drop, not both | « {part} » : utilisez chaque modificateur une seule fois, et gardez ou écartez, pas les deux |
| `notationKeep` | “{part}”: keep or drop at least one die, and fewer than all of them | « {part} » : gardez ou écartez au moins un dé, mais pas tous |
| `notationReroll` | “{part}”: a reroll has to reroll some face and spare another, and r (until clear) at most half the faces; ro rerolls once | « {part} » : une relance doit viser certaines faces et en épargner d'autres, et r (relancer jusqu'à obtenir une face non visée) vise au plus la moitié des faces; ro relance une seule fois |
| `notationKinds` | “{part}”: a roll has at most 4 kinds of dice | « {part} » : un lancer comporte au plus 4 sortes de dés |
| `notationMinus` | “{part}”: dice are added together; only the bonus can be taken away | « {part} » : les dés s'additionnent; seul le bonus peut être soustrait |
| `notationExplode` | “{part}”: only dice of 100 sides or fewer explode, on some faces but not all, and not Fate dice or dice that are kept or dropped | « {part} » : seuls les dés de 100 faces ou moins explosent, sur certaines faces mais pas toutes, et jamais les dés Fate ni les dés gardés ou écartés |
| `dieDropped` | dropped | écarté |
| `dieRerolled` | rerolled | relancé |
| `dieExploded` | exploded | explosé |
| `chartTail` | Totals past {total} are off the chart: together they come up {percent} of the time. | Les totaux au-delà de {total} ne figurent pas au graphique : ensemble, ils sortent {percent} du temps. |
| `soundOn` | Sound is on. Tap to mute | Le son est activé. Touchez pour le couper |
| `soundOff` | Sound is off. Tap to turn it on | Le son est coupé. Touchez pour l'activer |
| `pool` | This roll | Ce lancer |
| `poolSays` | Rolling {notation} | Lancer de {notation} |
| `poolHint` | These dice will be rolled. Tap a group to take one die away. | Ces dés seront lancés. Touchez un groupe pour retirer un dé. |
| `poolSuggested` | {notation} is only a suggestion. Tap a die below to choose your own. | {notation} n'est qu'une suggestion. Touchez un dé ci-dessous pour choisir les vôtres. |
| `add` | Add a die | Ajouter un dé |
| `choose` | Choose a die | Choisir un dé |
| `addToRoll` | Tap a die below to add it | Touchez un dé ci-dessous pour l'ajouter |
| `limitDice` | {n} dice is the most in one roll | {n} dés, c'est le maximum pour un lancer |
| `limitKinds` | {n} kinds of dice is the most in one roll | {n} sortes de dés, c'est le maximum pour un lancer |
| `takeOne` | Take one {die} away ({n} in the roll) | Retirer un {die} ({n} dans le lancer) |
| `clearPool` | Clear | Effacer |
| `clearPoolLabel` | Take every die away | Retirer tous les dés |
| `tapAgainHold` | Tap the felt to roll again, or a die to hold it | Touchez le tapis pour relancer, ou un dé pour le retenir |
| `rollRest` | Tap the felt to roll the other {n} | Touchez le tapis pour lancer les dés restants ({n}) |
| `allHeld` | Every die is held. Tap one to let it go | Tous les dés sont retenus. Touchez-en un pour le libérer |
| `held` | held | retenu |
| `heldBadge` | {n} held | Retenus : {n} |
| `releaseAll` | Release all | Tout libérer |
| `oddsHolding` | {n} held, {notation} still to roll | Retenus : {n}; reste à lancer : {notation} |
| `notationCustom` | “{part}”: a custom die has 2 to 20 faces of up to 16 characters, each with an optional =value and #colour, and takes no modifiers | « {part} » : un dé personnalisé a de 2 à 20 faces d'au plus 16 caractères, chacune avec une =valeur et une #couleur facultatives, et n'accepte aucun modificateur |
| `notationWeights` | “{part}”: a loaded die has up to 100 sides and weights from 0 to 99 that are not all the same, with at least two faces that can come up | « {part} » : un dé pipé a au plus 100 faces et des poids de 0 à 99 qui ne sont pas tous égaux, avec au moins deux faces qui peuvent sortir |
| `dieLoaded` | loaded | pipé |
| `loadedBadge` | Loaded dice | Dés pipés |
| `result` | Result | Résultat |
| `moreDice` | More: times, custom dice, loaded dice and sets | Plus : répétitions, dés personnalisés, dés pipés et lancers enregistrés |
| `customTitle` | Make a die | Créer un dé |
| `customHint` | Its faces, with commas between: Yes, No, Maybe | Ses faces, séparées par des virgules : Oui, Non, Peut-être |
| `customAdd` | Add it to the roll | L'ajouter au lancer |
| `loadedTitle` | Loaded dice | Dés pipés |
| `loadedNote` | The buttons above roll fair dice. These do not, and they say so: a loaded die is marked on the felt, in the history and in any link to it. | Les boutons ci-dessus lancent des dés équilibrés. Ceux-ci ne le sont pas, et ils le disent : un dé pipé est marqué sur le tapis, dans l'historique et dans tout lien qui y mène. |
| `loadedOptimist` | The Optimist | L'Optimiste |
| `loadedOptimistSays` | A die weighted towards its six, which it shows three times in eight. It believes in you more than the odds do. | Un dé lesté vers son six, qu'il montre trois fois sur huit. Il croit en vous plus que les probabilités. |
| `loadedFlat` | The Six-Ace Flat | Le Six-As plat |
| `loadedFlatSays` | Shaved a little thin between the 1 and the 6, so those two faces land twice as often as the rest. The oldest job a file ever did. | Légèrement limé entre le 1 et le 6, si bien que ces deux faces sortent deux fois plus souvent que les autres. Le plus vieux travail qu'une lime ait jamais fait. |
| `loadedOddCouple` | The Odd Couple | Le Couple impair |
| `loadedOddCoupleSays` | Two dice with no even faces. Between them they have never made a seven, and they are not going to start now. | Deux dés sans aucune face paire. À eux deux, ils n'ont jamais fait un sept, et ce n'est pas près de changer. |
| `oddsLoaded` | Loaded: {face} comes up {a} in {b}, not {c} in {d}. The marks are the fair die. | Pipé : {face} sort {a} fois sur {b}, et non {c} sur {d}. Les repères montrent le dé équilibré. |
| `oddsLoadedMixed` | Loaded dice. The marks are the same roll with fair dice. | Dés pipés. Les repères montrent le même lancer avec des dés équilibrés. |
| `oddsFaces` | Each face of {die} | Chaque face de {die} |
| `setsTitle` | Sets | Lancers enregistrés |
| `setName` | A name for this roll | Un nom pour ce lancer |
| `setSave` | Save | Enregistrer |
| `setNone` | No sets saved yet. Name the roll above to keep it on this device. | Aucun lancer enregistré pour l'instant. Nommez le lancer ci-dessus pour le garder sur cet appareil. |
| `setRoll` | Use {name}: {notation} | Utiliser {name} : {notation} |
| `setDelete` | Delete {name} | Supprimer {name} |
| `setCopy` | Copy a link to {name} | Copier un lien vers {name} |
| `fairnessLopsided` | A fair die would give results this lopsided about 1 time in {odds}. This die has some explaining to do. | Un dé équilibré donnerait des résultats aussi déséquilibrés environ 1 fois sur {odds}. Ce dé a des explications à fournir. |
| `fairnessCount` | {n} of {min} throws so far. | Lancers jusqu'ici : {n} sur {min}. |
| `testTitle` | Test a real die | Tester un vrai dé |
| `testHint` | Type or paste what it rolled: 3 5 6 6 1 … | Tapez ou collez ce qu'il a donné : 3 5 6 6 1… |
| `testSides` | Sides | Faces |
| `testBad` | “{part}” is not a face of this die | « {part} » n'est pas une face de ce dé |
| `language` | Language | Langue |
| `notationTimes` | “{part}”: a roll is thrown 1 to 100 times | « {part} » : un lancer se répète de 1 à 100 fois |
| `notationSuccesses` | “{part}”: successes are counted over all the dice, by a comparison some dice meet and some do not; f needs a success to take from, and counting does not go with keep or drop | « {part} » : les succès se comptent sur tous les dés, selon une comparaison que certains dés remplissent et d'autres non; f exige une condition de succès, et le comptage ne va pas avec garder ou écarter |
| `notationClamp` | “{part}”: min goes above the die's lowest face and max below its highest, with min no greater than max | « {part} » : min se place au-dessus de la face la plus basse du dé et max en dessous de la plus haute, min ne dépassant pas max |
| `notationMarks` | “{part}”: cs and cf take a comparison some dice meet and some do not | « {part} » : cs et cf exigent une comparaison que certains dés remplissent et d'autres non |
| `notationLabel` | “{part}”: a label is up to 40 characters, without # [ ] { or } | « {part} » : une étiquette compte au plus 40 caractères, sans # [ ] { ni } |
| `notationUnique` | “{part}”: dice that all differ (u) are fair dice of 100 sides or fewer, no more of them than the die has faces, with no reroll, explosion or keep; uo is not read | « {part} » : des dés tous différents (u) sont des dés équilibrés de 100 faces ou moins, pas plus nombreux que les faces du dé, sans relance, explosion ni garde; uo n'est pas reconnu |
| `notationMath` | “{part}”: a formula is dice and whole numbers up to 9999 with + - * / and brackets that match, floor() ceil() round() abs() max() min(), or {a,b}kh1; its totals must not spread too wide to count | « {part} » : une formule se compose de dés et de nombres entiers jusqu'à 9999 avec + - * / et des parenthèses qui se correspondent, floor() ceil() round() abs() max() min(), ou {a,b}kh1; ses totaux ne doivent pas être trop étalés pour être comptés |
| `notationFraction` | “{part}”: round a division so the roll comes to a whole number: floor(…), ceil(…) or round(…) | « {part} » : arrondissez la division pour que le lancer donne un nombre entier : floor(…), ceil(…) ou round(…) |
| `notationZero` | “{part}”: this can divide by nothing | « {part} » : ceci peut diviser par zéro |
| `formula` | This roll is a formula. Change it in the box, or tap a die to start again | Ce lancer est une formule. Modifiez-la dans la zone de saisie, ou touchez un dé pour recommencer |
| `successes` | Successes | Succès |
| `dieSuccess` | a success | un succès |
| `dieFailure` | takes a success away | retire un succès |
| `dieCritical` | critical success | réussite critique |
| `dieFumble` | critical failure | échec critique |
| `times` | Times | Répétitions |
| `timesHold` | Tap to roll all {n} again. Dice are held one roll at a time | Touchez pour refaire les {n} lancers. Les dés se retiennent un lancer à la fois |
| `setSum` | Sum of all {n}: {sum} | Somme des {n} : {sum} |
| `setHighest` | highest | plus haut |
| `setLowest` | lowest | plus bas |
| `setRolls` | {n} rolls | {n} lancers |
| `anyAtLeast` | Chance that at least one of {n} rolls is {target} or more | Probabilité qu'au moins un des {n} lancers donne {target} ou plus |
| `expectedHighest` | Expected highest of {n} | Plus haut résultat attendu sur {n} |
| `games` | Games | Jeux |
| `gamesNone` | none chosen | aucun choisi |
| `gamesSearch` | Search games: yahtzee, craps, d20… | Chercher un jeu : yahtzee, craps, d20… |
| `gamesNothing` | No game by that name. | Aucun jeu de ce nom. |
| `gamesMissing` | Is your game missing? Tell us | Votre jeu n'y est pas? Dites-le-nous |
| `gamesStop` | Stop reading rolls as {name} | Cesser d'interpréter les lancers comme {name} |
| `gamesNote` | Game names are trademarks of their owners. Korokoro is not affiliated with them; it rolls the dice their rules call for. | Les noms de jeux sont des marques de commerce de leurs propriétaires. Korokoro n'est affilié à aucun d'eux; il lance les dés que leurs règles demandent. |
| `familyBoard` | Board games | Jeux de plateau |
| `familyDice` | Dice games | Jeux de dés |
| `familyTraditional` | Traditional games | Jeux traditionnels |
| `familyCards` | Beside a card table | En complément des jeux de cartes |
| `familyRoleplaying` | Roleplaying games | Jeux de rôle |
| `familyHandy` | Handy | Pratiques |
| `warFamily` | Play with the tray | Jouer avec le plateau |
| `warName` | Dice War | Guerre des dés |
| `warSays` | Everyone rolls and the highest total scores a point. A tie for highest is war: only the tied roll again, for every point at stake. | Chacun lance ses dés et le total le plus élevé marque un point. Une égalité pour le plus haut déclenche la guerre : seuls les joueurs à égalité relancent, pour tous les points en jeu. |
| `warYou` | You | Vous |
| `warPlayers` | Players | Joueurs |
| `warDice` | Dice each | Dés par joueur |
| `warPlayTo` | Play to | Jouer jusqu'à |
| `warPoints` | {n} points | {n} points |
| `warRounds` | {n} rounds | {n} manches |
| `warNew` | New game | Nouvelle partie |
| `warRoundLine` | Round {n} | Manche {n} |
| `warRoundOf` | Round {n} of {of} | Manche {n} sur {of} |
| `warAtStake` | At stake: {n} | En jeu : {n} |
| `warYourThrow` | Tap the tray to roll your dice. | Touchez le plateau pour lancer vos dés. |
| `warLast` | The last throw | Le dernier lancer |
| `warTakes` | {name} takes {n} | {name} prend {n} |
| `warWar` | War: {names} tied on {total} | Guerre : {names} à égalité avec {total} |
| `warCalledOff` | The war was called off: nobody scores | La guerre est annulée : personne ne marque |
| `warWon` | Game over: {names} won. | Partie terminée : victoire de {names}. |
| `warOdds` | A tie for highest comes up about one throw in {odds}. | Une égalité pour le plus haut survient environ un lancer sur {odds}. |
| `warYourOdds` | A {total} beats everyone {beats} of the time, ties for highest {ties} and loses {loses}. | Un {total} bat tout le monde dans {beats} des cas, est à égalité pour le plus haut dans {ties} et perd dans {loses}. |
| `warBeats` | {name} {total} | {name} {total} |
| `warScores` | Scores | Pointage |
| `warKeep` | The game as text | La partie en texte |
| `outcomes` | How a roll comes out | Issues d'un lancer |
| `turnRoll` | Roll {a} of {n}. Tap the felt to roll again, or a die to hold it | Lancer {a} sur {n}. Touchez le tapis pour relancer, ou un dé pour le retenir |
| `turnOver` | That was roll {n} of {n}. Tap the felt for a new turn | C'était le lancer {n} sur {n}. Touchez le tapis pour un nouveau tour |
| `yahtzeeWithin` | A Yahtzee within three rolls, holding the most of a kind | Un Yahtzee en trois lancers, en retenant le plus de dés identiques |
| `crapsPass` | The shooter passes: a natural, or the point before a seven | Le lanceur gagne : un naturel, ou le point avant un sept |
| `chinchirorinWithin` | A hand within three throws | Une main en trois lancers |
| `tapToRoll` | Tap anywhere to roll | Touchez n'importe où pour lancer |
| `tapAgain` | Tap to roll again | Touchez pour relancer |
| `rollLabel` | Roll {notation} | Lancer {notation} |
| `rolling` | Rolling… | Les dés roulent… |
| `dieAlone` | {die} showing {face} | {die} affichant {face} |
| `dieAloneRollable` | {die} showing {face}. Tap to roll | {die} affichant {face}. Touchez pour lancer |
| `dieAloneRolled` | {die}: {face} | {die} : {face} |
| `total` | Total | Total |
| `critical` | Natural 20! | 20 naturel! |
| `fumble` | Natural 1 | 1 naturel |
| `allMatch` | All the same! | Tous identiques! |
| `luckier` | Luckier than {percent} of rolls | Plus chanceux que {percent} des lancers |
| `exactly` | 1 in {odds} chance of exactly {total} | 1 chance sur {odds} d'obtenir exactement {total} |
| `history` | History | Historique |
| `stats` | Stats | Statistiques |
| `odds` | Odds | Probabilités |
| `noRolls` | No rolls yet. Tap the dice to throw the first. | Aucun lancer pour l'instant. Touchez les dés pour lancer le premier. |
| `clear` | Clear history | Effacer l'historique |
| `clearSure` | Clear all {n} rolls? | Effacer tous les lancers ({n})? |
| `exportTitle` | Export and import | Exporter et importer |
| `exportNote` | CSV opens in a spreadsheet, and the JSON can be brought back in here or on another device. | Le CSV s'ouvre dans un tableur, et le JSON peut être réimporté ici ou sur un autre appareil. |
| `exportCsv` | Save as CSV | Enregistrer en CSV |
| `exportJson` | Save as JSON | Enregistrer en JSON |
| `exportText` | Save as text | Enregistrer en texte |
| `importJson` | Import JSON | Importer un JSON |
| `imported` | Added {n} rolls | Lancers ajoutés : {n} |
| `importNothing` | Every roll in that file is already here | Chaque lancer de ce fichier est déjà ici |
| `importBad` | That file is not a Korokoro export | Ce fichier n'est pas une exportation de Korokoro |
| `copyLink` | Copy link to this roll | Copier le lien vers ce lancer |
| `copied` | Link copied | Lien copié |
| `rolls` | Rolls | Lancers |
| `diceThrown` | Dice thrown | Dés lancés |
| `luck` | Luck | Chance |
| `luckHint` | 50% is exactly as lucky as the dice promise | 50 % correspond exactement à la chance que promettent les dés |
| `hotStreak` | Best hot streak | Meilleure séquence chanceuse |
| `coldStreak` | Longest cold streak | Plus longue séquence malchanceuse |
| `matches` | All dice matching | Tous les dés identiques |
| `nat20` | Natural 20s | Les 20 naturels |
| `nat1` | Natural 1s | Les 1 naturels |
| `faces` | Each face of the d{sides}, over {n} dice | Chaque face du d{sides}, sur {n} dés |
| `fairnessWait` | Roll more to judge fairness: each face needs about five throws. | Lancez encore pour juger de l'équilibre : chaque face demande environ cinq lancers. |
| `fairnessOk` | Looks fair: a fair die strays this far {percent} of the time. | Semble équilibré : un dé équilibré s'écarte autant {percent} du temps. |
| `fairnessOdd` | Unusual: a fair die strays this far only {percent} of the time. Keep rolling; streaks happen. | Inhabituel : un dé équilibré s'écarte autant seulement {percent} du temps. Continuez à lancer; les séries, ça arrive. |
| `totals` | Totals of {notation}, over {n} rolls | Totaux de {notation}, sur {n} lancers |
| `seenVsExpected` | Bars are what you rolled; marks are what the odds expect. | Les barres montrent ce que vous avez obtenu; les repères, ce qu'attendent les probabilités. |
| `average` | Your average | Votre moyenne |
| `expected` | Expected | Attendu |
| `spread` | Typical spread | Écart typique |
| `mostLikely` | Most likely | Le plus probable |
| `range` | Range | Plage |
| `target` | Need at least | Il faut au moins |
| `chanceAtLeast` | Chance to roll {target} or more | Probabilité d'obtenir {target} ou plus |
| `randomness` | Randomness | Hasard |
| `fair` | Fair | Équitable |
| `fairHint` | Your device's cryptographic generator: nobody can predict it. | Le générateur cryptographique de votre appareil : personne ne peut le prédire. |
| `seeded` | Seeded | Avec graine |
| `seededHint` | The same seed throws the same dice, so a table can check them. | La même graine donne les mêmes dés, si bien qu'une table peut les vérifier. |
| `newSeed` | New seed | Nouvelle graine |
| `shared` | A roll somebody shared | Un lancer partagé par quelqu'un |
| `savedNowhere` | History is not being kept on this device (storage is blocked). | L'historique n'est pas conservé sur cet appareil (le stockage est bloqué). |

## Game tags

Made from `src/games/tags.ts` by `pnpm docs:make`.

| Tag id | English | French | Search words in French |
| --- | --- | --- | --- |
| `scorecard` | Scorecard | Feuille de score | fiche de score, jeu de dés à cocher |
| `push-your-luck` | Push your luck | Stop ou encore | tenter sa chance, risquer ses points |
| `matching-dice` | Matching dice | Dés identiques | faces identiques, même valeur |
| `dice-poker` | Dice poker | Poker aux dés | poker de dés, mains de poker |
| `sequence` | Sequence | Suite | suites, ordre des dés |
| `high-roll` | High roll | Résultat élevé | lancer élevé, dé le plus haut |
| `low-roll` | Low roll | Résultat bas | lancer bas, dé le plus bas |
| `parity` | Parity | Pair ou impair | parité, pair impair |
| `target-sum` | Target sum | Total cible | somme cible, total à atteindre |
| `pairs` | Pairs | Doubles | double, paires de dés |
| `bluffing` | Bluffing | Bluff | bluffer, dés cachés |
| `roll-and-keep` | Roll and keep | Lancer et garder | garder des dés, conserver des dés |
| `reroll` | Reroll | Relance | relancer, rejouer les dés |
| `move-by-roll` | Move by roll | Déplacement au dé | avancer au dé, bouger un pion |
| `roll-total` | Roll total | Total du lancer | somme des dés, additionner les dés |
| `count-successes` | Count successes | Décompte des réussites | compter les réussites, compter les succès |
| `random-choice` | Random choice | Choix au hasard | tirage au sort, choix aléatoire |
