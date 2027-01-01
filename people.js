// Real people according to Wikidata (CC0), retrieved 2027-01-01.
// name|description|died|born|place|lat|lon|fame|works
const PEOPLE=String.raw`
Ludovico Antonio Muratori|Italian priest, writer, librarian, historian and diplomat|1750-01-23|1672-10-21|Modena|44.65|10.93|30
Johann Sebastian Bach|German composer|1750-07-28|1685-03-31|Leipzig|51.34|12.37|259|The Well-Tempered Clavier|Goldberg Variations
Rachel Ruysch|Dutch artist|1750-08-12|1664-06-03|Amsterdam|52.37|4.88|38|Still Life with Flowers on a Marble Slab|Still Life with Flowers in a Glass Vase
Sylvius Leopold Weiss|German composer and lutenist|1750-10-16|1686|Dresden|51.05|13.74|28
Tomaso Albinoni|Italian composer and violinist|1751-01-17|1671-06-08|Venice|45.44|12.33|61
Julien Offray de La Mettrie|French physician and philosopher|1751-11-11|1709-12-25|Potsdam|52.4|13.06|62
Jean-Philippe de Cheseaux|Swiss astronomer|1751-11-30|1718-05-04|Paris|48.86|2.35|29
Gabriel Cramer|Genevan mathematician|1752-01-04|1704-07-31|Bagnols-sur-Cèze|44.16|4.62|41|Cramer's rule|Cramer-Castillon's problem
Joseph Butler|English bishop and philosopher|1752-06-27|1692-05-28|Bath|51.38|-2.36|34|Whole Works of Joseph Butler
Jacopo Amigoni|Italian painter|1752-08-21|1682|Madrid|40.42|-3.7|33|Peter I, Emperor of Russia
Hans Sloane|Irish botanist, doctor, and collector|1753-01-11|1660-04-16|Chelsea|51.49|-0.17|43|The Sir Hans Sloane Herbarium
Georg Wenzeslaus von Knobelsdorff|German artist|1753-09-16|1699-02-17|Berlin|52.52|13.38|30|Sanssouci|St. Hedwig's Cathedral
Christian Wolff|German philosopher|1754-04-09|1679-02-03|Halle|51.48|11.97|61
Jacopo Riccati|Italian mathematician|1754-04-15|1676-05-28|Treviso|45.67|12.25|32|Riccati equation|algebraic Riccati equation
Philippe Néricault Destouches|French playwright|1754-07-04|1680-04-09|Villiers-en-Bière|48.49|2.6|28
Henry Fielding|English novelist and dramatist|1754-10-08|1707-04-22|Lisbon|38.71|-9.14|82
Abraham de Moivre|French mathematician|1754-11-27|1667-05-26|London|51.51|-0.13|58|de Moivre's formula
Stepan Krasheninnikov|Russian scientist|1755-02-23|1711-11-11|Saint Petersburg|59.95|30.32|30
Louis de Rouvroy, duc de Saint-Simon|French writer|1755-03-02|1675-01-16|Paris|48.86|2.35|34|Saint-Simon's Mémoires
Jean-Baptiste Oudry|French painter and printmaker|1755-04-30|1686-03-17|Beauvais|49.43|2.09|28
Johann Georg Gmelin|German and Russian scientist|1755-05-20|1709-08-10|Tübingen|48.52|9.06|40
Francesco Durante|Italian composer|1755-08-13|1684-03-31|Naples|40.84|14.25|30
Johann Georg Pisendel|German composer and violinist|1755-11-25|1687-12-26|Dresden|51.05|13.74|26
Jacques Cassini|French astronomer|1756-04-15|1677-02-18|Thury-sous-Clermont|49.36|2.33|42|De la grandeur et de la figure de la terre
Bernard Le Bovier de Fontenelle|French writer and philosopher of the enlightenment|1757-01-09|1657-02-11|Paris|48.86|2.35|65|Conversations on the Plurality of Worlds|Psyché
Rosalba Carriera|Italian portrait painter and pastellist|1757-04-15|1675-10-07|Venice|45.44|12.33|40|Portrait of a boy|Portrait of a gentleman in red
Domenico Scarlatti|Italian composer, son of Alessandro Scarlatti|1757-07-23|1685-10-26|Madrid|40.42|-3.7|70|Essercizi per gravicembalo
David Hartley|British philosopher|1757-08-28|1705-07-02|Bath|51.38|-2.36|37
René Antoine Ferchault de Réaumur|French scientist|1757-10-17|1683-02-28|Saint-Julien-du-Terroux|48.48|-0.41|43
Colley Cibber|British poet laureate|1757-12-11|1671-11-16|London|51.51|-0.13|29
Jonathan Edwards|Christian preacher, philosopher, and theologian|1758-03-22|1703-10-05|Princeton|40.35|-74.66|43|Sinners in the Hands of an Angry God
Pierre Bouguer|French astronomer and mathematician|1758-08-15|1698-02-16|Paris|48.86|2.35|40|Beer–Lambert law|French Geodesic Missions
Wilhelmine of Bayreuth|Prussian princess, composer and writer|1758-10-14|1709-07-03|Bayreuth|49.95|11.58|34
George Frideric Handel|German-British Baroque composer|1759-04-14|1685-03-05|Westminster|51.5|-0.13|164|Messiah|Giulio Cesare in Egitto
Pierre-Louis Moreau de Maupertuis|French mathematician, philosopher and man of letters|1759-07-27|1698-09-28|Basel|47.56|7.59|58
Carl Heinrich Graun|German composer and singer|1759-08-08|1704-05-07|Berlin|52.52|13.38|32
Adrien Manglard|French painter and engraver|1760-08-01|1695-03-10|Rome|41.89|12.48|32
Stephen Hales|British scientist|1761-01-04|1677-09-17|Teddington|51.42|-0.33|35
Thomas Bayes|British mathematician and Presbyterian minister|1761-04-17|1702|Royal Tunbridge Wells|51.13|0.26|53|Bayes' theorem
Thomas Simpson|British mathematician|1761-05-14|1710-08-31|Market Bosworth|52.62|-1.4|29|Simpson's rule
Samuel Richardson|English writer and printer|1761-07-04|1687-08-19|London|51.51|-0.13|57
Pieter van Musschenbroek|Dutch naturalist|1761-09-19|1692-03-14|Leiden|52.16|4.49|39|Leyden jar
Tobias Mayer|German astronomer|1762-02-20|1723-02-17|Göttingen|51.53|9.94|31|reflecting circle
Nicolas Louis de Lacaille|French astronomer|1762-03-21|1713-03-15|Paris|48.86|2.35|69|Coelum Australe Stelliferum
Alexander Gottlieb Baumgarten|German philosopher|1762-05-27|1714-07-17|Frankfurt|52.34|14.55|54|Aesthetica
Dorothea Christiane Erxleben|German physician|1762-06-13|1715-11-13|Quedlinburg|51.79|11.15|37
Prosper Jolyot de Crébillon|French poet|1762-06-17|1674-01-13|Paris|48.86|2.35|32|Idoménée|Rhadamiste and Zénobie
Mary Wortley Montagu|English writer and poet|1762-08-21|1689-05-15|Westminster|51.5|-0.13|49
Pierre de Marivaux|French novelist and dramatist|1763-02-11|1688-02-04|Paris|48.86|2.35|61
Antoine François Prévost|French novelist|1763-11-25|1697-04-01|Courteuil|49.2|2.54|59
Khariton Laptev|Russian explorer|1763-12-21|1700|Velikiye Luki|56.35|30.52|26
Pietro Locatelli|Italian Baroque composer and violinist|1764-03-30|1695-09-03|Amsterdam|52.37|4.88|37
Johann Mattheson|German composer and theorist|1764-04-17|1681-09-28|Hamburg|53.55|10|32
Francesco Algarotti|Italian philosopher|1764-05-03|1712-12-11|the Province of Pisa|43.72|10.4|31
Jean-Philippe Rameau|French composer and music theorist|1764-09-12|1683-09-25|Paris|48.86|2.35|71|Les Indes galantes|Hippolyte et Aricie
William Hogarth|English painter, printmaker, pictorial satirist, social critic|1764-10-26|1697-11-10|London|51.51|-0.13|83|The Graham Children|A Rake's Progress
Christian Goldbach|German mathematician|1764-11-20|1690-03-18|Moscow|55.75|37.62|45|Goldbach's conjecture|Goldbach–Euler theorem
Edward Young|English poet|1765-04-05|1683-07-03|Welwyn|51.83|-0.21|44
Mikhail Lomonosov|Russian polymath|1765-04-15|1711-11-19|Saint Petersburg|59.95|30.32|111
Alexis Clairaut|French mathematician, astronomer, and geophysicist|1765-05-17|1713-05-13|Paris|48.86|2.35|53|symmetry of second derivatives|Clairaut's theorem
Charles André van Loo|French painter|1765-07-15|1705-02-15|Paris|48.86|2.35|27|Louis XV, King of France (1710-1774)
Axel Fredrik Cronstedt|Swedish mineralogist and chemist|1765-08-19|1722-12-23|Säter|60.35|15.75|33
Giovanni Paolo Panini|Italian painter and architect|1765-10-21|1691-06-17|Rome|41.89|12.48|37|Ancient Rome (series of 4)|Modern Rome (Set of 3)
Thomas Abbt|German philosopher, mathematician and writer|1766-11-03|1738-11-25|Bückeburg|52.26|9.05|33
Jean-Marc Nattier|French painter|1766-11-07|1685-03-17|Paris|48.86|2.35|34
Georg Philipp Telemann|German composer|1767-06-25|1681-03-24|Hamburg|53.55|10|75|Pimpinone|Tafelmusik
Giambattista Pittoni|Italian Old Master painter|1767-11-06|1687-06-06|Venice|45.44|12.33|30|Bacchus and Ariadne
Hermann Samuel Reimarus|German philosopher|1768-03-01|1694-12-22|Hamburg|53.55|10|28
Nicola Porpora|Italian composer|1768-03-03|1686-08-17|Naples|40.84|14.25|35
Laurence Sterne|Anglo-Irish novelist and Anglican cleric|1768-03-18|1713-11-24|London|51.51|-0.13|80
Giovanni Antonio Canal|Italian painter of landscapes|1768-04-20|1697-10-18|Venice|45.44|12.33|72|View of the Grand Canal
Georg Brandt|Swedish chemist and mineralogist|1768-04-29|1694-07-21|Stockholm|59.33|18.07|31
Joseph-Nicolas Delisle|French astronomer|1768-09-11|1688-04-04|Paris|48.86|2.35|32|Delisle scale
Hakuin Ekaku|Japanese Zen Buddhist master|1769-01-18|1685-01-19|Hara|35.96|138.22|27
Christian Fürchtegott Gellert|German poet|1769-12-13|1715-07-04|Leipzig|51.34|12.37|41|Die Ehre Gottes aus der Natur|Dies ist der Tag, den Gott gemacht
Giuseppe Tartini|Italian composer and violinist|1770-02-26|1692-04-08|Padua|45.41|11.87|56|Violin Sonata in G minor
Giovanni Battista Tiepolo|Italian painter|1770-03-27|1696-03-05|Madrid|40.42|-3.7|67
Jean-Antoine Nollet|French clergyman and physicist|1770-04-24|1700-12-19|Paris|48.86|2.35|26
François Boucher|French painter|1770-05-30|1703-09-29|Paris|48.86|2.35|60|Blond Odalisque|The Birth of Venus
James Stirling|Scottish mathematician|1770-12-05|1692-05-11|Edinburgh|55.95|-3.19|29|Stirling's approximation|Stirling number
Louis-Michel van Loo|French painter|1771-03-20|1707-03-02|Paris|48.86|2.35|29|The Family of Philip V
Francesco Bartolomeo Rastrelli|Italian architect|1771-05-10|1700|Saint Petersburg|59.95|30.32|51|Moscow|Saint Petersburg
Thomas Gray|English poet and classical scholar|1771-07-30|1716-12-26|Cambridge|52.21|0.12|55
Philip Miller|British botanist|1771-12-18|1691|Chelsea|51.49|-0.17|43
Claude Adrien Helvétius|French philosopher|1771-12-26|1715-01-26|Paris|48.86|2.35|77
Henri Pitot|French hydraulic engineer|1771-12-27|1695-05-03|Aramon|43.89|4.68|28|pitot tube|Pitot theorem
Charles Pinot Duclos|French writer|1772-03-26|1704-02-12|Paris|48.86|2.35|31
Emmanuel Swedenborg|Swedish 18th century scientist and theologian|1772-03-29|1688-02-08|London|51.51|-0.13|88|Heaven and Hell|Arcana Cœlestia
Marc-Joseph Marion du Fresne|French explorer and cartographer|1772-06-12|1724-05-22|Bay of Islands|-35.2|174.17|26
Louis-Claude Daquin|French composer|1772-06-15|1694-07-04|Paris|48.86|2.35|29
Luigi Vanvitelli|Italian architect|1773-03-01|1700-05-12|Caserta|41.07|14.33|29|Royal Palace of Caserta|Santa Maria degli Angeli e dei Martiri
Johann Joachim Quantz|German flutist, flute maker and composer|1773-07-12|1697-01-30|Potsdam|52.4|13.06|37
Charles Marie de La Condamine|French explorer, geographer, and mathematician|1774-02-04|1701-01-28|Paris|48.86|2.35|39|French Geodesic Missions
Oliver Goldsmith|Anglo-Irish writer, poet, and physician|1774-04-04|1728-11-10|London|51.51|-0.13|84|The Vicar of Wakefield|She Stoops to Conquer
Niccolò Jommelli|Italian composer|1774-08-25|1714-09-10|Naples|40.84|14.25|28|Il trionfo di Clelia
Giovanni Battista Sammartini|Italian composer|1775-01-15|1700|Milan|45.47|9.19|36
Philipp Ludwig Statius Müller|German zoologist|1776-01-05|1725-04-25|Erlangen|49.59|11.01|27
Jeanne Julie Éléonore de Lespinasse|French writer and salon host|1776-05-23|1732-11-09|Paris|48.86|2.35|30
David Hume|Scottish philosopher, economist, and historian|1776-08-25|1711-05-07|Edinburgh|55.95|-3.19|159|A Treatise of Human Nature
Jeanne Marie Leprince de Beaumont|French author|1776-12-06|1711-04-26|Avallon|47.49|3.91|38|La Belle et la Bête|Magazin des enfans
Maksym Berezovsky|Ukrainian composer|1777-04-02|1745-10-27|Saint Petersburg|59.95|30.32|28|Demofonte
Claude Prosper Jolyot de Crébillon|French writer|1777-04-12|1707-02-13|Paris|48.86|2.35|27
Charles de Brosses|French writer|1777-05-07|1709-12-07|Paris|48.86|2.35|27|Château de Bressey-sur-Tille
Johann Christian Polycarp Erxleben|German scientist|1777-08-19|1744-06-22|Göttingen|51.53|9.94|35
Alexander Sumarokov|Russian poet, playwright|1777-10-12|1717-11-25|Moscow|55.75|37.62|33
Albrecht von Haller|Swiss anatomist, physiologist, naturalist and poet|1777-12-12|1708-10-16|Bern|46.95|7.45|43
Carl Linnaeus|Swedish botanist, physician, and zoologist|1778-01-10|1707-05-23|Linnaeus Hammarby|59.82|17.78|216|Systema Naturae|Species Plantarum
Laura Bassi|Italian physicist|1778-02-20|1711-10-29|Bologna|44.49|11.34|58|On air compression
Thomas Arne|British composer|1778-03-05|1710-03-12|London|51.51|-0.13|38|Comus
Voltaire|French writer, historian and philosopher|1778-05-30|1694-11-21|Paris|48.86|2.35|259|Candide|Zadig or Destiny
Jean-Jacques Rousseau|Genevan philosopher, writer, and composer|1778-07-02|1712-06-28|Ermenonville|49.13|2.7|237|The Social Contract|Emile, or On Education
Giovanni Battista Piranesi|Italian painter|1778-11-09|1720-10-04|Rome|41.89|12.48|46
David Garrick|British actor, playwright, theatre manager and producer|1779-01-20|1717-02-19|London|51.51|-0.13|52
William Boyce|English composer and organist|1779-02-07|1711-09-11|Kensington|51.5|-0.19|30|Cathedral Music|Symphonies, Op. 2
James Cook|British explorer, cartographer and naval officer|1779-02-14|1728-10-27|Kealakekua Bay|19.48|-155.93|186
Anton Raphael Mengs|German-Bohemian painter active in Dresden, Rome and Madrid|1779-06-29|1728-03-22|Rome|41.89|12.48|50|Zeus kisses Ganymede
Jean-Baptiste-Siméon Chardin|Painter from France|1779-12-06|1699-11-02|Paris|48.86|2.35|51|The Ray|Le Buffet
Étienne Bonnot de Condillac|French academic|1780-08-03|1714-09-30|Lailly-en-Val|47.77|1.69|55
Jacques-Germain Soufflot|French architect|1780-08-29|1713-07-22|Paris|48.86|2.35|29|Panthéon|Hôtel-Dieu de Lyon
Bernardo Bellotto|Italian artist|1780-11-17|1722-05-20|Warsaw|52.23|21.01|46|Venice: The Grand Canal facing Santa Croce
Josef Mysliveček|Czech composer|1781-02-04|1737-03-09|Rome|41.89|12.48|30|Il Bellerofonte|Antigona
Johann Christian Bach|German composer|1782-01-01|1735-09-05|London|51.51|-0.13|66|Lucio Sila
Ange-Jacques Gabriel|French architect|1782-01-04|1698-10-23|Paris|48.86|2.35|33|place de la Concorde|Château de Compiègne
Daniel Bernoulli|Swiss mathematician and physicist|1782-03-17|1700-02-08|Basel|47.56|7.59|89|Bernoulli's principle|St. Petersburg paradox
Pietro Metastasio|Italian poet and librettist|1782-04-12|1698-01-03|Vienna|48.21|16.37|62
Daniel Solander|Swedish botanist|1782-05-13|1733-02-19|London|51.51|-0.13|29
Andreas Sigismund Marggraf|German chemist|1782-08-07|1709-03-03|Berlin|52.52|13.38|30
Leonhard Euler|Swiss mathematician, physicist, and engineer|1783-09-18|1707-04-15|Saint Petersburg|59.95|30.32|192|gamma function|Euler's formula
Étienne Bézout|French mathematician|1783-09-27|1730-03-31|Avon|48.41|2.73|38|Bézout's identity|Bézout's theorem
Jean Le Rond d'Alembert|French mathematician, mechanician, physicist, philosopher and music theorist|1783-10-29|1717-11-16|Paris|48.86|2.35|116|Encyclopédie|ratio test
Carl Linnaeus the Younger|Swedish naturalist|1783-11-01|1741-01-20|Uppsala|59.87|17.63|31
Johann Adolf Hasse|German composer, singer and teacher|1783-12-16|1699-03-15|Venice|45.44|12.33|38|Artemisia
Antonio Soler|Spanish composer|1783-12-20|1729-12-03|San Lorenzo de El Escorial|40.59|-4.14|56
Yosa Buson|Poet and painter from Japan|1784-01-17|1716|Heian-kyō|35|135.77|49|Snowclad Houses in the Night|Ten Pleasures
Wilhelm Friedemann Bach|German composer, organist, harpsichordist|1784-07-01|1710-11-22|Berlin|52.52|13.38|49
Torbern Bergman|Swedish chemist|1784-07-08|1735-03-20|Motala|58.54|15.04|33
Denis Diderot|French Enlightenment philosopher writer and encyclopædist|1784-07-31|1713-10-05|Paris|48.86|2.35|150|Encyclopédie|Jacques the Fatalist
Phillis Wheatley|First African-American poet|1784-12-05|1753-05-08|Boston|42.36|-71.06|52
Samuel Johnson|English writer and lexicographer|1784-12-13|1709-09-18|London|51.51|-0.13|135|A Dictionary of the English Language
Baldassare Galuppi|Italian composer|1785-01-03|1706-10-18|Venice|45.44|12.33|43
Pietro Longhi|Italian painter|1785-05-08|1701-11-05|Venice|45.44|12.33|32|The Rhinoceros|Presentation
Jean-Baptiste Pigalle|French sculptor|1785-08-21|1714-01-26|Paris|48.86|2.35|29|Mercury|Voltaire Naked
Moses Mendelssohn|German-Jewish philosopher and theologian|1786-01-04|1729-09-06|Berlin|52.52|13.38|63|Jerusalem|Netivot Hashalom
John Goodricke|Dutch astronomer|1786-04-20|1764-09-17|York|53.95|-1.08|37
Eva Ekeblad|Swedish scientist|1786-05-15|1724-07-10|Lidköping|58.5|13.15|42
Carl Wilhelm Scheele|Swedish German chemist who discovered oxygen|1786-05-21|1742-12-09|Köping|59.51|15.99|79
Antonio Sacchini|Italian composer|1786-10-06|1730-06-14|Paris|48.86|2.35|29|Dardanus
Gaspar de Portolà|Spanish explorer of California|1786-10-10|1716-01-01|Lleida|41.62|0.63|56
Pompeo Batoni|Italian painter|1787-02-04|1708-01-25|Rome|41.89|12.48|34|The Ecstasy of St Catherine|Charles Joseph Crowle
Ruđer Josip Bošković|Croat physicist|1787-02-13|1711-05-18|Milan|45.47|9.19|57|De continuitatis lege
Leopold Mozart|German composer|1787-05-28|1719-11-14|Salzburg|47.8|13.04|67|Jagdsinfonie
Carl Friedrich Abel|German composer|1787-06-20|1723-12-22|London|51.51|-0.13|39
Johann Karl August Musäus|German writer|1787-10-28|1735-03-29|Weimar|50.98|11.33|26
Christoph Willibald von Gluck|Opera composer|1787-11-15|1714-07-02|Vienna|48.21|16.37|82|Orfeo ed Euridice|Alceste
Georges-Louis Leclerc, Comte de Buffon|French natural historian|1788-04-15|1707-09-07|Paris|48.86|2.35|91|Buffon's needle|Histoire naturelle
Giovanni Antonio Scopoli|Tyrolean physician and naturalist|1788-05-08|1723-06-03|Pavia|45.19|9.15|49
Johann Georg Hamann|German philosopher|1788-06-21|1730-08-27|Münster|51.96|7.63|45
Thomas Gainsborough|English portrait and landscape painter|1788-08-02|1727-05-14|London|51.51|-0.13|72|Mr and Mrs Andrews|Sarah Rowlls Chad
Carl Philipp Emanuel Bach|German composer|1788-12-14|1714-03-08|Hamburg|53.55|10|73|Die Auferstehung und Himmelfahrt Jesu
Jean-François de La Pérouse|French Navy officer and explorer|1788-12-31|1741-08-23|Vanikoro|-11.62|166.97|51
Baron d'Holbach|German-born French philosopher|1789-01-21|1723-12-08|Paris|48.86|2.35|82
John Cleland|British writer|1789-01-23|1709-09-24|London|51.51|-0.13|36
Jean-Étienne Liotard|Genevan painter|1789-06-12|1702-12-22|Geneva|46.2|6.15|33|The Chocolate Girl
Joseph Vernet|French painter and engraver from Avignon|1789-12-03|1714-08-14|Paris|48.86|2.35|39|The Cascade at Tivoli
William Cullen|Scottish physician, chemist and agriculturalist|1790-02-05|1710-04-15|Edinburgh|55.95|-3.19|29
Adam Smith|Scottish moral philosopher and political economist|1790-07-17|1723|Edinburgh|55.95|-3.19|227|The Wealth of Nations|The Theory of Moral Sentiments
Étienne Maurice Falconet|French sculptor|1791-01-24|1716-12-01|Paris|48.86|2.35|35|Bronze Horseman|Pygmalion and Galatea
Joseph Gaertner|German botanist|1791-07-14|1732-03-12|Tübingen|48.52|9.06|27
Christian Friedrich Daniel Schubart|German poet|1791-10-10|1739-03-24|Stuttgart|48.78|9.18|27
Wolfgang Amadeus Mozart|Austrian composer of the Classical period|1791-12-05|1756-01-27|Vienna|48.21|16.37|275|The Magic Flute|Don Giovanni
Joshua Reynolds|English painter|1792-02-23|1723-07-16|London|51.51|-0.13|70|Captain Arthur Blake
Robert Adam|British neoclassical architect|1792-03-03|1728-07-03|London|51.51|-0.13|47|Pulteney Bridge|Harewood House
Jakob Michael Reinhold Lenz|German writer of Baltic German origin|1792-06-15|1751-01-12|Moscow|55.75|37.62|34
John Smeaton|English engineer|1792-10-28|1724-06-08|Leeds|53.8|-1.54|32|Coldstream Bridge
Denis Fonvizin|Russian writer|1792-12-12|1745-04-14|Saint Petersburg|59.95|30.32|57|The Minor
Francesco Guardi|Italian painter|1793-01-01|1712-10-05|Cannaregio|45.45|12.33|42|The Parlor of the Nuns at San Zaccaria
William Aiton|British botanist|1793-02-02|1731|Richmond|51.46|-0.3|34
Carlo Goldoni|Italian playwright|1793-02-06|1707-02-25|Paris|48.87|2.34|95|Il servitore di due padroni|The Mistress of the Inn
Charles Bonnet|Genevan philosopher and naturalist|1793-05-20|1720-03-13|Geneva|46.2|6.15|39
Alexander Roslin|Swedish painter|1793-07-05|1718-07-15|Paris|48.86|2.35|32|The Lady with the Veil
John Hunter|Scottish surgeon|1793-10-16|1728-02-13|London|51.51|-0.13|33
Jean-Antoine-Nicolas de Caritat de Condorcet|French philosopher, mathematician, and political scientist|1794-03-29|1743-09-17|Bourg-la-Reine|48.78|2.32|71|voting paradox (Condorcet)|Condorcet method
Nicolas Chamfort|French journalist and moralistic author|1794-04-13|1740-04-06|Paris|48.86|2.35|68
Antoine Lavoisier|French nobleman and chemist|1794-05-08|1743-08-26|place de la Concorde|48.87|2.32|129|conservation of mass|Traité Élémentaire de Chimie
André Chénier|French poet|1794-07-25|1762-10-30|Paris|48.86|2.35|67
Hryhorii Skovoroda|Ukrainian philosopher|1794-11-09|1722-12-03|Skovorodynivka|50.16|35.77|58
Cesare Beccaria|Jurist, philosopher and politician from Italy|1794-11-20|1738-03-15|Milan|45.47|9.19|63|On Crimes and Punishments
Samuel Wallis|British naval explorer|1795-01-21|1728-04-23|London|51.51|-0.13|35
Johann Christoph Friedrich Bach|German musician and composer|1795-01-26|1732-06-21|Bückeburg|52.26|9.05|39
Carl Michael Bellman|Swedish poet, songwriter and composer|1795-02-11|1740-02-04|Stockholm City|59.33|18.07|40|Fredman's Epistles|Fredman's Songs
James Boswell|Scottish lawyer, diarist and author|1795-05-19|1740-10-29|London|51.51|-0.13|49|The Life of Samuel Johnson
François-André Danican Philidor|French composer and chess player|1795-08-31|1726-09-07|London|51.51|-0.13|55|Tom Jones|Analysis of the game of chess
Sayat-Nova|Armenian musician and poet|1795-09-22|1712-06-14|Haghpat|41.09|44.71|48
Alexandre-Théophile Vandermonde|French mathematician|1796-01-01|1735-02-28|Paris|48.86|2.35|28|knight's tour|Vandermonde matrix
Guillaume Thomas François Raynal|French writer|1796-03-06|1713-04-12|Chaillot|48.87|2.29|31
Adolph Freiherr Knigge|German writer and leading Illuminati member|1796-05-06|1752-10-16|Bremen|53.08|8.81|35
Robert Burns|Scottish poet and lyricist|1796-07-21|1759-01-25|Dumfries|55.07|-3.62|124|Auld Lang Syne|Scots Wha Hae
Thomas Reid|Scottish philosopher|1796-10-07|1710-04-26|Glasgow|55.86|-4.25|45
Johann Daniel Titius|German astronomer|1796-12-11|1729-01-02|Lutherstadt Wittenberg|51.87|12.65|33
Yuan Mei|Chinese poet of the Qing dynasty|1797-01-03|1716-03-25|Nanjing|32.06|118.78|34
Yves Joseph de Kerguelen-Trémarec|French Navy officer of the 18th century|1797-03-03|1734-02-13|Paris|48.86|2.35|27
James Hutton|Scottish geologist, physician, chemical manufacturer, naturalist|1797-03-26|1726-06-14|Edinburgh|55.95|-3.19|63
Olaudah Equiano|Black British abolitionist and writer|1797-03-31|1745|London|51.51|-0.13|43
Joseph Wright of Derby|British painter|1797-08-29|1734-09-03|Derby|52.92|-1.48|44|Virgil's Tomb|The Captive King
Mary Wollstonecraft|English writer and intellectual|1797-09-10|1759-04-27|Somers Town|51.53|-0.13|132|A Vindication of the Rights of Woman
Christian Gottlob Neefe|German composer and conductor|1798-01-26|1748-02-05|Dessau|51.83|12.25|28
Wilhelm Heinrich Wackenroder|German writer|1798-02-13|1773-07-13|Berlin|52.52|13.38|27
George Vancouver|English naval explorer|1798-05-12|1757-06-22|London|51.51|-0.13|59
Rigas Velestinlis|Greek philosopher|1798-06-24|1757|Belgrade|44.82|20.46|42|Thourios
Luigi Galvani|Italian physician, physicist, and philosopher|1798-12-04|1737-09-09|Bologna|44.49|11.34|80
Johann Reinhold Forster|German naturalist|1798-12-09|1729-10-22|Halle|51.48|11.97|40
Maria Gaetana Agnesi|Italian mathematician and philanthropist|1799-01-09|1718-05-16|Milan|45.47|9.19|80|witch of Agnesi
Horace Bénédict de Saussure|Genevan scientist|1799-01-22|1740-02-17|Geneva|46.2|6.15|45
Georg Christoph Lichtenberg|German scientist and satirist|1799-02-24|1742-07-01|Göttingen|51.53|9.94|83
Pierre-Augustin de Beaumarchais|French playwright, diplomat and polymath|1799-05-18|1732-01-24|Paris|48.86|2.37|97|The Marriage of Figaro|The Barber of Seville
Joseph Black|Scottish physicist and chemist|1799-12-06|1728-04-16|Edinburgh|55.95|-3.19|63|latent heat|caloric theory
Jean-François Marmontel|French historian and writer, a member of the Encyclopediste movement|1799-12-31|1723-07-11|Saint-Aubin-sur-Gaillon|49.15|1.33|43
William Cowper|English poet and hymnodist|1800-04-25|1731-11-26|Dereham|52.68|0.94|59
Niccolò Piccinni|Italian composer|1800-05-07|1728-01-16|Passy|48.86|2.28|35
Abraham Gotthelf Kästner|German mathematician|1800-06-20|1719-09-27|Göttingen|51.53|9.94|29
Lorenzo Mascheroni|Italian mathematician and poet|1800-07-14|1750-05-13|Paris|48.86|2.35|30|Euler–Mascheroni constant|Mohr–Mascheroni theorem
Johann Hermann|French physician, zoologist and botanist|1800-10-08|1738-12-31|Strasbourg|48.57|7.75|29
Salomon Maimon|Lithuanian Jewish philosopher|1800-11-22|1754|Zebrzydowa|51.23|15.39|28
Johann Kaspar Lavater|Swiss poet|1801-01-02|1741-11-15|Zurich|47.37|8.54|52
Domenico Cimarosa|Italian opera composer of the Neapolitan school|1801-01-11|1749-12-17|Venice|45.44|12.33|49|Il matrimonio segreto
Novalis|German poet and writer|1801-03-25|1772-05-02|Weißenfels|51.2|11.97|115|Heinrich von Ofterdingen|Hymns to the Night
Antoine de Rivarol|French writer|1801-04-11|1753-06-26|Berlin|52.52|13.38|42|The Universality of the French Language
Motoori Norinaga|Japanese scholar and philosopher|1801-10-05|1730-06-21|Matsusaka|34.58|136.53|32|Kojiki-den|Shibun Yōryō
Carl Stamitz|German composer of partial Czech ancestry|1801-11-09|1745-05-07|Jena|50.93|11.59|31
Erasmus Darwin|English physician|1802-04-18|1731-12-12|Breadsall|52.96|-1.44|55
Xavier Bichat|French anatomist and pathologist|1802-07-22|1771-11-14|Paris|48.86|2.35|49
Alexander Radishchev|18th century Russian author and social critic|1802-09-24|1749-08-31|Saint Petersburg|59.95|30.32|56|Journey from St. Petersburg to Moscow
August Batsch|German naturalist|1802-09-29|1761-10-28|Jena|50.93|11.59|28
George Romney|English painter|1802-11-15|1734-12-26|Kendal|54.33|-2.75|32|Wilson Gale-Braddyll
Jens Juel|Danish painter|1802-12-27|1745-05-12|Copenhagen|55.68|12.57|30|Johan Tobias Sergel, the Swedish sculptor
Friedrich Gottlieb Klopstock|German poet, writer and linguist|1803-03-14|1724-07-02|Hamburg|53.55|10|66|Der Messias|Die Frühlingsfeier
Adélaïde Labille-Guiard|French painter and miniaturist|1803-04-24|1749-04-11|Paris|48.86|2.35|39|Self-Portrait with Two Pupils|Madame de Selve faisant de la musique
Nicolas Baudin|French explorer|1803-09-16|1754-02-17|Mauritius Island|-20.3|57.58|29
Franz Xaver Süssmayr|Austrian composer and conductor|1803-09-17|1766|Vienna|48.21|16.37|32
Vittorio Alfieri|Italian noble, dramatist and poet|1803-10-08|1749-01-16|Florence|43.77|11.25|62|Saul|Antigone
Johann Gottfried Herder|German philosopher, theologian, poet|1803-12-18|1744-08-25|Weimar|50.98|11.33|102|Stimmen der Völker in Liedern|Treatise on the Origin of Language
Joseph Priestley|English chemist, theologian, educator, and political theorist|1804-02-06|1733-03-24|Northumberland|40.89|-76.8|93
Immanuel Kant|German philosopher|1804-02-12|1724-04-22|Königsberg|54.71|20.51|257|Critique of Pure Reason|Critique of Practical Reason
Antonio José Cavanilles|Spanish botanist|1804-05-05|1745-01-16|Madrid|40.42|-3.7|54
Pierre Méchain|French mathematician and astronomer|1804-09-20|1744-08-16|Castellón de la Plana|39.99|-0.04|43|Arc measurement of Delambre and Méchain
Nicolas-Joseph Cugnot|French inventor|1804-10-02|1725-02-26|Paris|48.86|2.35|44
Johann Friedrich Gmelin|German naturalist|1804-11-01|1748-08-08|Göttingen|51.53|9.94|51
Claude Chappe|French inventor|1805-01-23|1763-12-25|Paris|48.86|2.35|36
Josephus Nicolaus Laurenti|Austrian naturalist|1805-02-17|1735-12-04|Vienna|48.21|16.37|32
Jean-Baptiste Greuze|French painter|1805-03-21|1725-08-21|Paris|48.86|2.35|37|Broken Eggs|The Broken Pitcher
Friedrich Schiller|German playwright, poet, philosopher and historian|1805-05-09|1759-11-10|Weimar|50.98|11.33|184|The Robbers|Don Carlos
Luigi Boccherini|Italian composer and cellist|1805-05-28|1743-02-19|Madrid|40.42|-3.7|56|String Quintet in E major|Symphony Op. 12 No. 4 (Boccherini)
Isabelle de Charrière|Dutch French-language writer and composer|1805-12-27|1740-10-20|Colombier|46.97|6.87|98
Carlo Gozzi|Italian playwright|1806-04-04|1720-12-13|Venice|45.44|12.33|46
Mathurin Jacques Brisson|French zoologist and natural philosopher|1806-06-23|1723-04-30|Paris|48.86|2.35|43
Jean-Honoré Fragonard|French painter|1806-08-22|1732-04-05|Paris|48.87|2.34|59|The Swing|A Young Girl Reading
Charles-Augustin de Coulomb|French physicist|1806-08-23|1736-06-14|Paris|48.86|2.35|101|Coulomb's law|Coulomb's constant
Johann Christoph Adelung|German philologist, linguist|1806-09-10|1732-08-08|Dresden|51.05|13.74|44
Kitagawa Utamaro|Japanese woodblock print artist|1806-10-31|1754|Edo|35.68|139.77|51|Three Beauties of the Present Day|Moonlight Revelry at Dozo Sagami
Sophie von La Roche|German novelist, editor|1807-02-18|1731-12-06|Offenbach am Main|50.1|8.77|28
Jérôme Lalande|French astronomer|1807-04-04|1732-07-11|Paris|48.86|2.35|53|Connaissance des temps
Jeremias Benjamin Richter|German chemist|1807-05-04|1762-03-10|Berlin|52.52|13.38|28
Jeanne Baret|French explorer, naturalist and botanist|1807-08-05|1740-07-27|Saint-Aulaye|44.83|0.13|44
Angelica Kauffmann|Swiss artist|1807-11-05|1741-10-30|Rome|41.89|12.48|55|Portrait of Winckelmann|Portrait of David Garrick
John Newton|Anglican clergyman, slave trader and abolitionist|1807-12-21|1725-08-04|London|51.51|-0.13|45
Johan Christian Fabricius|Danish zoologist|1808-03-03|1745-01-07|Kiel|54.32|10.14|46
Hubert Robert|French painter|1808-04-15|1733-05-22|Paris|48.86|2.35|31
Alexander Dalrymple|British geographer|1808-06-19|1737-07-24|London|51.51|-0.13|28
Friedrich Kasimir Medikus|German physician and botanist|1808-07-15|1736-01-06|Mannheim|49.49|8.47|26
Johann Georg Albrechtsberger|Austrian music educator, composer and organist|1809-03-07|1736-02-03|Vienna|48.21|16.37|30
Jean-Pierre Blanchard|French inventor and aviation pioneer|1809-03-07|1753-07-04|Paris|48.86|2.35|28
Joseph Haydn|Austrian composer|1809-05-31|1732-03-31|Vienna|48.21|16.37|161|Deutschlandlied|Symphony No. 100
Thomas Paine|American Founding Father, philosopher, and political activist|1809-06-08|1737-02-09|Greenwich Village|40.73|-74|137|Common Sense|The Age of Reason
Meriwether Lewis|American explorer|1809-10-11|1774-08-18|Hickman County|35.8|-87.47|44
Antoine François, comte de Fourcroy|French chemist|1809-12-16|1755-06-15|Paris|48.86|2.35|33
Yekaterina Dashkova|Russian author and woman of letters|1810-01-16|1743-03-28|Moscow|55.75|37.62|35
Johann Wilhelm Ritter|German chemist, physicist and philosopher|1810-01-23|1776-12-16|Munich|48.14|11.57|38
Charles Brockden Brown|American novelist, historian and editor|1810-02-22|1771-01-17|Philadelphia|39.95|-75.16|33
Henry Cavendish|English natural philosopher, and scientist|1810-02-24|1731-10-10|London|51.51|-0.13|90
Jean-Georges Noverre|French dancer|1810-10-19|1727-04-29|Saint-Germain-en-Laye|48.9|2.09|33|Letters on Dancing and Ballets
Philipp Otto Runge|German artist|1810-12-02|1777-07-23|Hamburg|53.55|10|42|The Hülsenbeck children|The Morning
Dositej Obradović|Serbian writer|1811-04-07|1742-02-17|Belgrade|44.82|20.46|45
Peter Simon Pallas|German zoologist and botanist|1811-09-08|1741-09-22|Berlin|52.52|13.38|66
Heinrich von Kleist|German poet, dramatist, novelist and short story writer|1811-11-21|1777-10-18|Steglitz-Zehlendorf|52.43|13.25|87|The Broken Jug|The Marquise of O
Jan Ladislav Dussek|Czech composer and pianist|1812-03-20|1760-02-12|Saint-Germain-en-Laye|48.9|2.09|28
Carl Ludwig Willdenow|German botanist|1812-07-10|1765-08-22|Berlin|52.52|13.38|40|Historia Amaranthorum|Florae Berolinensis prodromus
Emanuel Schikaneder|German actor and singer|1812-09-21|1751-09-01|Vienna|48.21|16.37|34
Sacagawea|Shoshone explorer on the Lewis and Clark Expedition|1812-12-12|1788-05-16|North Dakota|47.5|-100.5|52
Joseph-Louis Lagrange|Italian-born French mathematician and astronomer|1813-04-10|1736-01-25|Paris|48.86|2.35|104|Mécanique analytique
Anton Graff|Swiss portrait artist|1813-06-22|1736-11-18|Dresden|51.05|13.74|35|Self-portrait with green eyeshade
George Shaw|English botanist and zoologist|1813-07-22|1751-12-10|London|51.51|-0.13|42
Theodor Körner|German poet|1813-08-26|1791-09-23|Gadebusch|53.7|11.12|35
André Grétry|Composer from present-day Belgium|1813-09-24|1741-02-08|Montmorency|48.99|2.32|41|Richard Coeur-de-lion|Andromaque
Antoine-Augustin Parmentier|French agronomist, naturalist, nutritionist, and hygienist|1813-12-17|1737-08-12|Paris|48.86|2.35|36
Jacques-Henri Bernardin de Saint-Pierre|Writer and botanist from France|1814-01-21|1737-01-19|Éragny-sur-Oise|49.02|2.09|57|Paul et Virginie
Johann Gottlieb Fichte|German philosopher|1814-01-27|1762-05-19|Berlin|52.52|13.38|114
Joseph-Ignace Guillotin|French physician|1814-03-26|1738-05-28|Paris|48.87|2.32|47
Charles Burney|English music historian|1814-04-12|1726-04-07|Chelsea|51.49|-0.17|27
Aleijadinho|Colonial Brazil-born sculptor and architect|1814-11-18|1730-08-29|Ouro Preto|-20.39|-43.5|29
Emma Hamilton|English model and performer|1815-01-15|1765-04-26|Calais|50.95|1.86|38
Smithson Tennant|British chemist|1815-02-22|1761-11-30|Boulogne-sur-Mer|50.73|1.62|35
Robert Fulton|American engineer and inventor|1815-02-24|1765-11-14|New York|40.71|-74.01|72
Franz Anton Mesmer|German physician|1815-03-05|1734-05-23|Meersburg|47.7|9.27|53
William Roxburgh|British surgeon and botanist|1815-04-10|1751-06-29|Edinburgh|55.95|-3.19|28
Carsten Niebuhr|German mathematician, botanist, cartographer and explorer in Danish service|1815-04-26|1733-03-17|Meldorf|54.08|9.07|36
Giovanni Paisiello|Italian composer of the Classical era|1816-06-05|1740-05-09|Naples|40.84|14.25|48|Nina
Dorothea Jordan|Anglo-Irish actress|1816-07-05|1761-11-22|Saint-Cloud|48.85|2.22|27
Gavrila Derzhavin|Russian poet|1816-07-20|1743-07-14|Veliky Novgorod|58.52|31.28|74
François-André Vincent|French painter|1816-08-04|1746-12-30|Paris|48.85|2.33|26|The Ploughing Lesson
Martin Heinrich Klaproth|German chemist|1817-01-01|1743-12-01|Berlin|52.52|13.38|49
Charles Messier|18th- and French astronomer|1817-04-12|1730-06-26|Paris|48.86|2.35|77|Messier object|Lexell's Comet
Germaine de Staël|Genevan-French author|1817-07-14|1766-04-22|Paris|48.86|2.35|92|Corinne ou l'Italie|On Germany
Jane Austen|English novelist|1817-07-18|1775-12-16|Winchester|51.06|-1.31|207|Pride and Prejudice|Sense and Sensibility
Johann Ludwig Burckhardt|Swiss traveller and writer|1817-10-15|1784-11-24|Cairo|30.04|31.24|43
Nicolás Joseph Jacquin|Dutch-Austrian chemist and botanist|1817-10-24|1727-02-16|Vienna|48.21|16.37|41
Marcello Bacciarelli|Polish-Italian painter|1818-01-05|1731-02-16|Warsaw|52.23|21.01|32
Caspar Wessel|Danish–Norwegian mathematician and cartographer|1818-03-25|1745-06-08|Copenhagen|55.68|12.57|31
Matthew Gregory Lewis|English novelist and dramatist|1818-05-14|1775-07-09|Atlantic Ocean|0|-30|44|The Monk
Gaspard Monge|French mathematician, inventor of descriptive geometry|1818-07-28|1746-05-09|Paris|48.86|2.35|60|Monge's theorem|Geometrie descriptive
Heinrich Füger|German painter|1818-11-05|1751-12-08|Vienna|48.21|16.37|26|Josefsplatz
Johan Gottlieb Gahn|Swedish chemist|1818-12-08|1745-08-19|Falun|60.6|15.63|33
Friedrich Heinrich Jacobi|German philosopher|1819-03-10|1743-01-25|Munich|48.14|11.57|43
August von Kotzebue|German dramatist and writer|1819-03-23|1761-05-03|Mannheim|49.49|8.47|48|Menschenhass und Reue|Das merkwürdigste Jahr meines Lebens
Mary Moser|British artist|1819-05-02|1744-10-27|London|51.51|-0.13|27
Erik Acharius|Swedish botanist|1819-08-14|1757-10-18|Vadstena|58.45|14.89|37
James Watt|British engineer|1819-08-25|1736-01-19|Birmingham|52.48|-1.9|162
Daniel Rutherford|British physician, chemist, botanist and physicist|1819-11-15|1749-11-03|Edinburgh|55.95|-3.19|46
Benjamin West|American-born British painter|1820-03-11|1738-11-10|London|51.51|-0.13|35|The Death of General Wolfe
Alexander Mackenzie|Scottish explorer and fur trader|1820-03-12|1764|Dunkeld|56.57|-3.59|39
Arthur Young|English writer|1820-04-12|1741-09-11|London|51.51|-0.13|31
Joseph Banks|English naturalist, botanist and patron of the natural sciences|1820-06-19|1743-02-13|Isleworth|51.47|-0.34|54
Anders Sparrman|Swedish naturalist|1820-08-09|1748-02-16|Stockholm|59.33|18.05|28
Nguyễn Du|Vietnamese poet|1820-08-10|1766-01-03|Huế|16.46|107.58|37|The Tale of Kieu
John Keats|English Romantic poet|1821-02-23|1795-10-31|Rome|41.89|12.48|146
Franz Karl Achard|German chemist|1821-04-20|1753-01-28|Wołów|51.34|16.64|33
Louis Claude Richard|French botanist|1821-06-06|1754-09-19|Paris|48.86|2.35|28
John William Polidori|English writer and physician|1821-08-24|1795-09-07|London|51.51|-0.13|38|The Vampyre
Heinrich Kuhl|German naturalist and zoologist|1821-09-14|1797-09-17|Bogor|-6.6|106.8|28
Paolo Ruffini|Italian mathematician and physician|1822-05-10|1765-09-22|Modena|44.65|10.93|38|Abel–Ruffini theorem|Ruffini's rule
Percy Bysshe Shelley|British Romantic poet|1822-07-08|1792-08-04|Gulf of La Spezia|44.06|9.88|144|Ozymandias|Prometheus Unbound
Jean-Baptiste Joseph Delambre|French mathematician and astronomer|1822-08-19|1749-09-19|Paris|48.86|2.35|41|Arc measurement of Delambre and Méchain
William Herschel|German-born British astronomer and composer|1822-08-25|1738-11-15|Slough|51.51|-0.59|114|infrared radiation|Herschel wedge
Antonio Canova|Italian Neoclassical sculptor|1822-10-13|1757-11-01|Venice|45.44|12.33|61|Psyche Revived by Cupid's Kiss|Venus Victrix
Claude Louis Berthollet|French chemist|1822-11-06|1748-12-09|Arcueil|48.81|2.34|51
Edward Jenner|English physician, scientist and pioneer of vaccination|1823-01-26|1749-05-17|Berkeley|51.69|-2.46|114|vaccination|smallpox vaccine
Ann Radcliffe|English author and pioneer of the Gothic novel|1823-02-07|1764-07-09|London|51.51|-0.13|61
Karl Leonhard Reinhold|Austrian philosopher|1823-04-10|1757-10-26|Kiel|54.32|10.14|31
André-Jacques Garnerin|Inventor of the frameless parachute|1823-08-18|1769-01-31|Paris|48.86|2.35|37
Abraham-Louis Breguet|Swiss engineer and clockmaker|1823-09-17|1747-01-10|Paris|48.86|2.35|29
Giovanni Battista Belzoni|Italian antiquarian|1823-12-03|1778-11-05|Edo State|6.5|6|49
Théodore Géricault|French painter|1824-01-26|1791-09-26|Paris|48.86|2.35|71|The Raft of the Medusa|The 1821 Derby at Epsom
Giovanni Battista Viotti|Italian violinist and composer of the classical period|1824-03-03|1755-05-12|London|51.51|-0.13|36
Lord Byron|English Romantic poet and lyricist|1824-04-19|1788-01-22|Missolonghi|38.37|21.43|221|Don Juan|Childe Harold's Pilgrimage
Joseph Joubert|French moralist and essayist|1824-05-04|1754-05-07|Paris|48.86|2.35|59
Anne-Louis Girodet|French painter|1824-12-08|1767-01-29|Paris|48.86|2.35|35|The Entombment of Atala|Anne-Louis Girodet - Pygmalion & Galatée
James Parkinson|English surgeon, apothecary, geologist, paleontologist, and political activist|1824-12-21|1755-04-11|Hoxton|51.53|-0.09|42
Henry Fuseli|Swiss born British painter, draughtsman and writer on art|1825-04-16|1741-02-07|Putney|51.46|-0.22|46|The Nightmare|Titania and Bottom
Antonio Salieri|Italian composer and teacher|1825-05-07|1750-08-18|Vienna|48.21|16.37|74|Europa riconosciuta|Il Moro
Bernard Germain de Lacépède|French naturalist|1825-10-06|1756-12-26|Épinay-sur-Seine|48.95|2.31|42
Dmytro Bortnianskyi|Ukrainian-born Russian Classical composer and conductor|1825-10-10|1751-10-28|Saint Petersburg|59.95|30.32|41
Jean Paul|German Romantic writer|1825-11-14|1763-03-21|Bayreuth|49.95|11.58|75
Jacques-Louis David|French painter|1825-12-29|1748-08-30|Brussels|50.85|4.35|96|The Oath of the Horatii|The Death of Marat
Jean Anthelme Brillat-Savarin|French lawyer, politician and writer|1826-02-02|1755-04-02|Paris|48.87|2.34|59
Nikolay Karamzin|Russian writer, poet, critic|1826-06-03|1766-12-12|Saint Petersburg|59.95|30.32|86|Poor Liza
Carl Maria von Weber|German Romantic composer|1826-06-05|1786-12-18|London|51.51|-0.13|82|Der Freischütz|Oberon
Joseph von Fraunhofer|Bavarian physicist and optical lens manufacturer|1826-06-07|1787-03-06|Munich|48.14|11.57|70
René Laennec|French physician, inventor of stethoscope|1826-08-13|1781-02-17|Ploaré|48.09|-4.32|57|stethoscope|auscultation
Johann Elert Bode|Prussian astronomer|1826-11-23|1747-01-19|Berlin|52.52|13.38|49
Pierre-Simon Laplace|French mathematician and astronomer|1827-03-05|1749-03-23|Paris|48.86|2.35|128|Laplace transform|Laplace's equation
Alessandro Volta|Italian chemist and physicist|1827-03-05|1745-02-18|Como|45.81|9.09|118
Ludwig van Beethoven|German composer|1827-03-26|1770-12-16|Vienna|48.21|16.37|275|Symphony No. 9|Symphony No. 5
Augustin-Jean Fresnel|French engineer and physicist|1827-07-14|1788-05-10|Ville-d'Avray|48.83|2.19|74|Fresnel lens|Fresnel equations
William Blake|English poet and artist|1827-08-12|1757-11-28|London|51.51|-0.13|163|The Marriage of Heaven and Hell|Songs of Innocence and of Experience
Ugo Foscolo|Italian writer and poet|1827-09-10|1778-02-06|Turnham Green|51.49|-0.27|77|The Last Letters of Jacopo Ortis|Dei Sepolcri
Kobayashi Issa|Japanese writer|1828-01-05|1763-06-15|Nagano Prefecture|36.78|138.15|52|Last Days of Issa's Father|The Spring of My Life
Francisco Goya|Spanish painter and printmaker|1828-04-16|1746-03-30|Bordeaux|44.84|-0.58|217|La maja desnuda|The Third of May 1808
Leandro Fernández de Moratong|Spanish dramatist, translator and neoclassical poet|1828-06-21|1760-03-10|Paris|48.86|2.35|63
Carl Peter Thunberg|Swedish naturalist|1828-08-08|1743-11-11|Uppsala|59.87|17.63|38
Franz Schubert|Austrian composer|1828-11-19|1797-01-31|Vienna|48.21|16.37|175|Symphony No. 8|Symphony No. 9
William Hyde Wollaston|English chemist and physicist|1828-12-22|1766-08-06|London|51.51|-0.13|56
Friedrich Schlegel|German poet, critic and scholar, editor|1829-01-12|1772-03-10|Dresden|51.05|13.74|75
Niels Henrik Abel|Norwegian mathematician|1829-04-06|1802-08-05|Froland|58.58|8.57|98|abelian group|Abel's theorem
Thomas Young|English polymath|1829-05-10|1773-06-13|London|51.51|-0.13|91|astigmatism|Young's modulus
Humphry Davy|British chemist|1829-05-29|1778-12-17|Geneva|46.2|6.15|103
Juan Ignacio Molina|Chilean priest, naturalist, historian, botanist, ornithologist and geographer|1829-09-12|1740-06-24|Bologna|44.49|11.34|54
Jean-Baptiste de Lamarck|French naturalist|1829-12-18|1744-08-01|Paris|48.86|2.35|112
Thomas Lawrence|English portrait painter|1830-01-07|1769-04-13|London|51.51|-0.13|41|Unknown sitter
József Katona|Hungarian writer|1830-04-16|1791-11-11|Kecskemét|46.91|19.69|27
Joseph Fourier|French mathematician and physicist|1830-05-16|1768-03-21|Paris|48.86|2.35|133|Fourier series|Fourier transform
William Hazlitt|English essayist and writer|1830-09-18|1778-04-10|London|51.51|-0.13|55|Characters of Shakespear's Plays|The Spirit of the Age
Ludwig Achim von Arnim|German poet and novelist|1831-01-21|1781-01-26|Niederer Fläming|51.9|13.2|62
Anton Delvig|Russian journalist and poet|1831-01-26|1798-08-17|Saint Petersburg|59.95|30.32|35
Sarah Siddons|Welsh actress|1831-06-08|1755-07-05|London|51.51|-0.13|45
Sophie Germain|French mathematician, physicist, and philosopher|1831-06-27|1776-04-01|Quartier de la Monnaie|48.85|2.34|70|Sophie Germain prime|Sophie Germain's theorem
Ferenc Kazinczy|Hungarian linguist and writer|1831-08-23|1759-10-27|Sátoraljaújhely|48.39|21.66|35
Georg Wilhelm Friedrich Hegel|German philosopher and theologian|1831-11-14|1770-08-27|Berlin|52.52|13.38|197|The Phenomenology of Spirit|Elements of the Philosophy of Right
Johann Wolfgang von Goethe|German writer, artist, natural scientist and politician|1832-03-22|1749-08-28|Weimar|50.98|11.33|281|Faust|The Sorrows of Young Werther
Georges Cuvier|French naturalist, zoologist and paleontologist|1832-05-13|1769-08-23|Paris|48.85|2.34|86|Le Règne Animal
Évariste Galois|French mathematician|1832-05-31|1811-10-25|Paris|48.86|2.35|98|Galois theory
Jeremy Bentham|British philosopher, jurist, and social reformer|1832-06-06|1748-02-15|London|51.51|-0.13|108
Nicolas Carnot|French physicist|1832-08-24|1796-06-01|Paris|48.86|2.35|79|Carnot cycle|Carnot heat engine
Walter Scott|Scottish novelist, poet and playwright|1832-09-21|1771-08-15|Abbotsford House|55.6|-2.78|139|Ivanhoe|Waverley
Adrien-Marie Legendre|French mathematician|1833-01-09|1752-09-18|Paris|48.86|2.35|58|Legendre polynomial|Legendre symbol
Pierre André Latreille|French zoologist and entomologist|1833-02-06|1762-11-29|Paris|48.86|2.35|47
Richard Trevithick|British inventor and mining engineer|1833-04-22|1771-04-13|Dartford|51.44|0.22|56
Edmund Kean|English actor|1833-05-15|1787-03-17|Richmond|51.46|-0.3|50
Nicéphore Niépce|French inventor and photographer|1833-07-05|1765-03-07|Saint-Loup-de-Varennes|46.73|4.86|66|photography|View from the Window at Le Gras
Hannah More|English writer and philanthropist|1833-09-07|1745-02-02|Bristol|51.45|-2.6|31
Friedrich Schleiermacher|German theologian, philosopher, and biblical scholar|1834-02-12|1768-11-21|Berlin|52.52|13.38|67|Christian Faith
William Carey|English Baptist missionary and Particular Baptist minister|1834-06-09|1761-08-17|Kolkata|22.57|88.37|46|Khasi New Testament
Samuel Taylor Coleridge|English poet, literary critic and philosopher|1834-07-25|1772-10-21|Highgate|51.57|-0.14|123|The Rime of the Ancient Mariner|Kubla Khan
Joseph Marie Jacquard|French inventor|1834-08-07|1752-07-07|Oullins|45.71|4.81|49|punched card|Jacquard loom
Karl Ludwig Harding|German astronomer|1834-08-31|1765-09-29|Göttingen|51.53|9.94|44
Charles Lamb|British essayist, poet, antiquarian|1834-12-27|1775-02-10|Edmonton|51.62|-0.07|58|Tales from Shakspeare|Macbeth
Wilhelm von Humboldt|Prussian philosopher, government official, diplomat, and educator|1835-04-08|1767-06-22|Tegel|52.58|13.28|99
John Nash|British architect|1835-05-13|1752-01-18|Cowes|50.76|-1.3|37|Royal Pavilion|Clarence House
Felicia Hemans|English poet|1835-05-16|1793-09-25|Dublin|53.35|-6.26|33|Casabianca|Poems
Antoine-Jean Gros|French painter of historical subjects|1835-06-25|1771-03-16|Meudon|48.81|2.24|40|Bonaparte at the Pont d'Arcole|Bonaparte, Premier Consul
Vincenzo Bellini|Italian opera composer|1835-09-23|1801-11-03|Puteaux|48.88|2.24|69|Norma|La sonnambula
August von Platen-Hallermünde|German poet|1835-12-05|1796-10-24|Syracuse|37.07|15.29|40
André-Marie Ampère|French physicist and mathematician|1836-06-10|1775-01-20|Marseille|43.3|5.38|120|Ampère's circuital law|Ampère's force law
Rouget de Lisle|French army officer|1836-06-26|1760-05-10|Choisy-le-Roi|48.77|2.41|72|La Marseillaise|Worker's Marseillaise
Claude-Louis Navier|French engineer and physicist|1836-08-21|1785-02-10|Paris|48.86|2.35|43|Navier–Stokes equations
Ferdinand Raimund|Austrian dramatist, actor and writer|1836-09-05|1790-06-01|Pottenstein|47.96|16.1|37
Antoine Laurent de Jussieu|French botanist|1836-09-17|1748-04-12|Paris|48.86|2.35|56
Maria Malibran|Spanish opera singer and composer|1836-09-23|1808-03-24|Manchester|53.48|-2.25|62
Alexander Pushkin|Russian poet, playwright, and novelist|1837-02-10|1799-06-06|Saint Petersburg|59.95|30.32|245|Eugene Onegin|The Captain's Daughter
Ludwig Börne|German writer|1837-02-12|1786-05-06|Paris|48.86|2.35|56
Georg Büchner|German dramatist and writer of poetry and prose|1837-02-19|1813-10-17|Zurich|47.37|8.54|75|Woyzeck|Danton's Death
John Constable|English painter|1837-03-31|1776-06-11|London|51.52|-0.14|72|Salisbury Cathedral from the Meadows
Giacomo Leopardi|Italian noble, poet, philosopher, and writer|1837-06-14|1798-06-29|Naples|40.84|14.25|114|L'Infinito|Canti
Charles Fourier|French utopian socialist and philosopher|1837-10-10|1772-04-07|Paris|48.86|2.35|77|phalanstère
Anselme Gaëtan Desmarest|French zoologist|1838-06-04|1784-03-06|Maisons-Alfort|48.81|2.44|36
Pierre Louis Dulong|French scientist|1838-07-19|1785-02-12|Paris|48.86|2.35|38
Frédéric Cuvier|French biologist|1838-07-24|1773-06-28|Strasbourg|48.57|7.75|33
Lorenzo Da Ponte|Italian opera librettist, poet and Roman Catholic priest|1838-08-17|1749-03-10|New York|40.71|-74.01|52
Adelbert von Chamisso|German poet and botanist|1838-08-21|1781-01-30|Berlin|52.52|13.38|69|Peter Schlemihl
Ivan Kotliarevskyi|Ukrainian writer|1838-11-10|1769-09-09|Poltava|49.59|34.55|47|Eneida
Ferdinando Paër|Italian composer|1839-05-03|1771-07-01|Paris|48.86|2.35|26
Fernando Sor|Spanish classical guitarist and composer|1839-07-10|1778-02-13|Paris|48.86|2.35|64
Maurice de Guérin|French poet|1839-07-19|1810-08-04|Andillac|44|1.89|28
William Murdoch|Scottish engineer and inventor|1839-11-15|1754-08-21|Birmingham|52.48|-1.9|33
Frances Burney|English satirical novelist, diarist, playwright|1840-01-06|1752-06-13|London|51.51|-0.13|47|Evelina|Cecilia
Johann Friedrich Blumenbach|German physician, naturalist, physiologist, and anthropologist|1840-01-22|1752-05-11|Göttingen|51.53|9.94|52
Heinrich Wilhelm Olbers|German physician and astronomer|1840-03-02|1758-10-11|Bremen|53.08|8.81|68|Olbers's paradox
Siméon Denis Poisson|French mathematician, mechanician and physicist|1840-04-25|1781-06-21|Sceaux|48.78|2.29|68|Poisson's ratio|Poisson distribution
Caspar David Friedrich|German Romantic landscape painter|1840-05-07|1774-09-05|Dresden|51.05|13.74|92|Wanderer above the Sea of Fog|The Abbey in the Oakwood
Niccolò Paganini|Italian violinist and composer|1840-05-27|1782-10-27|Nice|43.7|7.27|106|24 Caprices for Solo Violin|Violin Concerto n 2 of Niccolò Paganini
Félix Savart|French physicist|1841-03-16|1791-06-30|Paris|48.86|2.35|39|Biot-Savart law|Savart wheel
Mikhail Lermontov|Russian writer, poet and painter|1841-07-27|1814-10-15|Pyatigorsk|44.03|43.05|129|A Hero of Our Time
Johann Friedrich Herbart|German philosopher, psychologist|1841-08-14|1776-05-04|Göttingen|51.53|9.94|57
Augustin-Pyramus de Candolle|Swiss botanist|1841-09-09|1778-02-04|Geneva|46.2|6.15|54|Geneva Botanic Garden|De Candolle system
Karl Friedrich Schinkel|Prussian architect, city planner and painter|1841-10-09|1781-03-13|Berlin|52.52|13.38|67|Iron Cross|Konzerthaus Berlin
Johan August Arfwedson|Swedish chemist|1841-10-28|1792-01-04|Eskilstuna|59.37|16.51|36
Luigi Cherubini|Italian Classical and Romantic composer|1842-03-15|1760-09-14|Paris|48.86|2.35|55|Médée|Requiem in C minor
Stendhal|French writer|1842-03-23|1783-01-23|Paris|48.86|2.35|136|The Red and the Black|The Charterhouse of Parma
Élisabeth Louise Vigée Le Brun|French portrait painter|1842-03-30|1755-04-16|Paris|48.86|2.35|69|Marie Antoinette and Her Children|Marie Antoinette with a Rose
Jules Dumont d'Urville|French Navy officer and explorer|1842-05-08|1790-05-23|Meudon|48.81|2.24|53
José de Espronceda|Spanish poet|1842-05-23|1808-03-25|Madrid|40.42|-3.7|80
Clemens Brentano|German poet and novelist|1842-07-28|1778-09-08|Aschaffenburg|49.97|9.15|55|Abendständchen
Francis Scott Key|American lawyer and poet who wrote The Star-Spangled Banner|1843-01-11|1779-08-01|Baltimore|39.29|-76.61|39|The Star-Spangled Banner|Defence of Fort McHenry
Friedrich de la Motte Fouqué|German writer|1843-01-23|1777-02-12|Berlin|52.52|13.38|37|Undine
Robert Southey|English romantic poet|1843-03-21|1774-08-12|Keswick|54.6|-3.14|65
Friedrich Hölderlin|German poet|1843-06-07|1770-03-20|Tübingen|48.52|9.06|97|Lied der Freundschaft
Samuel Hahnemann|German physician known for creating homeopathy|1843-07-02|1755-04-10|Paris|48.87|2.32|68
Gaspard-Gustave de Coriolis|French mathematician, mechanical engineer, and scientist|1843-09-19|1792-05-22|Paris|48.86|2.35|63|Coriolis force|Coriolis frequency
Bertel Thorvaldsen|Danish sculptor|1844-03-24|1770-11-19|Copenhagen|55.68|12.57|52|Lion Monument|Nicolaus Copernicus Monument in Warsaw
Étienne Geoffroy Saint-Hilaire|French naturalist|1844-06-19|1772-04-15|Paris|48.86|2.35|52
Yevgeny Baratynsky|Russian poet|1844-07-11|1800-03-02|Naples|40.84|14.25|46
John Dalton|British chemist and mathematician|1844-07-27|1766-09-06|Manchester|53.48|-2.25|114|color blindness|dalton
Flora Tristan|French writer and suffragist|1844-11-14|1803-04-07|Bordeaux|44.84|-0.58|42|Peregrinations of a Pariah
Ivan Krylov|Russian writer|1844-11-21|1769-02-13|Saint Petersburg|59.95|30.32|90
Louis-Léopold Boilly|French painter|1845-01-04|1761-07-05|Paris|48.86|2.35|28
Thomas Hood|British writer|1845-05-03|1799-05-23|Madagascar|-20|47|36
August Wilhelm von Schlegel|German poet, translator, critic, and writer|1845-05-12|1767|Bonn|50.74|7.1|59
Jónas Hallgrímsson|Icelandic writer|1845-05-26|1807-11-16|Copenhagen|55.68|12.57|29
Nikoloz Baratashvili|Georgian poet|1845-10-21|1817-12-04|Ganja|40.68|46.36|39
Jean Charles Athanase Peltier|French physicist|1845-10-27|1785-02-22|Paris|48.86|2.35|32
Étienne Pivert de Senancour|French writer|1846-01-10|1770-11-16|Saint-Cloud|48.85|2.22|26
Otto von Kotzebue|Baltic German explorer|1846-02-15|1787-12-30|Tallinn|59.44|24.75|34
Friedrich Wilhelm Bessel|German astronomer and mathematician|1846-03-17|1784-07-22|Königsberg|54.71|20.51|73|Bessel function|Bessel's inequality
Rodolphe Töpffer|Swiss teacher, author, painter, cartoonist, and caricature artist|1846-06-08|1799-01-31|Geneva|46.2|6.15|36
Wilhelm Küchelbecker|Russian writer|1846-08-23|1797-06-21|Tobolsk|58.2|68.26|27
Tyagaraja|Indian composer of Carnatic music|1847-01-06|1767-05-04|Thiruvaiyaru|10.88|79.1|31
Fanny Mendelssohn|German pianist and composer|1847-05-14|1805-11-14|Berlin|52.52|13.38|46|Piano Trio|Das Jahr
John Franklin|British naval officer and explorer|1847-06-11|1786-04-16|King William Island|69.17|-97.42|47
Alexandre Brongniart|French chemist, mineralogist, and zoologist|1847-10-07|1770-02-05|Paris|48.85|2.33|36
Felix Mendelssohn|German composer, pianist and conductor|1847-11-04|1809-02-03|Leipzig|51.34|12.37|124|Violin Concerto in E minor|Symphony No. 3
Josef Jungmann|Czech linguist and poet|1847-11-14|1773-07-16|Prague|50.09|14.42|33
Caroline Herschel|German-British astronomer|1848-01-09|1750-03-16|Hanover|52.37|9.74|71
Gaetano Donizetti|Italian opera composer|1848-04-08|1797-11-29|Bergamo|45.7|9.67|78|Lucia di Lammermoor|L'elisir d'amore
François-Auguste-René de Chateaubriand|French writer, politician and historian|1848-07-04|1768-09-04|Paris|48.85|2.33|96|Atala|René
Jaime Balmes|Spanish philosopher|1848-07-09|1810-08-28|Vic|41.93|2.25|56
Jöns Jacob Berzelius|Swedish chemist|1848-08-07|1779-08-20|Stockholm|59.33|18.07|90
Emily Brontë|English novelist and poet|1848-12-19|1818-07-30|Haworth|53.83|-1.96|132|Wuthering Heights|Poems by Currer, Ellis, and Acton Bell
France Prešeren|Slovene national poet, a Carniolan Romantic poet of Slovene descent|1849-02-08|1800-12-03|Kranj|46.24|14.36|84|Baptism on the Savica|Poems of Dr. France Prešeren
Juliusz Słowacki|Polish Romantic poet|1849-04-03|1809-09-04|Paris|48.86|2.35|66|Balladyna|Kordian
Katsushika Hokusai|Japanese artist|1849-05-10|1760-10-31|Asakusa|35.71|139.8|179|The Great Wave off Kanagawa|Thirty-six Views of Mount Fuji
Anne Brontë|British novelist and poet|1849-05-28|1820-01-17|Scarborough|54.28|-0.4|108|The Tenant of Wildfell Hall|Agnes Grey
Edgar Allan Poe|American writer and literary critic|1849-10-07|1809-01-19|Baltimore|39.29|-76.61|225|The Raven|The Tell-Tale Heart
Frédéric Chopin|Polish composer and pianist|1849-10-17|1810-03-01|Paris|48.86|2.35|201|Études|Nocturnes
Adam Oehlenschläger|Danish poet and playwright|1850-01-20|1779-11-14|Copenhagen|55.68|12.57|41|Der er et yndigt land|Aladdin
Marie Tussaud|French artist|1850-04-16|1761-12-01|London|51.51|-0.13|55|Madame Tussauds
William Wordsworth|English Romantic poet|1850-04-23|1770-04-07|Lakes|54.43|-3.01|141|The Prelude
Joseph Louis Gay-Lussac|French chemist and physicist|1850-05-09|1778-12-06|Paris|48.86|2.35|83|Charles's law|Gay-Lussac's law
Honoré de Balzac|French novelist and playwright|1850-08-18|1799-05-20|Paris|48.86|2.35|178|Père Goriot|The Human Comedy
Nikolaus Lenau|Austrian poet|1850-08-22|1802-08-13|Oberdöbling|48.24|16.36|50
John James Audubon|French-American ornithologist, naturalist, and painter|1851-01-27|1785-04-26|New York|40.71|-74.01|77|The Birds of America|Osprey and the Otter and the Salmon
Mary Shelley|English writer|1851-02-01|1797-08-30|Bournemouth|50.72|-1.88|137|Frankenstein; or, The Modern Prometheus|The Last Man
Hans Christian Ørsted|Danish physicist and chemist|1851-03-09|1777-08-14|Copenhagen|55.68|12.57|99|electromagnetism
Louis Daguerre|French scientist, artist and photographer|1851-07-10|1787-11-18|Bry-sur-Marne|48.84|2.52|83|Boulevard du Temple
James Fenimore Cooper|American writer|1851-09-14|1789-09-15|Cooperstown|42.7|-74.93|93|The Last of the Mohicans
J. M. W. Turner|English painter and draftsman|1851-12-19|1775-04-23|Royal Borough of Kensington and Chelsea|51.5|-0.2|88|Battle of Trafalgar
Louis Braille|French teacher, inventor of braille|1852-01-06|1809-01-04|Paris|48.86|2.35|91
Nikolai Gogol|Russian writer of Ukrainian origin|1852-02-21|1809-03-20|Moscow|55.75|37.62|158|Dead Souls|The Government Inspector
Thomas Moore|Irish poet, singer and songwriter|1852-02-25|1779-05-28|Bromham|51.39|-2.05|67
Vasily Zhukovsky|Russian poet|1852-04-24|1783-02-09|Baden-Baden|48.76|8.24|69
Karl Bryullov|Russian painter|1852-06-11|1799-12-12|Manziana|42.13|12.13|54|The Last Day of Pompeii
Ada Lovelace|English mathematician|1852-11-27|1815-12-10|Marylebone|51.52|-0.15|138
Christian Leopold von Buch|German geologist|1853-03-04|1774-04-26|Berlin|52.52|13.38|37
Christian Dopplerr|Austrian mathematician and physicist|1853-03-17|1803-11-29|Venice|45.44|12.33|82|Doppler effect
Ludwig Tieck|German poet, writer, and critic|1853-04-28|1773-05-31|Berlin|52.52|13.38|61|Der gestiefelte Kater
Christoffer Wilhelm Eckersberg|Danish painter|1853-07-22|1783-01-02|Copenhagen|55.68|12.57|37|A nude woman doing her hair before a mirror
François Arago|French mathematician, physicist, astronomer and politician|1853-10-02|1786-02-26|Paris|48.86|2.35|74
Georg Friedrich Grotefend|German epigraphist and philologist|1853-12-15|1775-06-09|Hanover|52.37|9.74|36
Silvio Pellico|Italian writer and poet|1854-01-31|1789-06-24|Turin|45.08|7.68|43|Manfred|Sir Thomas More
Józef Elsner|Polish composer and conductor|1854-04-18|1769-06-01|Warsaw|52.23|21.01|31
Georg Simon Ohm|German physicist and mathematician|1854-07-06|1789-03-16|Munich|48.14|11.57|103|Ohm's law
Friedrich Wilhelm Joseph Schelling|German philosopher|1854-08-20|1775-01-27|Bad Ragaz|47|9.5|93|The Ages of the World
Jeremias Gotthelf|Swiss novelist|1854-10-22|1797-10-04|Lützelflüh|47.01|7.69|39|The Black Spider|Kurt von Koppigen
Johann Peter Eckermann|German poet and writer|1854-12-03|1792-09-21|Weimar|50.98|11.33|45|Conversations with Goethe
Gérard de Nerval|French writer, poet, essayist and translator|1855-01-26|1808-05-22|Paris|48.86|2.36|73|Voyage to the Orient|Aurélia
Carl Friedrich Gauss|German mathematician and physicist|1855-02-23|1777-04-30|Göttingen|51.53|9.94|204|Gauss's law|normal distribution
Charlotte Brontë|British novelist and poet|1855-03-31|1816-04-21|Haworth|53.83|-1.96|135|Jane Eyre|Villette
Søren Kierkegaard|Danish theologian, philosopher, poet and social critic|1855-11-11|1813-05-05|Copenhagen|55.68|12.57|173|Either/Or|Fear and Trembling
Mihály Vörösmarty|Hungarian writer|1855-11-19|1800-12-01|Pest|47.5|19.1|42
Adam Mickiewicz|Polish national poet, dramatist, essayist, publicist, translator|1855-11-26|1798-12-24|Istanbul|41.01|28.96|131|Pan Tadeusz|Konrad Wallenrod
Heinrich Heine|German poet, writer and literary critic|1856-02-17|1797-12-13|Paris|48.86|2.35|169|Germany. A Winter's Tale|Die Harzreise
Nikolai Ivanovich Lobachevsky|Russian mathematician|1856-02-24|1792-12-01|Kazan|55.79|49.11|100|hyperbolic geometry|Graeffe's method
Adolphe Adam|French composer|1856-05-03|1803-07-24|Paris|48.87|2.34|54|Le postillon de Lonjumeau|Le toréador
Max Stirner|German philosopher|1856-06-26|1806-10-25|Berlin|52.52|13.38|93|The Ego and Its Own
Amedeo Avogadro|Italian scientist|1856-07-09|1776-08-09|Turin|45.08|7.68|99
Robert Schumann|German composer, pianist and critic|1856-07-29|1810-06-08|Endenich|50.73|7.07|131|Kinderszenen|Symphony No. 1
Michael Glinka|Russian composer|1857-02-15|1804-06-01|Berlin|52.52|13.38|77|Patrioticheskaya Pesnya|A Life for the Tsar
Alfred de Musset|French writer|1857-05-02|1810-12-11|Paris|48.86|2.35|103|The Moods of Marianne
Augustin-Louis Cauchy|French mathematician|1857-05-23|1789-08-21|Sceaux|48.78|2.29|84|cauchy sequence|Cauchy–Schwarz inequality
Pierre-Jean de Béranger|French poet and chansonnier|1857-07-16|1780-08-19|Paris|48.86|2.35|60|Negaraku
Auguste Comte|French philosopher, mathematician and sociologist|1857-09-05|1798-01-19|Paris|48.86|2.35|134
Joseph von Eichendorff|German poet and novelist|1857-11-26|1788-03-10|Nysa|50.47|17.33|59|Aus dem Leben eines Taugenichts|The Marble Statue
Coenraad Jacob Temminck|Dutch aristocrat and zoologist|1858-01-30|1778-03-31|Lisse|52.26|4.56|49
Matthew C. Perry|American naval officer|1858-03-04|1794-04-10|New York|40.71|-74.01|41
Aimé Bonpland|French physician, botanist and explorer|1858-05-10|1773-08-29|Paso de los Libres|-29.72|-57.08|67
Robert Brown|British botanist, discoverer of the cell nucleus and of Brownian motion|1858-06-10|1773-12-21|London|51.51|-0.13|68
Alexander Ivanov|Russian artist|1858-07-15|1806-07-28|Saint Petersburg|59.95|30.32|44
Utagawa Hiroshige|Japanese ukiyo-e artist|1858-10-12|1797|Edo|35.68|139.77|69|One Hundred Famous Views of Edo|Thirty-six Views of Mount Fuji
Bettina von Arnim|German writer and novelist|1859-01-20|1785-04-04|Berlin|52.52|13.38|60
Johann Peter Gustav Lejeune Dirichlet|German mathematician|1859-05-05|1805-02-13|Göttingen|51.53|9.94|72
Alexander von Humboldt|Prussian geographer, naturalist and explorer|1859-05-06|1769-09-14|Berlin|52.52|13.38|141|Cosmos|Aspects of nature
Washington Irving|American writer, historian and diplomat|1859-11-28|1783-04-03|Tarrytown|41.07|-73.86|109|The Legend of Sleepy Hollow|Rip Van Winkle
Thomas De Quincey|British author|1859-12-08|1785-08-15|Edinburgh|55.95|-3.19|61
Wilhelm Grimm|German author, philologist, collector of fairy tales and legends|1859-12-16|1786-02-24|Berlin|52.52|13.38|58|Grimms' fairy tales
János Bolyai|Hungarian mathematician|1860-01-27|1802-12-15|Târgu Mureș|46.55|24.56|58|non-Euclidean geometry
Ernst Moritz Arndt|German historian, writer and politician|1860-01-29|1769-12-26|Bonn|50.74|7.1|46
Carl Ritter von Ghega|Austrian railway designer|1860-03-14|1802-01-10|Vienna|48.21|16.37|29
André Marie Constant Duméril|French zoologist|1860-08-14|1774-01-01|Paris|48.86|2.35|36
Arthur Schopenhauer|German philosopher|1860-09-21|1788-02-22|Frankfurt|50.11|8.68|178|The World as Will and Representation|Parerga and Paralipomena
Lola Montez|Irish dancer and actress|1861-01-17|1821-02-17|Brooklyn|40.65|-73.95|45
Eugène Scribe|French dramatist and librettist|1861-02-20|1791-12-24|Paris|48.86|2.35|44|Robert le diable
Taras Shevchenko|Ukrainian poet and artist|1861-03-10|1814-03-09|Saint Petersburg|59.95|30.32|139|Kobzar|Dream
Utagawa Kuniyoshi|Japanese ukiyo-e artist|1861-04-14|1798-01-01|Edo|35.68|139.77|36
Elizabeth Barrett Browning|English poet|1861-06-29|1806-03-06|Florence|43.77|11.25|91|Sonnets from the Portuguese|Aurora Leigh
Nikolay Dobrolyubov|Russian critic and philosopher|1861-11-29|1836-02-05|Saint Petersburg|59.95|30.32|57
Samuel Colt|American industrialist and inventor|1862-01-10|1814-07-22|Hartford|41.76|-72.69|70
Božena Němcová|Czech writer|1862-01-21|1820-02-04|Prague|50.09|14.42|59|The Grandma|Wild Bára
Jean-Baptiste Biot|French scientist|1862-02-03|1774-04-21|Paris|48.86|2.35|69|Biot-Savart law|Biot number for heat transfer
James Clark Ross|British explorer and naval officer|1862-04-03|1800-04-15|Aston Abbotts|51.87|-0.77|57
Henry David Thoreau|American essayist, poet, and philosopher|1862-05-06|1817-07-12|Concord|42.46|-71.35|148|Walden|Civil Disobedience
Ludwig Uhland|German poet and politician|1862-11-13|1787-04-26|Tübingen|48.52|9.06|57
Jakob Steiner|Swiss mathematician|1863-04-01|1796-03-18|Bern|46.95|7.45|41|parallel axis theorem|Steiner–Lehmus theorem
Eugène Delacroix|French painter|1863-08-13|1798-04-26|Paris|48.86|2.35|124|Liberty Leading the People|The Massacre at Chios
Alfred de Vigny|French poet, playwright, and novelist|1863-09-17|1797-03-27|Paris|48.87|2.31|79|Cinq-Mars|Servitude et grandeur militaires
Jacob Grimm|German philologist, linguist, jurist and mythologist|1863-09-20|1785-01-04|Berlin|52.52|13.38|82|Grimms' fairy tales|Deutsche Mythologie
Friedrich Hebbel|German poet and dramatist|1863-12-13|1813-03-18|Vienna|48.21|16.37|66|Maria Magdalena|Judith
William Makepeace Thackeray|British novelist|1863-12-24|1811-07-18|London|51.51|-0.13|98|Vanity Fair|The Luck of Barry Lyndon
Vuk Karadžić|Serbian philologist and linguist|1864-02-07|1787-11-06|Vienna|48.21|16.37|68|Narodna srbska pjesnarica|Srpski rječnik
Giacomo Meyerbeer|German-French composer|1864-05-02|1791-09-05|Paris|48.86|2.35|62|Les Huguenots|Robert le diable
Nathaniel Hawthorne|American writer|1864-05-19|1804-07-04|Plymouth|43.76|-71.69|117|The Scarlet Letter|The House of the Seven Gables
Ferdinand Lassalle|German jurist and socialist|1864-08-31|1825-04-11|Geneva|46.2|6.15|67|Iron law of wages|Lassallism
Friedrich Georg Wilhelm von Struve|Baltic German astronomer|1864-11-23|1793-04-15|Pulkovo|59.77|30.33|55
George Boole|English mathematician, philosopher and logician|1864-12-08|1815-11-02|County Cork|52|-8.75|94|Boolean algebra|Boolean function
Emil Lenz|Baltic German physicist|1865-02-10|1804-02-24|Rome|41.89|12.48|55|Lenz's law
Ignaz Semmelweis|Hungarian physician, early pioneer of antiseptic procedures|1865-08-13|1818-07-01|Oberdöbling|48.24|16.36|80
Johann Franz Encke|German astronomer|1865-08-26|1791-09-23|Spandau|52.55|13.2|47
William Rowan Hamilton|Irish mathematician and astronomer|1865-09-02|1805-08-04|Dublin|53.35|-6.26|84|quaternion|Hamiltonian mechanics
Andrés Bello|Venezuelan humanist, diplomat, poet, legislator, philosopher, educator|1865-10-15|1781-11-29|Santiago|-33.44|-70.65|65
Elizabeth Gaskell|British author|1865-11-12|1810-09-29|Alton|51.15|-0.98|70|Cranford|The Life of Charlotte Brontë
Friedrich Rückert|German poet, translator, and professor of Oriental languages|1866-01-31|1788-05-16|Coburg|50.26|10.96|57
William Whewell|English philosopher and historian of science|1866-03-06|1794-05-24|Cambridge|52.21|0.12|46
Adolph Diesterweg|German educator and philosopher|1866-07-07|1790-10-29|Berlin|52.52|13.38|41
Bernhard Riemann|German mathematician|1866-07-20|1826-09-17|Verbania|45.92|8.55|112|Riemann hypothesis|Riemann zeta function
Carl Jonas Love Almqvist|Swedish romantic poet, early feminist, realist, composer, social critic|1866-09-26|1793-11-28|Bremen|53.08|8.81|41|Det går an
George Everest|Welsh surveyor and geographer|1866-12-01|1790-07-04|Westminster|51.5|-0.13|55
Jean-Auguste-Dominique Ingres|French painter|1867-01-14|1780-08-29|Paris|48.86|2.35|135|Grande Odalisque|The Source
Michael Faraday|British scientist|1867-08-25|1791-09-22|London|52.17|-2.7|182
Charles Baudelaire|French poet and critic|1867-08-31|1821-04-09|Paris|48.86|2.35|179|Les Fleurs du mal|Le Spleen de Paris
Franz Bopp|German linguist|1867-10-23|1791-09-14|Berlin|52.52|13.38|62
William Parsons, 3rd Earl of Rosse|Anglo-Irish astronomer|1867-10-31|1800-06-17|Birr|53.09|-7.91|48|Leviathan of Parsonstown
Jean-Victor Poncelet|French engineer and mathematician|1867-12-22|1788-07-01|Paris|48.86|2.35|53|Poncelet's closure theorem|Poncelet–Steiner theorem
Théodore Rousseau|French painter|1867-12-22|1812-04-15|Barbizon|48.45|2.6|48|Le Printemps|Les Chênes d'Apremont
Adalbert Stifter|Austrian painter, pacifist and writer|1868-01-28|1805-10-23|Linz|48.31|14.29|44|Rock Crystal|Indian summer
David Brewster|Scottish astronomer and mathematician|1868-02-10|1781-12-11|Melrose|55.58|-2.72|64|Brewster stereoscope
Léon Foucault|French physicist|1868-02-11|1819-09-18|Paris|48.86|2.35|78|Foucault pendulum|eddy current
Julius Plücker|German mathematician and physicist|1868-05-22|1801-07-16|Bonn|50.74|7.1|42|Plücker coordinates|Plücker formula
August Ferdinand Möbius|German mathematician and astronomer|1868-09-26|1790-11-17|Leipzig|51.34|12.37|61|Möbius strip|Möbius function
Gioachino Rossini|Italian opera composer|1868-11-13|1792-02-29|Passy|48.86|2.28|108|The Barber of Seville|La Cenerentola
Alexander Dargomyzhsky|Russian composer|1869-01-17|1813-02-14|Saint Petersburg|59.95|30.32|43
Mirza Ghalib|Indian poet|1869-02-15|1797-12-27|Delhi|28.67|77.22|82
Hector Berlioz|French composer and conductor|1869-03-08|1803-12-11|Paris|48.86|2.35|135|Symphonie fantastique|La damnation de Faust
Allan Kardec|Systematizer of Spiritism|1869-03-31|1804-10-03|Paris|48.87|2.34|55|The Spirits Book|The Book on Mediums
Jan Evangelista Purkyně|Czech biologist, physiologist, doctor, inventor and politician|1869-07-28|1787-12-17|Prague|50.09|14.42|50
Johann Friedrich Overbeck|German painter, a member of the Nazarene movement|1869-11-12|1789-07-03|Rome|41.89|12.48|34|Italia and Germania|The Selling of Joseph
Charles Dickens|English novelist and social critic|1870-06-09|1812-02-07|Gads Hill Place|51.41|0.46|252|Oliver Twist|A Christmas Carol
Prosper Mérimée|French writer, archaeologist and historian|1870-09-23|1803-09-28|Cannes|43.55|7.02|97|Carmen|La Vénus d'Ille
Comte de Lautréamont|Uruguayan-born French poet|1870-11-24|1846-04-04|Paris|48.88|2.34|87|Les Chants de Maldoror|Poems I
Frédéric Bazille|French painter|1870-11-28|1841-12-06|Beaune-la-Rolande|48.07|2.43|58|The Pink Dress|View of the Village
Alexandre Dumas|French writer and dramatist|1870-12-05|1802-07-24|Puys|49.94|1.12|175|The Three Musketeers|The Count of Monte Cristo
Gustavo Adolfo Bécquer|Spanish poet|1870-12-22|1836-02-17|Madrid|40.42|-3.7|104|Rimas y leyendas
Konstantin Ushinsky|Russian teacher and writer|1871-01-03|1823-03-03|Odesa|46.48|30.73|37
Augustus De Morgan|British mathematician and logician|1871-03-18|1806-06-27|London|51.51|-0.13|56|De Morgan's laws
John Herschel|English polymath, mathematician, astronomer, chemist, inventor and photographer|1871-05-11|1792-03-07|Hawkhurst|51.05|0.52|88
Daniel François Esprit Auber|French composer|1871-05-12|1782-01-29|Paris|48.88|2.34|53|La muette de Portici|Concert à la cour, ou La débutante
Alexander Afanasyev|Russian folklorist, collector of folk tales|1871-10-05|1826-07-23|Moscow|55.75|37.62|42|Russian Fairy Tales|The Poetic Outlook on Nature by the Slavs
Charles Babbage|English mathematician, philosopher, and engineer|1871-10-18|1791-12-26|Marylebone|51.52|-0.15|114|difference engine|analytical engine
Samuel Finley Breese Morse|American inventor and painter|1872-04-02|1791-04-27|Manhattan|40.73|-73.99|98|Morse code
Stanisław Moniuszko|Polish composer|1872-06-04|1819-05-17|Warsaw|52.23|21.01|53|Halka
Ludwig Feuerbach|German philosopher and anthropologist|1872-09-13|1804-07-28|Nuremberg|49.45|11.08|110|The Essence of Christianity|Thoughts on Death and Immortality
Théophile Gautier|French poet, dramatist, novelist, journalist, and art and literary critic|1872-10-23|1811-08-30|Neuilly-sur-Seine|48.89|2.27|91
Mary Somerville|Scottish scientist, writer and polymath|1872-11-28|1780-12-26|Naples|40.84|14.25|58|Mechanism of the Heavens|On the connection of the physical sciences
Aleksis Kivi|National author of Finland|1872-12-31|1834-10-10|Tuusula|60.4|25.03|60|The Seven Brothers|Heath Cobblers
Gertrudis Gómez de Avellaneda|Cuban-Spanish playwright and poet, editor|1873-02-01|1814-03-23|Madrid|40.42|-3.7|55|Sab
Justus von Liebig|German chemist|1873-04-18|1803-05-12|Munich|48.14|11.57|86
David Livingstone|Scottish missionary and explorer|1873-05-01|1813-03-18|Zambia|-14|29|102
Alessandro Manzoni|Italian writer and poet|1873-05-22|1785-03-07|Milan|45.47|9.19|109|The Betrothed|Il cinque maggio
Fyodor Tyutchev|Russian poet|1873-07-27|1803-12-05|Tsarskoye Selo|59.72|30.42|86
Louis Agassiz|Swiss-American naturalist|1873-12-14|1807-05-28|Cambridge|42.38|-71.11|66
August Heinrich Hoffmann von Fallersleben|German scholar and poet|1874-01-19|1798-04-02|Princely Abbey of Corvey|51.78|9.41|49
David Strauss|German theologian|1874-02-08|1808-01-27|Ludwigsburg|48.9|9.19|49|The Life of Jesus Critically Examined
Adolphe Quetelet|Belgian astronomer, mathematician, statistician and sociologist|1874-02-17|1796-02-22|Brussels|50.85|4.35|51|Quetelet rings
Anders Jonas Ångström|Swedish physicist|1874-06-21|1814-08-13|Uppsala|59.87|17.63|67
François Guizot|French historian, orator and statesman|1874-09-12|1787-10-04|Saint-Ouen-le-Pin|49.15|0.11|65
Mariano Fortuny Marsal|Spanish painter|1874-11-21|1838-06-11|Rome|41.89|12.48|57|The Spanish Wedding|The Battle of Tétouan
Jean-François Millet|French painter|1875-01-20|1814-10-04|Barbizon|48.45|2.6|77|The Gleaners|The Angelus
Jean-Baptiste Camille Corot|French landscape and portrait painter and printmaker in etching|1875-02-22|1796-07-16|Faubourg-Montmartre|48.87|2.34|83|The Bridge at Narni|A Woman Reading
John Edward Gray|British zoologist|1875-03-07|1800-02-12|London|51.51|-0.13|64
Georges Bizet|French composer|1875-06-03|1838-10-25|Bougival|48.87|2.14|105|Carmen|The Pearl Fishers
Isaac Singer|American businessman; inventor of the Singer sewing machine|1875-07-23|1811-10-27|Paignton|50.44|-3.56|53|Oldway Mansion
Hans Christian Andersen|Danish writer and poet|1875-08-04|1805-04-02|Copenhagen|55.68|12.57|247|The Little Mermaid|The Ugly Duckling
Marie d'Agoult|Franco-German romantic author and historian|1876-03-05|1805-12-31|Paris|48.86|2.35|43|Nélida|Histoire de la Révolution de 1848
Francesco Maria Piave|Italian librettist|1876-03-05|1810-05-18|Milan|45.47|9.19|36
Antoine-Jérôme Balard|French chemist|1876-03-30|1802-09-30|Paris|48.86|2.35|38
George Sand|French novelist and memoirist|1876-06-08|1804-07-01|Nohant-Vic|46.64|1.96|139|Indiana|Consuelo
Christian Gottfried Ehrenberg|German biologist|1876-06-27|1795-04-19|Berlin|52.52|13.38|43
Karl Ernst von Baer|Baltic German naturalist|1876-11-28|1792-02-28|Tartu|58.38|26.72|56
Fernán Caballero|Spanish women novelist|1877-04-07|1796-12-24|Seville|37.39|-6|64
Johan Ludvig Runeberg|Finland’s national poet, author of Finland’s national anthem|1877-05-06|1804-02-05|Finland|64|26|59|Maamme|The Tales of Ensign Stål
William Henry Fox Talbot|British inventor and photographer|1877-09-17|1800-02-11|Lacock|51.41|-2.12|48|calotype|The Pencil of Nature
Urbain Le Verrier|French astronomer|1877-09-23|1811-03-11|Paris|48.86|2.35|72|discovery of Neptune|Faddeev–LeVerrier algorithm
Hermann Grassmann|German polymath, linguist and mathematician|1877-09-26|1809-04-15|Szczecin|53.42|14.56|45|Grassmann's law|Grassmannian
Gustave Courbet|French painter|1877-12-31|1819-06-10|La Tour-de-Peilz|46.45|6.87|89|L'Origine du monde|A Burial at Ornans
Nikolay Nekrasov|Russian poet, writer, critic, editor and publisher|1878-01-08|1821-12-10|Saint Petersburg|59.95|30.32|88
Charles-François Daubigny|French painter|1878-02-19|1817-02-15|Paris|48.86|2.35|49|Landscape
Mirza Fatali Akhundov|Iranian Azerbaijani playwright and literary critic|1878-03-10|1812-07-12|Tbilisi|41.72|44.79|49
Robert Mayer|German physicist|1878-03-20|1814-11-25|Heilbronn|49.14|9.22|54
Anna Sewell|English novelist|1878-04-25|1820-03-30|Norwich|52.63|1.29|47
Joseph Henry|American scientist and the 1st Secretary of the Smithsonian|1878-05-13|1797-12-17|Washington|38.9|-77.04|67|Electromagnetic induction
Julia Margaret Cameron|British photographer|1879-01-26|1815-06-11|Kalutara|6.59|79.96|49
Honoré Daumier|French artist|1879-02-10|1808-02-26|Valmondois|49.1|2.19|65|The Third-Class Carriage|The Chess players
William Kingdon Clifford|English mathematician and philosopher|1879-03-03|1845-05-04|Madeira Island|32.75|-16.98|47|Clifford algebra|Clifford torus
Adolf Anderssen|German chess champion, after Paul Morphy, second unofficial world chess champion|1879-03-13|1818-07-06|Wrocław|51.11|17.03|53
Eugène Viollet-le-Duc|French architect|1879-09-17|1814-01-27|Lausanne|46.53|6.63|64|Statue of Liberty|Brussels Town Hall
James Clerk Maxwell|Scottish physicist|1879-11-05|1831-06-13|Cambridge|52.21|0.12|166|Maxwell's equations|Maxwell's demon
Gustave Flaubert|French novelist|1880-05-08|1821-12-12|Croisset|49.44|1.04|160|Madame Bovary|Sentimental Education
Paul Broca|French physician, anatomist and anthropologist|1880-07-09|1824-06-28|Paris|48.86|2.31|44
Jacques Offenbach|German-born French composer|1880-10-05|1819-06-20|Paris|48.86|2.35|105|The Tales of Hoffmann|Orpheus in the Underworld
William Lassell|English merchant and astronomer|1880-10-05|1799-06-18|Maidenhead|51.52|-0.72|59
Michel Chasles|French mathematician|1880-12-18|1793-11-15|Paris|48.86|2.35|44|Chasles' theorem
George Eliot|English novelist, essayist, poet and journalist|1880-12-22|1819-11-22|London|51.51|-0.13|140|Middlemarch|Silas Marner
Thomas Carlyle|Scottish essayist, historian and philosopher|1881-02-05|1795-12-04|London|51.51|-0.13|120|Sartor Resartus
Fyodor Dostoyevsky|Russian novelist and philosopher|1881-02-09|1821-11-11|Saint Petersburg|59.95|30.32|258|Crime and Punishment|The Brothers Karamazov
Modest Petrovich Mussorgsky|Russian composer|1881-03-28|1839-03-21|Saint Petersburg|59.95|30.32|90|Boris Godunov|Pictures at an Exhibition
Henri-Frédéric Amiel|Swiss philosopher and poet|1881-05-11|1821-09-27|Geneva|46.2|6.15|60
Mary Seacole|British-Jamaican businesswoman and nurse|1881-05-14|1805-11-23|London|51.51|-0.13|42
Lewis H. Morgan|American anthropologist|1881-12-17|1818-11-21|Rochester|43.17|-77.61|55|Ancient Society
Henry Wadsworth Longfellow|American poet and educator|1882-03-24|1807-02-27|Cambridge|42.38|-71.11|117|The Song of Hiawatha|Paul Revere's Ride
Dante Gabriel Rossetti|English poet, illustrator, painter, and translator|1882-04-09|1828-05-12|Birchington|51.38|1.3|85|Beata Beatrix|Ecce Ancilla Domini
Charles Darwin|English naturalist and biologist|1882-04-19|1809-02-12|Down House|51.33|0.05|281|On the Origin of Species
Ralph Waldo Emerson|American philosopher|1882-04-27|1803-05-25|Concord|42.46|-71.35|157|Concord Hymn|Music
Friedrich Wöhler|German chemist|1882-09-23|1800-07-31|Göttingen|51.53|9.94|69
Anthony Trollope|English novelist of the Victorian period|1882-12-06|1815-04-24|London|51.51|-0.13|58|Chronicles of Barsetshire
Gustave Doré|French illustrator and painter|1883-01-23|1832-01-06|Paris|48.86|2.31|80|The Acrobats|Enigma
Richard Wagner|German composer|1883-02-13|1813-05-22|Venice|45.44|12.33|207|Der Ring des Nibelungen|Tristan und Isolde
Édouard Manet|French painter|1883-04-30|1832-01-23|Paris|48.87|2.31|119|Luncheon on the Grass|Olympia
Ivan Turgenev|Russian writer|1883-09-03|1818-11-09|Bougival|48.87|2.14|153|Fathers and Sons|Home of the Gentry
Joseph Plateau|Belgian physicist|1883-09-15|1801-10-14|Ghent|51.05|3.73|50|stroboscope|phénakistoscope
Thomas Mayne Reid|American writer|1883-10-22|1818-04-04|London|51.51|-0.13|52|The Headless Horseman
Gregor Mendel|Moravian scientist and Augustinian friar|1884-01-06|1822-07-20|Brno|49.2|16.61|136
Elias Lönnrot|Finnish physician, philologist and collector of traditional Finnish oral poetry|1884-03-19|1802-04-09|Sammatti|60.32|23.82|80|Kalevala
Marie Taglioni|Italian ballet dancer|1884-04-23|1804-04-23|Marseille|43.3|5.38|55
Bedřich Smetana|Czech composer|1884-05-12|1824-03-02|Prague|50.09|14.42|93|The Bartered Bride|Má vlast
Paul Morphy|American chess player|1884-07-10|1837-06-22|New Orleans|29.98|-90.08|64
Marie Bashkirtseva|Ukrainian-French artist|1884-10-31|1860-11-23|Paris|48.88|2.31|52|The artist's sister-in-law
Edmond François Valentin About|French writer and critic|1885-01-16|1828-02-14|Paris|48.88|2.34|44
Jens Peter Jacobsen|Danish novelist, poet, scientist|1885-04-30|1847-04-07|Thisted|56.95|8.69|49
Victor Hugo|French novelist, poet, dramatist and politician|1885-05-22|1802-02-26|Paris|48.86|2.35|269|Les Misérables|The Hunchback of Notre Dame
Rosalía de Castro|Galician poet and writer|1885-07-22|1837-02-23|A Matanza|42.74|-8.65|88|Follas novas|Cantares gallegos
Narcís Monturiol i Estarriol|Spanish submarine pioneer|1885-09-06|1819-09-28|Barcelona|41.42|2.2|55|Ictineo II|Ictineo I
Carl Spitzweg|German painter|1885-09-23|1808-02-05|Munich|48.14|11.57|51|The Bookworm|The Poor Poet
Amilcare Ponchielli|Italian composer|1886-01-16|1834-08-31|Milan|45.47|9.19|45|La Gioconda
Emily Dickinson|American poet|1886-05-15|1830-12-10|Amherst|42.37|-72.52|147
Otto Wilhelm Hermann von Abich|German-Russian mineralogist and geologist|1886-07-01|1806-12-11|Vienna|48.21|16.37|37
Franz Liszt|Hungarian romantic composer and virtuoso pianist|1886-07-31|1811-10-22|Bayreuth|49.95|11.58|128|Hungarian Roidy No. 2|Mazeppa
Lydia Koidula|Estonian poet|1886-08-11|1843-12-24|Kronstadt|59.99|29.77|56|Emajõe ööbik|Meadow Flowers
Alexander Butlerov|Russian chemist|1886-08-17|1828-09-15|Butlerovka|55.25|49.96|42
Multatuli|Dutch author|1887-02-19|1820-03-02|Nieder-Ingelheim|49.98|8.07|66|Max Havelaar
Alexander Borodin|Russian composer, doctor and chemist|1887-02-27|1833-11-12|Saint Petersburg|59.95|30.32|92|Prince Igor|String Quartet No. 2
Ivan Kramskoi|Russian artist|1887-04-05|1837-06-08|Saint Petersburg|59.95|30.32|57|Portrait of an Unknown Woman|Christ in the Wilderness
Gustav Kirchhoff|German physicist|1887-10-17|1824-03-12|Berlin|52.52|13.38|94|Kirchhoff's circuit laws|Kirchhoff's law of thermal radiation
Jenny Lind|Swedish opera singer|1887-11-02|1820-10-06|Malvern|52.11|-2.33|62
Gustav Fechner|German scientist|1887-11-18|1801-04-19|Leipzig|51.34|12.37|63
Louisa May Alcott|American novelist|1888-03-06|1832-11-29|Boston|42.36|-71.06|114|Little Women|Jo's Boys
Matthew Arnold|British poet and cultural critic|1888-04-15|1822-12-24|Liverpool|53.41|-2.99|75|Sohrab and Rustum|On Translating Homer
Theodor Storm|German writer|1888-07-04|1817-09-14|Hanerau-Hademarschen|54.13|9.42|60|The Rider on the White Horse
Rudolf Clausius|German mathematical physicist and professor|1888-08-24|1822-01-02|Bonn|50.74|7.1|80|Clausius–Clapeyron relation|Clausius theorem
Nikolay Przhevalsky|Russian soldier, explorer, & geographer|1888-11-01|1839-04-12|Karakol|42.49|78.39|60
Carl Zeiss|German optical physicist|1888-12-03|1816-09-11|Jena|50.93|11.59|62
Jules Amédée Barbey d'Aurevilly|French writer|1889-04-23|1808-11-02|Paris|48.86|2.31|53|Les Diaboliques|The Bewitched
Mihai Eminescu|Romanian poet, novelist and journalist|1889-06-15|1850-01-15|Bucharest|44.41|26.1|89|Luceafărul
Maria Mitchell|American astronomer|1889-06-29|1818-08-01|Lynn|42.47|-70.95|55
Wilkie Collins|British writer|1889-09-23|1824-01-08|London|51.51|-0.13|69|The Moonstone|The Woman in White
James Prescott Joule|English physicist and brewer|1889-10-11|1818-12-24|Sale|53.42|-2.32|138|thermodynamics
Robert Browning|English poet and playwright|1889-12-12|1812-05-07|Venice|45.44|12.33|98|The Ring and the Book
Gottfried Keller|Swiss poet and writer of German literature|1890-07-15|1819-07-19|Zurich|47.37|8.54|65|Green Henry|The People of Seldwyla
Vincent van Gogh|Dutch painter|1890-07-29|1853-03-30|Auvers-sur-Oise|49.07|2.17|268|The Starry Night|The Potato Eaters
Jean-Baptiste Alphonse Karr|French critic, journalist, and novelist|1890-09-29|1808-11-24|Saint-Raphaël|43.42|6.77|48
Richard Francis Burton|British explorer, army officer, writer and scholar|1890-10-20|1821-03-19|Trieste|45.65|13.77|72
Carlo Collodi|Italian writer|1890-10-26|1826-11-24|Florence|43.77|11.25|88|The Adventures of Pinocchio|I racconti delle fate
César Franck|Belgian-French composer and organist|1890-11-08|1822-12-10|boulevard Saint-Michel|48.85|2.34|58|Symphony in D minor|Les Djinns
Sofia Kovalevskaya|Russian mathematician|1891-02-10|1850-01-15|Stockholm|59.33|18.07|94|Cauchy–Kowalevski theorem|integrable rigid body
Georges Seurat|French painter|1891-03-29|1859-12-02|boulevard de Magenta|48.87|2.36|85|Bathers at Asnières
Pedro Antonio de Alarcón|Nineteenth-century Spanish novelist|1891-07-19|1833-03-10|Madrid|40.42|-3.7|73
Ivan Goncharov|Russian novelist and official|1891-09-27|1812-06-18|Saint Petersburg|59.95|30.32|88|Oblomov|The Same Old Story
Herman Melville|American writer and poet|1891-09-28|1819-08-01|New York|40.71|-74.01|133|Moby-Dick
Arthur Rimbaud|French poet|1891-11-10|1854-10-20|Marseille|43.3|5.38|145|A Season in Hell|Le Bateau ivre
John Couch Adams|English mathematician and astronomer|1892-01-21|1819-06-05|Cambridge|52.21|0.12|70|tidal acceleration|discovery of Neptune
Walt Whitman|American poet, essayist and journalist|1892-03-26|1819-05-31|Little Saint James|18.3|-64.83|152|Leaves of Grass|O Captain! My Captain!
Ernest Renan|French philosopher and writer|1892-10-02|1823-02-28|Paris|48.85|2.34|83|Life of Jesus|History of the Origins of Christianity
Alfred Tennyson|British Poet Laureate|1892-10-06|1809-08-06|West Berkshire|51.4|-1.32|118|The Lady of Shalott|The Charge of the Light Brigade
Werner von Siemens|German electrical engineer, inventor and industrialist|1892-12-06|1816-12-13|Charlottenburg|52.52|13.3|67
Richard Owen|English biologist and paleontologist|1892-12-18|1804-07-20|London|51.51|-0.13|65|Natural History Museum
José Zorrilla|Spanish poet, writer, fighter|1893-01-23|1817-02-21|Madrid|40.42|-3.7|69|Don Juan Tenorio
Hippolyte Taine|French literary critic and historian|1893-03-05|1828-04-21|Paris|48.85|2.33|79|Philosophie de l'art
Guy de Maupassant|French writer|1893-07-06|1850-08-05|Passy|48.86|2.28|157|Bel-Ami|Boule de Suif
Charles Gounod|French composer|1893-10-18|1818-06-17|Saint-Cloud|48.85|2.22|79|Faust|Roméo et Juliete
Jan Matejko|Polish painter|1893-11-01|1838-06-24|Kraków|50.06|19.94|62|Stańczyk|Battle of Grunwald
Pyotr Ilyich Tchaikovsky|Russian composer|1893-11-06|1840-05-07|Saint Petersburg|59.94|30.31|193|Swan Lake|The Nutcracker
Heinrich Hertz|German physicist|1894-01-01|1857-02-22|Bonn|50.74|7.1|112
Charles Marie René Leconte de Lisle|French poet|1894-07-17|1818-10-22|Louveciennes|48.86|2.12|61|Poèmes antiques|Poèmes tragiques
Hermann von Helmholtz|German physicist and physiologist|1894-09-08|1821-08-31|Charlottenburg|52.52|13.3|86|conservation of energy|Helmholtz free energy
Oliver Wendell Holmes|American poet and physician|1894-10-07|1809-08-29|Boston|42.36|-71.06|64|The Autocrat of the Breakfast-Table|Old Ironsides
Robert Louis Stevenson|Scottish novelist and poet|1894-12-03|1850-11-13|Tuamasaga|-13.92|-171.8|156|Treasure Island|Strange Case of Dr Jekyll and Mr Hyde
Christina Rossetti|English poet|1894-12-29|1830-12-05|London|51.51|-0.13|66
Frederick Douglass|African-American social reformer, writer, and abolitionist|1895-02-20|1818-02-14|Washington|38.9|-77.04|96
Berthe Morisot|French painter|1895-03-02|1841-01-14|Paris|48.86|2.35|81|The Cradle|The Psyche mirror
Thomas Henry Huxley|British biologist and comparative anatomist|1895-06-29|1825-05-04|Eastbourne|50.77|0.29|110
Friedrich Engels|German philosopher, sociologist and economist|1895-08-05|1820-11-28|London|51.51|-0.13|202|The Communist Manifesto|The German Ideology
Louis Pasteur|French chemist and microbiologist|1895-09-28|1822-12-27|Marnes-la-Coquette|48.83|2.18|216|pasteurization|Pasteur Institute
Alexandre Dumas fils|French writer and dramatist|1895-11-27|1824-07-27|Marly-le-Roi|48.87|2.09|107|The Lady of the Camellias
Paul Verlaine|French poet|1896-01-08|1844-03-30|Paris|48.86|2.35|119
Clara Schumann|German musician and composer|1896-05-20|1819-09-13|Frankfurt|50.11|8.68|83|Piano Concerto No. 1|Piano Trio
Harriet Beecher Stowe|American abolitionist and author|1896-07-01|1811-06-14|Hartford|41.76|-72.69|120|Uncle Tom's Cabin|A Key to Uncle Tom's Cabin
August Kekulé|German organic chemist|1896-07-13|1829-09-07|Bonn|50.74|7.1|71
Otto Lilienthal|German aviation pioneer|1896-08-10|1848-05-23|Berlin|52.52|13.38|64|Composition Toy Building-Block (US233780A)
Anton Bruckner|Austrian composer|1896-10-11|1824-09-04|Vienna|48.21|16.37|92|Symphony No. 9|Symphony No. 7
Alfred Nobel|Swedish chemist and inventor|1896-12-10|1833-10-21|Sanremo|43.82|7.78|193|dynamite
Karl Weierstraß|German mathematician|1897-02-19|1815-10-31|Berlin|52.52|13.38|86|list of things named after Karl Weierstrass
James Joseph Sylvester|English mathematician|1897-03-15|1814-09-03|London|51.51|-0.13|50|Sylvester's law of inertia|Sylvester's sequence
Johannes Brahms|German composer|1897-04-03|1833-05-07|Vienna|48.21|16.37|163|Hungarian Dances|A German Requiem
Edward Drinker Cope|American paleontologist, geologist, and biologist|1897-04-12|1840-07-28|Philadelphia|39.95|-75.16|52
Minna Canth|Finnish writer, editor|1897-05-12|1844-03-19|Kuopio|62.89|27.68|44
Alphonse Daudet|French novelist, playwright, and poet|1897-12-16|1840-05-13|Paris|48.86|2.35|107|Letters From My Windmill|Tartarin of Tarascon
Lewis Carroll|British author and scholar|1898-01-14|1832-01-27|Guildford|51.25|-0.55|157|Alice's Adventures in Wonderland|Through the Looking-Glass
Johann Jakob Balmer|Swiss mathematician|1898-03-12|1825-05-01|Basel|47.56|7.59|54|Balmer series|Balmer jump
Ivan Shishkin|Russian landscape painter|1898-03-20|1831-01-25|Saint Petersburg|59.95|30.32|64|Morning in a Pine Forest
Syed Ahmad Khan|Indian Muslim reformer and social activist|1898-03-27|1817-10-17|Aligarh|27.88|78.08|58
Stéphane Mallarmé|French Symbolist poet|1898-09-09|1842-03-18|Valvins|48.43|2.74|89
Theodor Fontane|German novelist and poet|1898-09-20|1819-12-30|Berlin|52.52|13.38|78|Effi Briest|Ramblings through Brandenburg
Alfred Sisley|French, British painter|1899-01-29|1839-10-30|Moret-sur-Loing|48.37|2.81|80|Flooding at Port-Marly|Le chemin de la Machine, Louveciennes
Sophus Lie|Norwegian mathematician|1899-02-18|1842-12-17|Oslo|59.91|10.73|53|Lie group|Lie algebra
Ludwig Büchner|German philosopher and scientist|1899-05-01|1824-03-29|Darmstadt|49.87|8.65|37
Rosa Bonheur|French artist|1899-05-25|1822-03-16|Thomery|48.41|2.79|51|The Horse Fair|Ploughing in the Nivernais
Johann Strauss II|Austrian composer|1899-06-03|1825-10-25|Vienna|48.21|16.37|90|The Blue Danube|Die Fledermaus
Robert Bunsen|German chemist|1899-08-16|1811-03-30|Heidelberg|49.41|8.69|81
John Ruskin|English writer and art critic|1900-01-20|1819-02-08|Coniston|54.37|-3.07|118|Unto This Last|The Seven Lamps of Architecture
Gottlieb Daimler|German engineer and industrialist|1900-03-06|1834-03-17|Bad Cannstatt|48.81|9.21|76
Ivan Aivazovsky|Armenian marine painter|1900-05-02|1817-07-29|Feodosiia|45.05|35.38|73|The Ninth Wave|Brig “Mercury” Attacked by Two Turkish Ships
Stephen Crane|American novelist, short story writer, poet, and journalist|1900-06-05|1871-11-01|Badenweiler|47.8|7.67|64|The Red Badge of Courage
Wilhelm Steinitz|Austrian-American chess player|1900-08-12|1836-05-14|New York|40.71|-74.01|74
Friedrich Nietzsche|German philosopher|1900-08-25|1844-10-15|Weimar|50.98|11.33|257|Thus Spoke Zarathustra|The Birth of Tragedy
Oscar Wilde|Irish poet, playwright, and aesthete|1900-11-30|1854-10-16|Paris|48.86|2.35|225|The Picture of Dorian Gray|The Importance of Being Earnest
Arnold Böcklin|Swiss painter, draftsman, graphic artist and sculptor|1901-01-16|1827-10-16|Fiesole|43.8|11.3|56|Isle of the Dead|Self-Portrait with Death Playing the Fiddle
Giuseppe Verdi|Italian opera composer|1901-01-27|1813-10-10|Milan|45.47|9.19|181|La traviata|Aida
Jacobus Henricus van 't Hoff|Dutch physical and organic chemist|1901-03-01|1852-08-30|Steglitz|52.47|13.33|99
Leopoldo Alas|Spanish author|1901-06-13|1852-04-25|Oviedo|43.36|-5.85|73|La Regenta
Johanna Spyri|Swiss writer|1901-07-07|1827-06-12|Zurich|47.37|8.54|70|Heidi
Henri de Toulouse-Lautrec|French painter and illustrator|1901-09-09|1864-11-24|Saint-André-du-Bois|44.6|-0.18|98|At the Moulin Rouge|La Toilette
Bret Harte|American writer and poet|1902-05-05|1836-08-25|London|51.51|-0.13|49|The Luck of Roaring Camp|The Outcasts of Poker Flat
Jacint Verdaguer|Catalan writer and poet|1902-06-10|1845-05-17|Vallvidrera|41.41|2.11|65|L'Atlàntida|Canigó
Samuel Butler|English novelist and critic|1902-06-18|1835-12-04|Westminster|51.5|-0.14|72
Rudolf Virchow|German doctor, anthropologist, public health activist, pathologist, prehistorian|1902-09-05|1821-10-13|Berlin|52.52|13.38|78
Levi Strauss|German-Jewish-born American businessman|1902-09-26|1829-02-26|San Francisco|37.77|-122.42|52
Émile Zola|French novelist, journalist, playwright, and poet|1902-09-29|1840-04-02|Paris|48.88|2.34|167|Nana
Sir George Stokes, 1st Baronet|Irish mathematician and physicist|1903-02-01|1819-08-13|Cambridge|52.21|0.12|59|Navier–Stokes equations|Stokes' theorem
Josiah Willard Gibbs|American scientist|1903-04-28|1839-02-11|New Haven|41.31|-72.92|75|Gibbs free energy|Gibbs' phase rule
Paul Gauguin|French painter and printmaker|1903-05-08|1848-06-07|Atuona|-9.8|-139.04|138|The Yellow Christ
James McNeill Whistler|American painter|1903-07-17|1834-07-10|Chelsea|51.49|-0.17|70|Whistler's Mother|Symphony in White, No. 1: The White Girl
Camille Pissarro|Danish-French painter|1903-11-13|1830-07-10|Paris|48.86|2.35|94|Pont Boieldieu in Rouen, Rainy Weather|Hay Harvest at Éragny
Herbert Spencer|English philosopher and political theorist|1903-12-08|1820-04-27|Brighton|50.82|-0.14|121|Social Statics|The Study of Sociology
Antonín Dvořák|Czech composer|1904-05-01|1841-09-08|New Town|50.08|14.43|154|Symphony No. 9|Rusalka
Henry Morton Stanley|British journalist and explorer|1904-05-10|1841-01-28|Westminster|51.5|-0.14|80
Theodor Herzl|Austro-Hungarian journalist, writer, and father of modern political Zionism|1904-07-03|1860-05-02|Reichenau an der Rax|47.7|15.83|104
Anton Chekhov|Russian dramatist and author|1904-07-15|1860-01-29|Badenweiler|47.8|7.67|240|Three Sisters|The Cherry Orchard
Kate Chopin|American author|1904-08-22|1850-02-08|St. Louis|38.63|-90.2|58|The Awakening|At the Cadian Ball
Niels Ryberg Finsen|Faroese-Danish physician and Nobel laureate|1904-09-24|1860-12-15|Copenhagen|55.68|12.57|69
Louise Michel|French author and anarchist|1905-01-09|1830-05-29|Marseille|43.3|5.38|67|La Commune|The Red Virgin: Memoirs of Louise Michel
Ernst Abbe|German physicist|1905-01-14|1840-01-23|Jena|50.93|11.59|67|Abbe number|Abbe refractometer
Lew Wallace|American novelist, author of Ben-Hur|1905-02-15|1827-04-10|Crawfordsville|40.04|-86.9|49|Ben-Hur: A Tale of the Christ
Jules Verne|French writer|1905-03-24|1828-02-08|Amiens|49.89|2.3|190|Around the World in Eighty Days|Twenty Thousand Leagues Under the Sea
Élisée Reclus|French geographer and writer|1905-07-04|1830-03-15|Torhout|51.07|3.1|57|L'Homme et la Terre|History of a Mountain
William-Adolphe Bouguereau|French academic painter|1905-08-19|1825-11-30|La Rochelle|46.16|-1.15|63|The Birth of Venus|Dante and Virgil in Hell
Aleksandr Popov|Russian physicist|1906-01-13|1859-03-16|Saint Petersburg|59.95|30.32|60
Pierre Curie|French physicist and chemist|1906-04-19|1859-05-15|Paris|48.86|2.35|132|radioactivity|piezoelectricity
Henrik Ibsen|Norwegian playwright and theatre director|1906-05-23|1828-03-20|Oslo|59.91|10.73|172|A Doll's House|Peer Gynt
Ludwig Boltzmann|Austrian physicist and philosopher|1906-09-05|1844-02-20|Duino|45.77|13.6|89|Boltzmann constant|Stefan-Boltzmann law
Raja Ravi Varma|Indian painter from Kerala|1906-10-02|1848-04-29|Attingal|8.7|76.81|63|Shakuntala
Paul Cézanne|French painter|1906-10-22|1839-01-19|Aix-en-Provence|43.53|5.45|144|The Card Players|The Large Bathers
Dmitri Mendeleev|Russian chemist|1907-02-02|1834-02-08|Saint Petersburg|59.95|30.32|181|periodic table
Giosuè Carducci|Italian poet and literary critic|1907-02-16|1835-07-27|Bologna|44.49|11.34|124
Henri Moissan|French chemist|1907-02-20|1852-09-28|Paris|48.86|2.35|79
Edvard Grieg|Norwegian composer and pianist|1907-09-04|1843-06-15|Bergen|60.39|5.32|112|Peer Gynt
Sully Prudhomme|French poet, first Nobel laureate in Literature|1907-09-07|1839-03-16|Châtenay-Malabry|48.77|2.28|124
William Thomson, 1st Baron Kelvin|British physicist and engineer|1907-12-17|1825-06-26|Largs|55.79|-4.86|99|ampere balance|Kelvin probe force microscope
Wilhelm Busch|German painter, poet and cartoonist|1908-01-09|1832-04-15|Mechtshausen|51.92|10.11|67|Max and Moritz
Edmondo de Amicis|Italian writer|1908-03-11|1846-10-21|Bordighera|43.78|7.67|69|Heart
Nikolai Rimsky-Korsakov|Russian composer|1908-06-21|1844-03-18|Plyussky District|58.43|29.37|93|Scheherazade|The Golden Cockerel
Radoje Domanović|Serbian writer|1908-08-17|1873-02-16|Belgrade|44.82|20.46|69|The Leader
Antoine Henri Becquerel|French physicist|1908-08-25|1852-12-15|Le Croisic|47.29|-2.51|111|natural radioactivity
Pablo de Sarasate|Spanish violinist and composer|1908-09-20|1844-03-10|Biarritz|43.48|-1.56|76|Zigeunerweisen|Carmen Fantasy
Hermann Minkowski|German mathematician and physicist|1909-01-12|1864-06-22|Göttingen|51.53|9.94|77|Minkowski spacetime|Minkowski inequality
Algernon Charles Swinburne|English poet, playwright and novelist|1909-04-10|1837-04-05|London|51.51|-0.13|61|Poems and Ballads|Atalanta in Calydon
Isaac Albéniz|Spanish composer|1909-05-18|1860-05-29|Cambo-les-Bains|43.36|-1.4|87|Iberia|Asturias
George Meredith|British novelist and poet|1909-05-18|1828-02-12|Dorking|51.23|-0.33|59
Cesare Lombroso|Italian psychiatrist, physician, and criminologist|1909-10-19|1835-11-06|Turin|45.08|7.68|59|Criminal Man|Palimsesti del carcere
Francisco Tárrega|Spanish composer and classical guitarist|1909-12-15|1852-11-21|Barcelona|41.38|2.18|76|Recuerdos de la Alhambra|Capricho árabe
Mark Twain|American author and humorist|1910-04-21|1835-11-30|Redding|41.3|-73.39|253|The Adventures of Tom Sawyer|Adventures of Huckleberry Finn
Bjørnstjerne Bjørnson|Norwegian writer|1910-04-26|1832-12-08|Paris|48.86|2.35|126
Jules Renard|French author|1910-05-22|1864-02-22|Paris|48.86|2.35|74
Robert Koch|German physician, bacteriologist|1910-05-27|1843-12-11|Baden-Baden|48.76|8.24|126|Koch's postulates
Florence Nightingale|English social reformer, statistician, and founder of modern nursing|1910-08-13|1820-05-12|London|51.51|-0.13|153
William James|American philosopher, psychologist, and pragmatist|1910-08-26|1842-01-11|Tamworth|43.86|-71.26|126|The Varieties of Religious Experience|The Principles of Psychology
Leo Tolstoy|Russian author|1910-11-20|1828-09-09|Astapovo|53.21|39.54|283|Anna Karenina|War and Peace
Francis Galton|English polymath|1911-01-17|1822-02-16|Grayshott|51.11|-0.75|74|bean machine|Hereditary Genius
Emilio Salgari|Italian writer|1911-04-25|1862-08-21|Turin|45.08|7.68|56|The Black Corsair|The Tigers of Mompracem
Gustav Mahler|Austrian late-Romantic composer|1911-05-18|1860-07-07|Vienna|48.21|16.37|154|Symphony No. 2|Symphony No. 8
Wilhelm Dilthey|German historian, psychologist, sociologist, student of hermeneutics|1911-10-01|1833-11-19|Kastelruth|46.57|11.56|57
Alfred Binet|French psychologist and inventor of the first usable intelligence test|1911-10-18|1857-07-08|Paris|48.86|2.35|58
Joseph Dalton Hooker|British botanist, lichenologist, and surgeon|1911-12-10|1817-06-30|Sunningdale|51.4|-0.63|54
Robert Falcon Scott|Royal Navy officer and explorer|1912-03-29|1868-06-06|Ross Ice Shelf|-81.5|-175|82
Karl May|German writer|1912-03-30|1842-02-25|Radebeul|51.1|13.67|70|Winnetou
Bram Stoker|Irish novelist and short story writer|1912-04-20|1847-11-08|London|51.51|-0.13|107|Dracula|The Snake's Pass
August Strindberg|Swedish writer and painter|1912-05-14|1849-01-22|Stockholm|59.34|18.06|119|Miss Julie|The Father
Bolesław Prus|Polish novelist|1912-05-19|1847-08-20|Warsaw|52.23|21.01|63|The Doll
Henri Poincaré|French mathematician, physicist and engineer|1912-07-17|1854-04-29|Paris|48.86|2.35|131|Poincaré conjecture|Poincaré group
Ferdinand de Saussure|Swiss linguist and philosopher|1913-02-22|1857-11-26|Vufflens-le-Château|46.53|6.47|108|structural linguistics|Course in General Linguistics
Lesya Ukrainka|Ukrainian poet, writer and feminist|1913-08-01|1871-02-25|Surami|42.02|43.56|96|The Forest Song
Rudolf Diesel|German inventor and mechanical engineer|1913-09-30|1858-03-18|English Channel|50|-2|95
Alfred Russel Wallace|British naturalist, explorer, geographer, anthropologist and biologist|1913-11-07|1823-01-08|Broadstone|50.76|-1.99|107|Land Nationalisation Society
Frédéric Mistral|Provençal writer, poet, lexicographer and founder of Le Félibrige|1914-03-25|1830-09-08|Maillane|43.83|4.78|124|Mirèio|Lou Tresor dóu Felibrige
Paul Heyse|German writer|1914-04-02|1830-03-15|Munich|48.14|11.57|105
Charles Sanders Peirce|American philosopher, logician, mathematician, and scientist|1914-04-19|1839-09-10|Milford|41.32|-74.8|81|Photometric Researches
Bertha von Suttner|Austrian novelist, radical pacifist, editor|1914-06-21|1843-06-09|Vienna|48.21|16.37|109
August Macke|German painter of the expressionist group Der Blaue Reiter|1914-09-26|1887-01-03|Souain-Perthes-lès-Hurlus|49.18|4.54|64|Portrait with Apples|Girls under Trees
Georg Trakl|Austrian poet|1914-11-03|1887-02-03|Kraków|50.06|19.94|62|Grodek
Frederick Winslow Taylor|American mechanical engineer|1915-03-21|1856-03-20|Philadelphia|39.95|-75.16|58
Alexander Scriabin|Russian composer and pianist|1915-04-27|1872-01-06|Moscow|55.75|37.62|79
Henry Moseley|English physicist|1915-08-10|1887-11-23|Gallipoli|40.35|26.45|55
Paul Ehrlich|Jewish-German physician and scientist|1915-08-20|1854-03-14|Bad Homburg vor der Höhe|50.23|8.61|86
Alois Alzheimer|German psychiatrist and neuropathologist|1915-12-19|1864-06-14|Wrocław|51.11|17.03|64
Ernst Mach|Austrian physicist|1916-02-19|1838-02-18|Munich|48.14|11.57|92
Henry James|American and British writer|1916-02-28|1843-04-15|Chelsea|51.49|-0.17|101|The Turn of the Screw|The Portrait of a Lady
Ivan Franko|Ukrainian poet and writer|1916-05-28|1856-08-27|Lviv|49.84|24.03|86|Kameniari
Élie Metchnikoff|Russian-French immunologist, embryologist, biologist|1916-07-15|1845-05-15|Paris|48.86|2.35|90
William Ramsay|Scottish chemist|1916-07-23|1852-10-02|High Wycombe|51.62|-0.75|94
Henryk Sienkiewicz|Polish writer, novelist, journalist, philanthropist and Nobel Prize laureate|1916-11-15|1846-05-05|Vevey|46.47|6.85|140|Quo Vadis|With Fire and Sword
Jack London|American author, journalist and social activist|1916-11-22|1876-01-12|Glen Ellen|38.36|-122.52|147|The Call of the Wild|Martin Eden
Octave Mirbeau|French writer, art critic and journalist|1917-02-16|1848-02-16|Paris|48.87|2.31|161|The Diary of a Chambermaid
Scott Joplin|American composer, musician, pianist|1917-04-01|1868-11-24|Manhattan|40.73|-73.99|65|The Entertainer|Maple Leaf Rag
L. L. Zamenhof|Polish-Jewish physician and inventor of Esperanto|1917-04-14|1859-12-15|Warsaw|52.23|21.01|144|Esperanto|Fundamento de Esperanto
Emil Theodor Kocher|Swiss surgeon and Nobel laureate|1917-07-27|1841-08-25|Bern|46.95|7.45|65
Adolf von Baeyer|German chemist|1917-08-20|1835-10-31|Munich|48.14|11.57|79
Edgar Degas|French Impressionist artist|1917-09-27|1834-07-19|Paris|48.86|2.35|120|The Ballet Class|Count Lepic and His Daughters
Émile Durkheim|French sociologist|1917-11-15|1858-04-15|Paris|48.86|2.35|125|The Elementary Forms of the Religious Life|The Division of Labour in Society
Auguste Rodin|French sculptor|1917-11-17|1840-11-12|Meudon|48.81|2.24|131|The Thinker|The Burghers of Calais
Georg Cantor|German mathematician, inventor of set theory|1918-01-06|1845-03-03|Halle|51.48|11.97|115|list of things named after Georg Cantor
Gustav Klimt|Austrian symbolist painter|1918-02-06|1862-07-14|Vienna|48.21|16.37|108|The Kiss|Portrait of Adele Bloch-Bauer I
Claude Debussy|French classical composer|1918-03-25|1862-08-22|Paris|48.86|2.28|132|Suite bergamasque|Pelléas et Mélisande
Karl Ferdinand Braun|German physicist|1918-04-20|1850-06-06|Brooklyn|40.65|-73.95|97
Georg Simmel|German sociologist, philosopher, and critic|1918-09-26|1858-03-01|Strasbourg|48.57|7.75|76|The Philosophy of Money|Sociology
Guillaume Apollinaire|French poet|1918-11-09|1880-08-26|Paris|48.86|2.35|109|Alcools
L. Frank Baum|American author of children's books|1919-05-06|1856-05-15|Hollywood|34.1|-118.33|75|The Wonderful Wizard of Oz|The Marvelous Land of Oz
Emil Fischer|German chemist|1919-07-15|1852-10-09|Berlin|52.52|13.38|90
Ernst Haeckel|German zoologist|1919-08-09|1834-02-16|Jena|50.93|11.59|107
Karl Adolph Gjellerup|Danish writer|1919-10-11|1857-06-02|Klotzsche|51.12|13.78|91
Alfred Werner|Swiss chemist and Nobel laureate|1919-11-15|1866-12-12|Zurich|47.37|8.54|74
Pierre-Auguste Renoir|French painter and sculptor|1919-12-03|1841-02-25|Cagnes-sur-Mer|43.66|7.15|116|Bal du moulin de la Galette|Luncheon of the Boating Party
Benito Pérez Galdós|Spanish realist novelist|1920-01-04|1843-05-10|Madrid|40.43|-3.72|101
Amedeo Modigliani|Italian painter and sculptor|1920-01-24|1884-07-12|Paris|48.85|2.34|88|Seated Nude|Ritratto di Lunia Czechowska con ventaglio
Robert Peary|American polar explorer|1920-02-20|1856-05-06|Washington|38.9|-77.04|65
Srinivasa Ramanujan|Indian mathematician|1920-04-26|1887-12-22|Kudanthaiyan|10.97|79.38|111|Landau–Ramanujan constant|Ramanujan's sum
Max Weber|German sociologist, philosopher, and political economist|1920-06-14|1864-04-21|Munich|48.14|11.57|176|Politics as a Vocation
Wilhelm Wundt|German physician, physiologist, philosopher and professor|1920-08-31|1832-08-16|Leipzig|51.34|12.37|92
Gabriel Lippmann|Luxembourgish physicist nationalized French|1921-07-13|1845-08-16|Atlantic Ocean|0|-30|94
Enrico Caruso|Italian opera singer|1921-08-02|1873-02-24|Naples|40.84|14.25|85
Alexander Blok|Russian poet|1921-08-07|1880-11-28|Saint Petersburg|59.95|30.32|104|The Twelve
Ivan Vazov|Bulgarian writer and poet|1921-09-22|1850-07-09|Sofia|42.7|23.32|69|Under the Yoke|Epic of the Forgotten
Camille Saint-Saëns|French composer, organist, conductor and pianist|1921-12-16|1835-10-09|Algiers|36.78|3.06|81|The Carnival of the Animals|Danse macabre
Vladimir Korolenko|Ukrainian-born Russian writer|1921-12-25|1853-07-27|Poltava|49.59|34.55|65
Ernest Shackleton|Anglo-Irish Antarctic explorer|1922-01-05|1874-02-15|Grytviken|-54.28|-36.51|76
Giovanni Verga|Italian writer|1922-01-27|1840-09-02|Catania|37.5|15.09|58|I Malavoglia|Mastro Don Gesualdo
Charles Louis Alphonse Laveran|French physician|1922-05-18|1845-06-18|Paris|48.86|2.35|74
Alexander Graham Bell|Scottish-born inventor of the telephone|1922-08-02|1847-03-03|Victoria County|46.4|-60.6|162|invention of telephone
Marcel Proust|French novelist, critic and essayist|1922-11-18|1871-07-10|Paris|48.86|2.28|194|In Search of Lost Time|In the Shadow of Young Girls in Flower
Eliezer Ben-Yehuda|Russian hebrew linguist, grammarian, journalist, lexicographer|1922-12-16|1858-01-07|Jerusalem|31.78|35.23|77|Ben-Yehuda dictionary
Jaroslav Hašek|Czech humorist, satirist, writer and anarchist|1923-01-03|1883-04-30|Lipnice nad Sázavou|49.61|15.41|96|The Good Soldier Švejk
Wilhelm Röntgen|German physicist|1923-02-10|1845-03-27|Munich|48.14|11.57|158|X-ray
Johannes Diderik van der Waals|Dutch physicist|1923-03-08|1837-11-23|Amsterdam|52.37|4.88|101|van der Waals radius|van der Waals equation
Sarah Bernhardt|French stage actress, painter and sculptor|1923-03-26|1844-10-23|Paris|48.88|2.31|195
Vilfredo Pareto|Italian economist and sociologist|1923-08-19|1848-07-15|Céligny|46.35|6.2|85|The Mind and Society
Gustave Eiffel|French chemical engineer and architect|1923-12-27|1832-12-15|Paris|48.86|2.35|101|Eiffel Tower|Statue of Liberty
Franz Kafka|Bohemian writer from Prague|1924-06-03|1883-07-03|Klosterneuburg|48.3|16.32|244|The Metamorphosis|The Trial
Joseph Conrad|Polish-British writer|1924-08-03|1857-12-03|Canterbury|51.28|1.08|134|Heart of Darkness|Lord Jim
Anatole France|French writer|1924-10-12|1844-04-16|Saint-Cyr-sur-Loire|47.4|0.68|162|Thaïs|The Gods Are Athirst
Frances Hodgson Burnett|English-American playwright and author|1924-10-29|1849-11-24|Plandome Manor|40.81|-73.7|75|The Secret Garden|Little Lord Fauntleroy
Giacomo Puccini|Italian opera composer|1924-11-29|1858-12-22|Brussels|50.85|4.35|149|Madama Butterfly|Tosca
Carl Spitteler|Swiss writer|1924-12-29|1845-04-24|Lucerne|47.05|8.31|96|Olympian Spring|Unser Schweizer Standpunkt
H. Rider Haggard|English adventure novelist|1925-05-14|1856-06-22|London|51.51|-0.13|70|King Solomon's Mines|She: A History of Adventure
Felix Klein|German mathematician, author of the Erlangen Program|1925-06-22|1849-04-25|Göttingen|51.53|9.94|72|Klein bottle|Klein four-group
Erik Satie|French composer and pianist|1925-07-01|1866-05-17|Paris|48.83|2.31|84|Gymnopédies|Gnossiennes
Gottlob Frege|German philosopher, logician, and mathematician|1925-07-26|1848-11-08|Bad Kleinen|53.77|11.47|92|Begriffsschrift|principle of compositionality
Władysław Reymont|Polish novelist|1925-12-05|1867-05-07|Warsaw|52.23|21.01|109|The Peasants|The Promised Land
Sergei Yesenin|Russian poet|1925-12-28|1895-10-03|Saint Petersburg|59.95|30.32|112
Antoni Gaudí|Catalan architect|1926-06-10|1852-06-25|Barcelona|41.38|2.18|159|Park Güell
Mary Cassatt|American painter and printmaker|1926-06-14|1844-05-22|Le Mesnil-Théribus|49.3|1.99|93|The Child's Bath|Woman with a Pearl Necklace in a Loge
Rudolf Christoph Eucken|German philosopher|1926-09-15|1846-01-05|Jena|50.93|11.59|102
Harry Houdini|Hungarian-born American illusionist, escapologist, and stunt performer|1926-10-31|1874-03-24|Detroit|42.33|-83.05|97
Claude Monet|French painter|1926-12-05|1840-11-14|Giverny|49.08|1.53|160|Impression, Sunrise|Water Lilies
Rainer Maria Rilke|Austrian poet and writer|1926-12-29|1875-12-04|Montreux|46.44|6.91|136|Duino Elegies|Die Aufzeichnungen des Malte Laurids Brigge
Georg Brandes|Danish literature critic and scholar|1927-02-19|1842-02-04|Copenhagen|55.68|12.57|54
Juan Gris|Spanish artist|1927-05-11|1887-03-23|Boulogne-Billancourt|48.84|2.24|91|The Bottle of Anís del Mono|Portrait of Pablo Picasso
Albrecht Kossel|German biochemist and pioneer in the study of genetics|1927-07-05|1853-09-16|Heidelberg|49.41|8.69|66
Ryūnosuke Akutagawa|Japanese writer|1927-07-24|1892-03-01|Kita|35.75|139.73|98|Rashōmon|In a Grove
Isadora Duncana|American dancer and choreographer|1927-09-14|1877-05-26|Nice|43.7|7.27|109
Svante August Arrhenius|Swedish astronomer, chemist and physicist|1927-10-02|1859-02-19|Stockholm|59.33|18.07|104
Thomas Hardy|English novelist and poet|1928-01-11|1840-06-02|Dorchester|50.71|-2.44|120|Tess of the d'Urbervilles|Far from the Madding Crowd
Hendrik Lorentz|Dutch physicist|1928-02-04|1853-07-18|Haarlem|52.38|4.64|117|Lorentz force|Lorentz transformation
Theodore William Richards|American chemist and Nobel laureate|1928-04-02|1868-01-31|Cambridge|42.38|-71.11|63
Max Scheler|German philosopher|1928-05-19|1874-08-22|Frankfurt|50.11|8.68|72
Roald Amundsen|Norwegian explorer; first person to reach the South Pole|1928-06-18|1872-07-16|Arctic Ocean|90|0|191|The North West passage
Wilhelm Wien|German physicist|1928-08-30|1864-01-13|Munich|48.14|11.57|96|Wien's displacement law|Wien approximation
Carl Benz|German automotive and engine designer and manufacturer|1929-04-04|1844-11-25|Ladenburg|49.47|8.61|112
Hugo von Hofmannsthal|Austrian novelist, librettist, poet, dramatist|1929-07-15|1874-02-01|Rodaun|48.13|16.26|73|Der Rosenkavalier|Elektra
Emile Berliner|German-born American inventor|1929-08-03|1851-05-20|Washington|38.9|-77.04|49
Richard Adolf Zsigmondy|Austrian chemist|1929-09-23|1865-04-01|Göttingen|51.53|9.94|69
Herman Hollerith|American statistician and inventor|1929-11-17|1860-02-29|Washington|38.9|-77.04|59|punched card
D. H. Lawrence|English writer and poet|1930-03-02|1885-09-11|Vence|43.72|7.11|108|Lady Chatterley's Lover|Sons and Lovers
Vladimir Mayakovsky|Russian and Soviet poet|1930-04-14|1893-07-19|Moscow|55.75|37.62|125
Fridtjof Nansen|Norwegian polar explorer|1930-05-13|1861-10-10|Bærum|59.89|10.53|113
Arthur Conan Doyle|British writer and physician|1930-07-07|1859-05-22|Crowborough|51.06|0.16|185|The Lost World|canon of Sherlock Holmes
Ilya Repin|Russian-empire painter of Ukrainian birth|1930-09-29|1844-08-05|Repino|60.17|29.86|92|Reply of the Zaporozhian Cossacks|Barge Haulers on the Volga
Christiaan Eijkman|Dutch physician|1930-11-05|1858-08-11|Utrecht|52.09|5.12|67
Alfred Wegener|German climatologist and geophysicist|1930-11-15|1880-11-01|Greenland|72|-40|87|The Origin of continents and oceans
Anna Pavlova|Russian ballet dancer|1931-01-23|1882-02-12|The Hague|52.08|4.31|87
Otto Wallach|German chemist|1931-02-26|1847-03-27|Göttingen|51.53|9.94|73|Wallach rearrangement
Theo van Doesburg|Dutch architect, painter, draughtsman and writer|1931-03-07|1883-08-30|Davos|46.81|9.84|60|Rhythm of a Russian dance|Counter-composition XX
Akseli Gallen-Kallela|Finnish painter|1931-03-07|1865-04-26|Stockholm|59.33|18.07|53|Lemminkäinen's Mother|The Defense of the Sampo
F. W. Murnau|German film director|1931-03-11|1888-12-28|Santa Barbara|34.43|-119.71|54
Arnold Bennett|English writer|1931-03-27|1867-05-27|London|51.51|-0.13|55|Those United States
Erik Axel Karlfeldt|Swedish poet|1931-04-08|1864-07-20|Stockholm|59.34|18.07|87
Kahlil Gibran|Syrian-American writer, poet, and painter|1931-04-10|1883-01-06|New York|40.71|-74.01|158|The Prophet|Broken Wings
Albert A. Michelson|American physicist and Nobel laureate|1931-05-09|1852-12-19|Pasadena|34.15|-118.14|106
Kitasato Shibasaburō|Japanese bacteriologist, immunologist|1931-06-13|1853-01-29|Tokyo|35.68|139.77|53
Lili Elbe|Danish painter|1931-09-13|1882-12-28|Dresden|51.05|13.74|52
Thomas Edison|American inventor and businessman|1931-10-18|1847-02-11|West Orange|40.8|-74.24|257|incandescent light bulb|phonograph
Arthur Schnitzler|Austrian writer|1931-10-21|1862-05-15|Vienna|48.21|16.37|84|Dream Story|Merry-Go-Round
Gustave Le Bon|French psychologist|1931-12-13|1841-05-07|Paris|48.86|2.35|85|The Crowd: A Study of the Popular Mind
Edgar Wallace|British crime writer, journalist and playwright|1932-02-10|1875-04-01|Beverly Hills|34.07|-118.4|61
George Eastman|American entrepreneur, inventor and photographer|1932-03-14|1854-07-12|Rochester|43.17|-77.61|66
Wilhelm Ostwald|Baltic German chemist|1932-04-04|1853-09-02|Großbothen|51.19|12.75|90|Ostwald process|law of dilution
Giuseppe Peano|Italian mathematician|1932-04-20|1858-08-27|Turin|45.08|7.68|66|Peano axioms|Peano curve
Kenneth Grahame|British novelist|1932-07-06|1859-03-08|Pangbourne|51.48|-1.09|53|The Wind in the Willows
Alberto Santos-Dumont|French-Brazilian aviation pioneer|1932-07-23|1873-07-20|Guarujá|-23.99|-46.26|57
Ronald Ross|British doctor, Nobel laureate, writer, and artist|1932-09-16|1857-05-13|London|51.51|-0.13|94
Max Wolf|German astrophotography pioneer|1932-10-03|1863-06-21|Heidelberg|49.41|8.69|56
Gustav Meyrink|Austrian writer and translator|1932-12-04|1868-01-19|Starnberg|48|11.34|54|The Golem|Walpurgisnacht
John Galsworthy|English novelist and playwright|1933-01-31|1867-08-14|London|51.51|-0.13|121|The Forsyte Saga|Strife
Konstantinos P. Cavafy|Greek-Egyptian poet and journalist|1933-04-29|1863-04-29|Alexandria|31.2|29.89|72|The Cavafy Publications 1891-1934
Adolf Loos|Austrian and Czech architect and art collector|1933-08-23|1870-12-10|Vienna|48.21|16.37|61|Looshaus|Villa Müller
Stefan George|German poet, editor, and translator|1933-12-04|1868-07-12|Minusio|46.18|8.82|56
Andrei Bely|Russian poet, writer and critic|1934-01-08|1880-10-26|Moscow|55.75|37.62|61|Petersburg|The Silver Dove
Fritz Haber|German chemist and Nobel laureate|1934-01-29|1868-12-09|Basel|47.56|7.59|95|chemical weapon|Haber-Bosch process
Siegbert Tarrasch|German chess player, chess writer, and chess theoretician|1934-02-17|1862-03-05|Schwabing|48.17|11.59|64
Edward Elgar|English composer|1934-02-23|1857-06-02|Worcester|52.19|-2.22|75|Pomp and Circumstance Marches|Enigma Variations
Gustav Holst|British composer|1934-05-25|1874-09-21|Ealing|51.51|-0.31|61|The Planets|In the Bleak Midwinter
Lev Vygotsky|Soviet psychologist|1934-06-10|1896-11-17|Moscow|55.75|37.62|83
Marie Curie|Polish-born French physicist and chemist|1934-07-04|1867-11-07|Sancellemoz|45.94|6.72|252|Treatise on Radioactivity
Marie Dressler|Canadian-American actress|1934-07-28|1868-11-09|Santa Barbara|34.43|-119.71|58
Santiago Ramón y Cajal|Spanish scientist|1934-10-17|1852-05-01|Madrid|40.42|-3.7|122
John James Rickard Macleod|Scottish physiologist, co-discoverer of insulin|1935-03-16|1876-09-06|Aberdeen|57.15|-2.1|67
Emmy Noether|German Jewish mathematician|1935-04-14|1882-03-23|Bryn Mawr|40.02|-75.32|97|Noether's theorem
Kazimir Malevich|Avant-garde painter, founder of Suprematism|1935-05-15|1879-02-23|Saint Petersburg|59.95|30.32|86|Black Square (1915)|Suprematist Composition: White on White
Hugo de Vries|Dutch botanist|1935-05-21|1848-02-16|Lunteren|52.09|5.62|60|Het leven der bloem|De ademhaling der planten
Carlos Gardel|Uruguayan-Argentine singer, songwriter, and actor|1935-06-24|1890-12-11|Medellín|6.25|-75.57|88
Paul Signac|French painter|1935-08-15|1863-11-11|Paris|48.85|2.33|64|Golfe Juan|Deux stylistes Rue du Caire
Will Rogers|American humorist and entertainer|1935-08-15|1879-11-04|Point Barrow|71.39|-156.36|60
Henri Barbusse|French author|1935-08-30|1873-05-17|Moscow|55.75|37.62|91|Under Fire
Konstantin Tsiolkovsky|Russian and Soviet rocket scientist and pioneer of the astronautic theory|1935-09-19|1857-09-17|Kaluga|54.53|36.27|104|Tsiolkovsky rocket equation
Fernando Pessoa|Portuguese poet, writer, and philosopher|1935-11-30|1888-06-13|Lisbon|38.71|-9.14|106|The Book of Disquiet
Charles Richet|French physiologist and Nobel laureate|1935-12-04|1850-08-26|Paris|48.86|2.35|73|Souvenirs d'un physiologiste
Victor Grignard|French chemist|1935-12-13|1871-05-06|Lyon|45.73|4.84|79
Alban Berg|Austrian composer|1935-12-24|1885-02-09|Vienna|48.21|16.37|60|Wozzeck|Lulu
Paul Bourget|French writer, playwright and critic|1935-12-25|1852-09-02|Paris|48.86|2.35|61|The noon demon|Un Divorce
Rudyard Kipling|English writer and poet|1936-01-18|1865-12-30|London|51.51|-0.13|190|The Jungle Book|Kim
Ivan Pavlov|Russian physiologist|1936-02-27|1849-09-26|Saint Petersburg|59.95|30.32|125
Charles Nicolle|French microbiologist|1936-02-28|1866-09-21|Tunis|36.8|10.18|69
Alexander Glazunov|Russian composer, music teacher and conductor|1936-03-21|1865-08-10|Paris|48.86|2.35|57|Saxophone Concerto|String Quartet No. 2
Oswald Spengler|German historian and philosopher|1936-05-08|1880-05-29|Munich|48.14|11.57|90|The Decline of the West
Robert E. Howard|American author|1936-06-11|1906-01-22|Cross Plains|32.13|-99.16|62|The Hour of the Dragon|Pigeons from Hell
Karl Kraus|Austrian playwright and publicist|1936-06-12|1874-04-28|Vienna|48.21|16.37|74|The Last Days of Mankind|Die Fackel
G. K. Chesterton|English author and Christian apologist|1936-06-14|1874-05-29|Beaconsfield|51.6|-0.63|119|Father Brown|The Man Who Was Thursday
Grazia Deledda|Italian novelist|1936-08-15|1871-09-27|Rome|41.89|12.48|122|Canne al vento|Elias Portolu
Federico García Lorca|Spanish poet, dramatist and prose writer|1936-08-19|1898-06-05|Víznar|37.23|-3.55|172|The House of Bernarda Alba|Blood Wedding
Premchand|Indian writer of Hindi and Urdu fiction|1936-10-08|1880-07-31|Varanasi|25.32|83.01|82|Godaan|Nirmala
Lu Xun|Chinese novelist and essayist|1936-10-19|1881-09-25|Shanghai|31.23|121.47|129|A Madman's Diary|The True Story of Ah Q
Luigi Pirandello|Italian dramatist, novelist, short story writer and poet|1936-12-10|1867-06-28|Rome|41.89|12.48|135|Six Characters in Search of an Author|Henry IV
Nikolai Ostrovsky|Ukrainian-Russian writer|1936-12-22|1904-09-29|Moscow|55.75|37.62|68|How the Steel Was Tempered
Miguel de Unamuno|Spanish poet|1936-12-31|1864-09-29|Salamanca|40.97|-5.66|121|Mist|Del sentimiento trágico de la vida
Lou Andreas-Salomé|German-Russian essayist, philosopher, and psychoanalyst|1937-02-05|1861-02-12|Göttingen|51.53|9.94|67
Yevgeny Zamyatin|Russian author|1937-03-10|1884-02-01|Paris|48.86|2.28|74|We
H. P. Lovecraft|American writer and editor|1937-03-15|1890-08-20|Providence|41.82|-71.41|118|The Call of Cthulhu|At the Mountains of Madness
Alfred Adler|Austrian psychotherapist|1937-05-28|1870-02-07|Aberdeen|57.15|-2.1|111|The Neurotic Constitution
Jean Harlow|American film actress|1937-06-07|1911-03-03|Los Angeles|34.05|-118.24|73|The Public Enemy|China Seas
J. M. Barrie|Scottish writer and playwright|1937-06-19|1860-05-09|Marylebone|51.52|-0.15|101|Peter Pan|The Little Minister
Amelia Earhart|American aviation pioneer and author|1937-07-02|1897-07-24|Pacific Ocean|0|-160|130
George Gershwin|American composer and pianist|1937-07-11|1898-09-26|Hollywood|34.1|-118.33|87|Rhapsody in Blue|Porgy and Bess
Guglielmo Marconi|Italian inventor and radio pioneer|1937-07-20|1874-04-25|Rome|41.89|12.48|130|Vatican Radio
Edith Wharton|American writer and designer|1937-08-11|1862-01-24|Saint-Brice-sous-Forêt|49|2.36|91|The Age of Innocence|The House of Mirth
Pierre de Coubertin|Founder of modern Olympic Games, pedagogue and historian|1937-09-02|1863-01-01|Geneva|46.2|6.15|116|modern pentathlon
Bessie Smith|American blues singer|1937-09-26|1894-04-15|Clarksdale|34.2|-90.57|58
Ernest Rutherford|New Zealand physicist|1937-10-19|1871-08-30|Cambridge|52.21|0.12|175
Maurice Ravel|French composer|1937-12-28|1875-03-07|Paris|48.86|2.28|107|Boléro|Daphnis et Chloé
Georges Méliès|French filmmaker and illusionist|1938-01-21|1861-12-08|Paris|48.86|2.35|81
Gabriele D'Annunzio|Italian writer and poet|1938-03-01|1863-03-12|Gardone Riviera|45.62|10.56|109|Il Piacere|The Maidens of the Rocks
Feodor Chaliapin|Russian opera singer and actor|1938-04-12|1873-02-13|Paris|48.86|2.35|60
César Vallejo|Peruvian writer|1938-04-15|1892-03-16|Paris|48.86|2.35|93|Trilce|Los heraldos negros
Muhammad Iqbal|Poet and philosopher from British India|1938-04-21|1877-11-09|Lahore|31.55|74.34|110|The Secrets of the Self|The Call of the Marching Bell
Edmund Husserl|German philosopher, known as the father of phenomenology|1938-04-27|1859-04-08|Freiburg im Breisgau|47.99|7.85|102|Logical Investigations|legitimacy
Charles Édouard Guillaume|Swiss physicist|1938-06-13|1861-02-15|Sèvres|48.82|2.21|87
Ernst Ludwig Kirchner|German painter, sculptor, engraver and printmaker|1938-06-15|1880-05-06|Davos|46.81|9.84|75|Berlin Street Scene|Half-Length Nude with Hat
Konstantin Stanislavski|Russian actor and theatre director|1938-08-07|1863-01-17|Moscow|55.75|37.62|86
Aleksandr Kuprin|Russian writer|1938-08-25|1870-09-07|Saint Petersburg|59.95|30.32|77|The Duel
Karl Kautsky|Czech-Austrian Marxist theorist|1938-10-17|1854-10-16|Amsterdam|52.37|4.88|70|Forerunners of Modern Socialism
Alfonsina Storni|Argentine writer and poet|1938-10-25|1892-05-29|Mar del Plata|-38|-57.55|83
Karel Čapek|Czech writer|1938-12-25|1890-01-09|Vinohrady|50.08|14.45|110|Krakatit
William Butler Yeats|Irish poet and playwright|1939-01-28|1865-06-13|Roquebrune-Cap-Martin|43.76|7.47|155
Antonio Machado|Spanish poet and essayist|1939-02-22|1875-07-26|Collioure|42.53|3.08|98|Campos de Castilla|Juan de Mairena
Joseph Roth|Austrian novelist and journalist|1939-05-27|1894-09-02|Paris|48.86|2.35|66|Radetzky March|Job
Alphonse Mucha|Czech painter, illustrator and graphic artist|1939-07-14|1860-07-24|Prague|50.1|14.39|70|The Slav Epic|Hradcany issue
Sigmund Freud|Austrian psychiatrist and founder of psychoanalysis|1939-09-23|1856-05-06|Hampstead|51.55|-0.17|254|The Interpretation of Dreams|id, ego and super-ego
Alice Brady|American actress|1939-10-28|1892-11-02|New York|40.71|-74.01|52
James Naismith|Canadian-American coach; inventor of basketball|1939-11-28|1861-11-06|Lawrence|38.97|-95.24|60
Douglas Fairbanks|American actor, screenwriter, director, and producer|1939-12-12|1883-05-23|Santa Monica|34.02|-118.48|61
Peter Behrens|German architect and designer|1940-02-27|1868-04-14|Berlin|52.52|13.38|54|AEG’s Turbine factory|Embassy of Germany, Saint Petersburg
Mikhail Bulgakov|Russian author|1940-03-10|1891-05-15|Moscow|55.75|37.62|120|The Master and Margarita|The Heart of a Dog
Selma Lagerlöf|Swedish writer|1940-03-16|1858-11-20|Sunne|59.83|13.13|157|The Wonderful Adventures of Nils|Gösta Berlings Saga
Verner von Heidenstam|Swedish writer|1940-05-20|1859-07-06|Motala|58.54|15.04|95
Paul Klee|German-Swiss artist|1940-06-29|1879-12-18|Muralto|46.17|8.8|98|Angelus Novus|Twittering Machine
J. J. Thomson|British physicist|1940-08-30|1856-12-18|Cambridge|52.21|0.12|121|plum pudding model
Walter Benjamin|German cultural critic, philosopher and social critic|1940-09-26|1892-07-15|Portbou|42.43|3.16|99|Theses on the Philosophy of History
Julius Wagner-Jauregg|Austrian doctor, Nobel prize laureate and psychiatrist|1940-09-27|1857-03-07|Vienna|48.21|16.37|60
F. Scott Fitzgerald|American writer|1940-12-21|1896-09-24|Hollywood|34.1|-118.33|124|The Great Gatsby|Tender Is the Night
Henri Bergson|French philosopher|1941-01-04|1859-10-18|Paris|48.86|2.35|139
Emanuel Lasker|German chess player and world champion|1941-01-11|1868-12-24|New York|40.71|-74.01|88|Lasca|Albin Countergambit, Lasker Trap
James Joyce|Irish novelist and poet|1941-01-13|1882-02-02|Zurich|47.37|8.54|210|Ulysses|A Portrait of the Artist as a Young Man
Frederick Banting|Canadian medical scientist and doctor|1941-02-21|1891-11-14|Musgrave Harbour|49.42|-53.96|78
Sherwood Anderson|American writer|1941-03-08|1876-09-13|Colón City|9.36|-79.9|68|Winesburg, Ohio
Virginia Woolf|English modernist writer|1941-03-28|1882-01-25|Lewes|50.87|0.01|178|To the Lighthouse|Mrs Dalloway
Annie Jump Cannon|American astronomer|1941-04-13|1863-12-11|Cambridge|42.38|-71.11|70|Harvard spectral classification
James George Frazer|Scottish social anthropologist|1941-05-07|1854-01-01|Cambridge|52.21|0.12|66|The Golden Bough
Ignacy Jan Paderewski|Polish pianist, composer and statesman|1941-06-29|1860-11-18|New York|40.71|-74.01|60
Rabindranath Tagore|Bengali poet, philosopher and polymath|1941-08-07|1861-05-07|Kolkata|22.57|88.37|251|Gitanjali|Gora
Paul Sabatier|French chemist|1941-08-14|1854-11-05|Toulouse|43.6|1.44|71|Sabatier reaction|Sabatier nickel
Marina Tsvetaeva|Russian poet|1941-08-31|1892-10-08|Yelabuga|55.77|52.03|100|Le Gars
Walther Nernst|German physical chemist and physicist|1941-11-18|1864-06-25|Bad Muskau|51.55|14.72|84
Amrita Sher-Gil|Hungarian-Indian painter|1941-12-05|1913-01-30|Lahore|31.55|74.34|63|Self-Portrait as Tahitian|Three Girls
Carole Lombard|American actress|1942-01-16|1908-10-06|Nevada|39|-117|66
Grant Wood|American painter|1942-02-13|1891-02-13|Iowa City|41.66|-91.53|54|American Gothic|Daughters of Revolution
Stefan Zweig|Austrian writer|1942-02-22|1881-11-28|Petrópolis|-22.5|-43.18|127|The Royal Game|Letter from an Unknown Woman
José Raúl Capablanca|Cuban chess player|1942-03-08|1888-11-19|Manhattan|40.73|-73.99|117
William Henry Bragg|British scientist|1942-03-12|1862-07-02|London|51.51|-0.13|101|X-ray diffraction
Robert Musil|Austrian philosophical writer|1942-04-15|1880-11-06|Geneva|46.2|6.15|88|The Man Without Qualities|The Confusions of Young Törless
Jean-Baptiste Perrin|French physicist|1942-04-17|1870-09-30|New York|40.71|-74.01|87|Les Atomes|Œuvres scientifiques de Jean Perrin
Lucy Maud Montgomery|Canadian writer|1942-04-24|1874-11-30|Toronto|43.67|-79.39|70|Anne of Green Gables|Anne of Avonlea
Bronisław Malinowski|Polish anthropologist and ethnographer based in England and the USA|1942-05-16|1884-04-07|New Haven|41.31|-72.92|66
John Barrymore|American actor|1942-05-29|1882-02-14|Los Angeles|34.05|-118.24|56
Yanka Kupala|Belarusian literary scholar, poet, playwright, publicist|1942-06-28|1882-07-07|Moscow|55.75|37.62|97
Richard Willstätter|German chemist|1942-08-03|1872-08-13|Muralto|46.17|8.8|68
Franz Boas|German-American anthropologist|1942-12-21|1858-07-09|New York|40.71|-74.01|68|The Mind of Primitive Man
Konstantin Balmont|Russian poet|1942-12-23|1867-06-15|Noisy-le-Grand|48.84|2.56|55|Let Us Be Like the Sun|Burning Buildings
George Washington Carver|African American botanist and inventor|1943-01-05|1864-01-01|Tuskegee|32.43|-85.71|68
Nikola Tesla|Serbian-American engineer and inventor|1943-01-07|1856-07-10|Manhattan|40.73|-73.99|221
Akira Matsunaga|Japanese association football player|1943-01-20|1914-09-21|Guadalcanal|-9.59|160.24|52
Nikolai Vavilov|Russian and Soviet botanist, geneticist, agronomist, and geographer|1943-01-26|1887-11-25|Saratov|51.53|46.03|62
David Hilbert|German mathematician|1943-02-14|1862-01-23|Göttingen|51.53|9.94|166|Hilbert's basis theorem|Geometry and the Imagination
Sergei Rachmaninoff|Russian composer, pianist and conductor|1943-03-28|1873-04-01|Beverly Hills|34.07|-118.4|92|Piano Concerto No. 2|Symphony No. 1
Otto Jespersen|Danish linguist|1943-04-30|1860-07-16|Roskilde|55.64|12.08|53
Karl Landsteiner|Jewish-Austrian biologist, physician and Nobel Prize laureate|1943-06-26|1868-06-14|New York|40.71|-74.01|86|blood type
Henrik Pontoppidan|Danish writer, Nobel Laureate|1943-08-21|1857-07-24|Gentofte|55.75|12.55|90
Pieter Zeeman|Dutch physicist|1943-10-09|1865-05-25|Amsterdam|52.37|4.88|102|Zeeman effect
Camille Claudel|French sculptor|1943-10-19|1864-12-08|Montfavet|43.94|4.87|54|The Waltz|The Mature Age
Edvard Munch|Norwegian painter|1944-01-23|1863-12-12|Oslo|59.91|10.73|122|Vampire|Death and the Child
Piet Mondrian|Dutch painter|1944-02-01|1872-03-07|New York|40.71|-74.01|90|Broadway Boogie Woogie|Victory Boogie Woogie
Leo Baekeland|Belgian American inventor|1944-02-23|1863-11-14|Beacon|41.5|-73.97|55|Bakelite
Antoine de Saint-Exupéry|French writer and aviator|1944-07-31|1900-06-29|île de Riou|43.18|5.39|172|The Little Prince|Night Flight
Sergei Prokudin-Gorskii|Russian chemist and photographer|1944-09-27|1863-08-30|Paris|48.86|2.35|56
Arthur Eddington|British astrophysicist|1944-11-22|1882-12-28|Cambridge|52.21|0.12|77|general relativity|Eddington luminosity
Filippo Tommaso Marinetti|Italian poet and editor, founder of the Futurist movement|1944-12-02|1876-12-22|Bellagio|45.99|9.26|67|Futurist Manifesto
Wassily Kandinsky|Avant-garde painter of Russian origin|1944-12-13|1866-12-04|Neuilly-sur-Seine|48.89|2.27|104|Composition VII
Romain Rolland|French author|1944-12-30|1866-01-29|Vézelay|47.47|3.75|141|Jean-Christophe|Péguy
Vladimir Vernadsky|Russian and Soviet mineralogist and geochemist|1945-01-06|1863-03-12|Moscow|55.75|37.62|71
Hans Fischer|German chemist|1945-03-31|1881-07-27|Munich|48.14|11.57|65
Ernst Cassirer|German philosopher|1945-04-13|1874-05-28|New York|40.71|-74.01|63
Käthe Kollwitz|German printmaker and sculptor|1945-04-22|1867-07-08|Moritzburg|51.16|13.68|60|Mother with her dead son|Woman with Dead Child
Paul Valéry|French poet, essayist, and philosopher|1945-07-20|1871-10-30|Paris|48.86|2.35|95|The Crisis of the Mind|Les principes d’an-archie pure et appliquée
Pietro Mascagni|Italian composer known for operas|1945-08-02|1863-12-07|Rome|41.89|12.48|70|Cavalleria rusticana|Iris
Robert H. Goddard|American physicist|1945-08-10|1882-10-05|Baltimore|39.29|-76.61|84
Franz Werfel|Austrian-Bohemian novelist, playwright and poet|1945-08-26|1890-09-10|Beverly Hills|34.07|-118.4|64|The Forty Days of Musa Dagh|The Song of Bernadette
Stefan Banach|Polish mathematician|1945-08-31|1892-03-30|Lviv|49.84|24.03|79|Banach space|Banach–Tarski paradox
Anton Webern|Austrian composer and conductor|1945-09-15|1883-12-03|Mittersill|47.27|12.47|60
Béla Bartók|Hungarian composer and pianist|1945-09-26|1881-03-25|New York|40.71|-74.01|106|Bluebeard's Castle|Concerto for Orchestra
Francis William Aston|British chemist|1945-11-20|1877-09-01|Cambridge|52.21|0.12|78|mass spectrometry
Thomas Hunt Morgan|American biologist and professor from Kentucky|1945-12-04|1866-09-25|Pasadena|34.15|-118.14|79
Theodore Dreiser|American novelist and journalist|1945-12-28|1871-08-27|Hollywood|34.1|-118.33|78
George Arliss|English actor, author, playwright and filmmaker|1946-02-05|1868-04-10|London|51.51|-0.13|54
Gilbert N. Lewis|American physical chemist|1946-03-23|1875-10-23|Berkeley|37.87|-122.27|66
Alexander Alekhine|Russian-French chess player|1946-03-24|1892-10-31|Estoril|38.71|-9.39|86
Teizo Takeuchi|Japanese association football player|1946-04-12|1908-11-06|the Soviet Union|65|90|52
John Maynard Keynes|British economist|1946-04-21|1883-06-05|Lewes|50.87|0.01|190|The Economic Consequences of the Peace
Gerhart Hauptmann|German dramatist, Nobel laureate in Literature|1946-06-06|1862-11-15|Jagniątków|50.82|15.61|123|The Weavers|The Rats
John Logie Baird|Scottish inventor and television pioneer|1946-06-14|1888-08-13|Bexhill-on-Sea|50.84|0.47|77
Gertrude Stein|American author|1946-07-27|1874-02-03|Neuilly-sur-Seine|48.89|2.27|84|The Autobiography of Alice B. Toklas|Four Saints in Three Acts
H. G. Wells|English writer|1946-08-13|1866-09-21|London|51.51|-0.13|170|The War of the Worlds|The Time Machine
James Hopwood Jeans|British mathematician and astronomer|1946-09-16|1877-09-11|Dorking|51.23|-0.33|59|Rayleigh–Jeans law|Jeans instability
Manuel de Falla|Spanish composer|1946-11-14|1876-11-23|Alta Gracia|-31.67|-64.43|83|El amor brujo|The Three-Cornered Hat
Paul Langevin|French physicist, philosopher of science and pedagogue|1946-12-19|1872-01-23|Paris|48.86|2.35|59|La physique depuis vingt ans|La Pensée et l'Action
Pierre Bonnard|French painter and printmaker|1947-01-23|1867-10-03|Le Cannet|43.58|7.02|54|Nude against the light|Dining Room in the Country
Kurt Lewin|German-American psychologist|1947-02-12|1890-09-09|Newton|42.34|-71.21|61|Lewin's equation
Willa Cather|American writer|1947-04-24|1873-12-07|Manhattan|40.73|-73.99|66|My Ántonia|O Pioneers!
Victor Horta|Belgian architect, designer, publicist, teacher and creator of Art Nouveau|1947-09-08|1861-01-06|Brussels|50.85|4.35|54|Hôtel Tassel|Hôtel Solvay
Max Planck|German theoretical physicist|1947-10-04|1858-04-23|Göttingen|51.53|9.94|185|Planck constant|Planck's law
Ernst Lubitsch|German-American actor and film director|1947-11-30|1892-01-29|Hollywood|34.1|-118.33|60
Nicholas Roerich|Russian painter, writer, archaeologist and philosopher|1947-12-13|1874-10-09|Kullu|31.96|77.11|73
Alfred North Whitehead|English mathematician and philosopher|1947-12-30|1861-02-15|Cambridge|42.38|-71.11|100|Principia Mathematica|Process and Reality
Sergei Eisenstein|Soviet filmmaker|1948-02-11|1898-01-22|Moscow|55.75|37.62|150|Battleship Potemkin|October: Ten Days That Shook the World
Antonin Artaud|French-Occitanian poet, playwright, actor and theatre director|1948-03-04|1896-09-04|Ivry-sur-Seine|48.81|2.39|77
Edgar de Wahl|Estonian teacher and linguist|1948-03-09|1867-08-11|Tallinn|59.44|24.75|108
Zelda Fitzgerald|American writer|1948-03-10|1900-07-24|Asheville|35.6|-82.55|52
Nikolai Berdyaev|Russian philosopher and theologian|1948-03-24|1874-03-18|Clamart|48.8|2.26|75
Osamu Dazai|Japanese author|1948-06-13|1909-06-19|Mitaka|35.68|139.56|66|No Longer Human|Run, Melos!
Georges Bernanos|French writer|1948-07-05|1888-02-20|Neuilly-sur-Seine|48.89|2.27|63|The Diary of a Country Priest|Joy
Mileva Marić|Serbian physicist and mathematician|1948-08-04|1875-12-19|Zurich|47.37|8.54|68
Ruth Benedict|American anthropologist and folklorologist|1948-09-17|1887-06-05|New York|40.71|-74.01|67
Franz Lehár|Komárom-born Austrian music composer|1948-10-24|1870-04-30|Gmunden|47.9|13.79|54|The Merry Widow|The Land of Smiles
Uzeyir Hajibeyov|Azerbaijani composer|1948-11-23|1885-09-18|Baku|40.37|49.84|53|Leyli and Majnun
Pompeu Fabra|Catalan linguist|1948-12-25|1868-02-20|Prades|42.62|2.42|57|Diccionari General de la Llengua Catalana|Normes ortogràfiques
Victor Fleming|American film director, cinematographer, and producer|1949-01-06|1889-02-23|Cottonwood|34.73|-112.02|56|Gone with the Wind|The Wizard of Oz
Axel Munthe|Swedish physician|1949-02-11|1857-10-31|Stockholm|59.33|18.05|52|The Story of San Michele
Maurice Maeterlinck|Belgian playwright and essayist|1949-05-06|1862-08-29|Nice|43.7|7.27|132|Pelléas and Mélisande|The Blue Bird
Klaus Mann|German writer|1949-05-21|1906-11-18|Cannes|43.55|7.02|63
Sigrid Undset|Norwegian writer|1949-06-10|1882-05-20|Lillehammer|61.11|10.47|118|Kristin Lavransdatter|Jenny
Edward Thorndike|American psychologist|1949-08-09|1874-08-31|Montrose|41.25|-73.93|63
Margaret Mitchell|American author and journalist|1949-08-16|1900-11-08|Atlanta|33.75|-84.39|101|Gone with the Wind|Lost Laysen
Richard Strauss|German composer and orchestra director|1949-09-08|1864-06-11|Garmisch-Partenkirchen|47.5|11.08|93|Salome|Der Rosenkavalier
George Gurdjieff|Armenian-born philosopher and mystic|1949-10-29|1866-01-13|Neuilly-sur-Seine|48.89|2.27|61|Fourth Way|Meetings with Remarkable Men
Emil Jannings|German actor|1950-01-02|1884-07-23|Strobl|47.72|13.48|61
George Orwell|British writer and journalist|1950-01-21|1903-06-25|London|51.51|-0.13|215|Nineteen Eighty-Four|Animal Farm
Marcel Mauss|French sociologist and anthropologist|1950-02-10|1872-05-10|Paris|48.86|2.35|54
George Minot|American physician|1950-02-25|1885-12-02|Boston|42.36|-71.06|56
Heinrich Mann|German writer|1950-03-11|1871-03-27|Santa Monica|34.02|-118.48|83|Der Untertan|Professor Unrat
Edgar Rice Burroughs|American writer|1950-03-19|1875-09-01|Encino|34.16|-118.5|85|Tarzan|Barsoom
Norman Haworth|British chemist|1950-03-19|1883-03-19|Barnt Green|52.36|-2|61
Vaslav Nijinsky|Polish-Russian ballet dancer and choreographer|1950-04-08|1889-03-12|London|51.51|-0.13|62
Ramana Maharshi|Indian spiritual teacher|1950-04-14|1879-12-30|Tiruvannamalai|12.25|79.08|80
Cesare Pavese|Italian writer, literary critic, and translator|1950-08-27|1908-09-09|Turin|45.08|7.68|80|The Moon and the Bonfires|Dialogues with Leucò
Edna St. Vincent Millay|American poet|1950-10-19|1892-02-22|Austerlitz|42.31|-73.47|62|Renascence
George Bernard Shaw|Irish playwright, critic, and polemicist|1950-11-02|1856-07-26|Ayot St Lawrence|51.83|-0.27|187|Pygmalion|Saint Joan
Max Beckmann|German painter, draftsman, printmaker, sculptor and writer|1950-12-27|1884-02-27|New York|40.71|-74.01|62|Self-Portrait in Tuxedo|Self-Portrait with Red Scarf
Andrei Platonov|Russian author|1951-01-05|1899-08-28|Moscow|55.75|37.62|55|Chevengur|The Foundation Pit
René Guénon|French metaphysician|1951-01-07|1886-11-15|Cairo|30.04|31.24|54
Sinclair Lewis|American writer and playwright|1951-01-10|1885-02-07|Rome|41.89|12.48|120|It Can't Happen Here|Babbitt
André Gide|French author and Nobel laureate|1951-02-19|1869-11-22|Paris|48.86|2.35|145|The Counterfeiters|La Symphonie Pastorale
Sadegh Hedayat|Iranian writer|1951-04-09|1903-02-17|Paris|48.86|2.35|54|The Blind Owl
Arnold Sommerfeld|German physicist|1951-04-26|1868-12-05|Munich|48.14|11.57|78|fine-structure constant|Bohr-Sommerfeld atom model
Ludwig Wittgenstein|Austrian philosopher and logician|1951-04-29|1889-04-26|Cambridge|52.21|0.12|176|Philosophical Investigations
Warner Baxter|American actor|1951-05-07|1889-03-29|Beverly Hills|34.07|-118.4|53
Arnold Schoenberg|Austrian-Jewish American composer|1951-07-13|1874-09-13|Los Angeles|34.05|-118.24|85|Verklärte Nacht|Erwartung
Maria Montessori|Italian physician and educator|1952-05-06|1870-08-31|Noordwijk|52.23|4.43|110
John Dewey|American philosopher, psychologist, and educational reformer|1952-06-01|1859-10-20|New York|40.71|-74.01|112|Democracy and Education|Art as Experience
George Santayana|Spanish-American philosopher|1952-09-26|1863-12-16|Rome|41.89|12.48|112
Hattie McDaniel|American actress|1952-10-26|1893-06-10|Woodland Hills|34.17|-118.61|63
Paul Éluard|French poet|1952-11-18|1895-12-14|Charenton-le-Pont|48.82|2.41|79|Liberté, j'écris ton nom
Benedetto Croce|Italian philosopher|1952-11-20|1866-02-25|Naples|40.84|14.25|86
Karen Horney|American-German psychoanalyst|1952-12-04|1885-09-16|New York|40.71|-74.01|61
Hank Williams|American singer-songwriter|1953-01-01|1923-09-17|Oak Hill|37.98|-81.15|71
Sergei Prokofiev|Russian and Soviet pianist, composer and conductor|1953-03-05|1891-04-23|Moscow|55.75|37.62|95|Peter and the Wolf|The Love for Three Oranges
Django Reinhardt|Belgian-born Romani-French jazz guitarist|1953-05-16|1910-01-23|Samois-sur-Seine|48.45|2.75|65|Minor Swing|Nuages
Edwin Hubble|American astronomer|1953-09-28|1889-11-20|San Marino|34.12|-118.11|106|Hubble–Lemaître law|Hubble sequence
Ivan Bunin|Russian writer and poet|1953-11-08|1870-10-22|Paris|48.86|2.28|127|The Village|The Life of Arseniev
Dylan Thomas|Welsh poet and writer|1953-11-09|1914-10-27|New York|40.71|-74.01|77
Eugene O'Neill|American playwright|1953-11-27|1888-10-16|Boston|42.36|-71.06|107|Long Day's Journey into Night|Mourning Becomes Electra
Francis Picabia|French painter and writer|1953-11-30|1879-01-22|Paris|48.86|2.35|57
Robert Andrews Millikan|American physicist|1953-12-19|1868-03-22|San Marino|34.12|-118.11|106
Julian Tuwim|Polish poet|1953-12-27|1894-09-13|Zakopane|49.3|19.95|52
Dziga Vertov|Russian-Soviet documentary/avantgarde filmmaker|1954-02-12|1896-01-02|Moscow|55.75|37.62|59|Man with a Movie Camera|Kino-Pravda
Otto Diels|German chemist|1954-03-07|1876-01-23|Kiel|54.32|10.14|70
Robert Capa|American photographer|1954-05-25|1913-10-22|Thái Bình|20.45|106.34|65|The Falling Soldier|The farmer and the soldier (Robert Capa)
Alan Turing|English computer scientist|1954-06-07|1912-06-23|Wilmslow|53.33|-2.24|193|Turing machine|Turing test
Frida Kahlo|Mexican painter|1954-07-13|1907-07-06|Mexico City|19.35|-99.14|230|The Two Fridas|Still Life: Pitahayas
Jacinto Benavente|Spanish writer|1954-07-14|1866-08-12|Madrid|40.42|-3.7|129
Colette|French novelist|1954-08-03|1873-01-28|Paris|48.86|2.34|92|Gigi|Chéri
André Derain|French painter and engraver|1954-09-08|1880-06-17|Garches|48.85|2.19|55|Pont de Charing Cross|Enfant courant sur la plage
Henri Matisse|French artist|1954-11-03|1869-12-31|Nice|43.7|7.27|183|Dance|Woman with a Hat
Lionel Barrymore|American actor, director and screenwriter|1954-11-15|1878-04-28|Van Nuys|34.18|-118.43|58
Enrico Fermi|Italian-American physicist|1954-11-28|1901-09-29|Chicago|41.88|-87.63|174|Fermi paradox|Fermi–Dirac statistics
Alexander Fleming|Scottish biologist, pharmacologist, botanist, and Nobel laureate|1955-03-11|1881-08-06|London|51.51|-0.13|137
Charlie Parker|American jazz saxophonist|1955-03-12|1920-08-29|Manhattan|40.73|-73.99|77
Pierre Teilhard de Chardin|French philosopher, Jesuit priest, and paleontologist|1955-04-10|1881-05-01|New York|40.71|-74.01|71
Albert Einstein|German-born theoretical physicist|1955-04-18|1879-03-14|Princeton|40.35|-74.66|323|quantum mechanics|theory of relativity
Alberto Ascari|Italian racing driver|1955-05-26|1918-07-13|Monza|45.58|9.27|61
Wallace Stevens|American poet|1955-08-02|1879-10-02|Hartford|41.76|-72.69|55|The Auroras of Autumn
Carmen Miranda|Brazilian singer|1955-08-05|1909-02-09|Los Angeles|34.05|-118.24|59
Thomas Mann|German novelist and Nobel Prize laureate|1955-08-12|1875-06-06|Zurich|47.37|8.54|167|Buddenbrooks|Death in Venice
James Batcheller Sumner|American chemist|1955-08-12|1887-11-19|Buffalo|42.89|-78.88|63
James Dean|American actor|1955-09-30|1931-02-08|Cholame|35.72|-120.3|112
José Ortega y Gasset|Spanish liberal philosopher and essayist|1955-10-18|1883-05-09|Madrid|40.42|-3.7|113
Dale Carnegie|American writer and lecturer|1955-11-01|1888-11-24|Forest Hills|40.72|-73.85|101|How to Win Friends and Influence People|How to Stop Worrying and Start Living
Arthur Honegger|Swiss composer|1955-11-27|1892-03-10|Paris|48.86|2.35|58|Joan of Arc|Pacific 231
Hermann Weyl|German mathematician|1955-12-08|1885-11-09|Zurich|47.37|8.54|78|Weyl group|Weyl equation
A. A. Milne|British author known for creating Winnie-the-Pooh|1956-01-31|1882-01-18|Hartfield|51.1|0.11|82|Winnie-the-Pooh
Irène Joliot-Curie|French chemist and physicist|1956-03-17|1897-09-12|Paris|48.86|2.35|114
Jackson Pollock|American painter|1956-08-11|1912-01-28|Springs|41.03|-72.16|119|No. 5, 1948|Autumn Rhythm (Number 30)
Yakub Kolas|Belarusian writer|1956-08-13|1882-11-03|Minsk|53.9|27.56|77
Bertolt Brecht|German poet, playwright, and theatre director|1956-08-14|1898-02-10|East Berlin|52.52|13.4|157|The Threepenny Opera|Mother Courage and Her Children
Bela Lugosi|Hungarian-American actor|1956-08-16|1882-10-20|Hollywood|34.1|-118.33|68
Pío Baroja|Spanish writer|1956-10-30|1872-12-28|Madrid|40.42|-3.7|83
Oleksandr Dovzhenko|Soviet Ukrainian screenwriter, film producer and director|1956-11-25|1894-09-10|Peredelkino|55.66|37.33|58
Gabriela Mistral|Chilean poet, diplomat and educator|1957-01-10|1889-04-07|Hempstead|40.7|-73.62|154
Humphrey Bogart|American actor|1957-01-14|1899-12-25|Hollywood|34.1|-118.33|119
Arturo Toscanini|Italian conductor|1957-01-16|1867-03-25|Riverdale|40.89|-73.91|68
John von Neumann|Hungarian and American mathematician and physicist|1957-02-08|1903-12-28|Washington|38.9|-77.04|122|von Neumann architecture|von Neumann algebra
Walther Bothe|German physicist, mathematician and chemist|1957-02-08|1891-01-08|Heidelberg|49.41|8.69|80
Constantin Brâncuși|Romanian sculptor, photographer and painter|1957-03-16|1876-02-19|Paris|48.86|2.35|65|The Endless Column|Bird in Space
Alfred Döblin|German expressionist novelist|1957-06-24|1878-08-10|Emmendingen|48.12|7.85|61|Berlin Alexanderplatz|Berge Meere und Giganten
Giuseppe Tomasi di Lampedusa|Sicilian Prince and writer|1957-07-23|1896-12-23|Rome|41.89|12.48|62|The Leopard
Sacha Guitry|French playwright and filmmaker|1957-07-24|1885-02-21|Paris|48.86|2.35|72
Jean Sibelius|Finnish composer|1957-09-20|1865-12-08|Järvenpää|60.47|25.09|105|Finlandia|Violin Concerto
Christian Dior|French fashion designer|1957-10-24|1905-01-21|Montecatini Terme|43.88|10.77|78
Gerty Cori|Austro-Hungarian-American biochemist|1957-10-26|1896-08-15|Glendale|38.59|-90.38|91
Nikos Kazantzakis|Greek writer, poet and philosopher|1957-10-26|1883-03-02|Freiburg im Breisgau|47.99|7.85|88|Zorba the Greek|The Last Temptation of Christ
Diego Rivera|Mexican muralist|1957-11-24|1886-12-08|Mexico City|19.35|-99.14|113|The History of Mexico|Detroit Industry Murals
Abul Kalam Azad|Indian politician and writer|1958-02-22|1888-11-11|Delhi|28.67|77.22|61
Rosalind Franklin|British chemist, biophysicist, and X-ray crystallographer|1958-04-16|1920-07-25|Chelsea|51.49|-0.17|118
Ronald Colman|British actor|1958-05-19|1891-02-09|Santa Barbara|34.43|-119.71|52
Juan Ramón Jiménez|Spanish poet and Nobel laureate|1958-05-29|1881-12-23|San Juan Puerto Rico Temple|18.39|-66.03|132
Robert Donat|English actor|1958-06-09|1905-03-18|London|51.51|-0.13|53
Kurt Alder|German chemist|1958-06-20|1902-07-10|Cologne|50.94|6.96|74
Frédéric Joliot-Curie|French scientist|1958-08-14|1900-03-19|Paris|48.84|2.39|80
Roger Martin du Gard|French writer|1958-08-22|1881-03-23|Belforêt-en-Perche|48.38|0.52|101|The Thibaults|Jean Barois
Ernest Lawrence|American nuclear physicist|1958-08-27|1901-08-08|Palo Alto|37.44|-122.16|93
John B. Watson|American psychologist, founder of behaviorism|1958-09-25|1878-01-09|Woodbury|41.56|-73.21|68
G. E. Moore|English philosopher|1958-10-24|1873-11-04|Cambridge|52.21|0.12|59|Principia Ethica|Ethics
Milutin Milanković|Serbian mathematician, astronomer, geophysicist, climatologist, and engineer|1958-12-12|1879-05-28|Belgrade|44.82|20.46|53
Wolfgang Pauli|Austrian physicist and Nobel laureate|1958-12-15|1900-04-25|Zurich|47.37|8.54|107|Pauli exclusion principle|Pauli matrices
Lion Feuchtwanger|German writer|1958-12-21|1884-07-07|Los Angeles|34.05|-118.24|62|Jew Süss|Die Jüdin von Toledo
Mike Hawthorn|British racing driver|1959-01-22|1929-04-10|Guildford|51.24|-0.57|54
Buddy Holly|American rock and roll singer|1959-02-03|1936-09-07|Clear Lake|43.14|-93.38|75
Owen Willans Richardson|British physicist|1959-02-15|1879-04-26|Alton|51.15|-0.98|81
Raymond Chandler|American novelist and screenwriter|1959-03-26|1888-07-23|La Jolla|32.84|-117.28|88|The Big Sleep|The Long Goodbye
Frank Lloyd Wright|American architect|1959-04-09|1867-06-08|Phoenix|33.45|-112.07|180|Fallingwater|Solomon R. Guggenheim Museum
Adolf Windaus|German chemist|1959-06-09|1876-12-25|Göttingen|51.53|9.94|65
Ethel Barrymore|American actress|1959-06-18|1879-08-15|Beverly Hills|34.07|-118.4|57
Boris Vian|French writer and musician|1959-06-23|1920-03-10|Paris|48.86|2.31|70|Froth on the Daydream|I Spit on Your Graves
George Grosz|German artist|1959-07-06|1893-07-26|West Berlin|52.5|13.28|64|I Am Glad I Came Back
Billie Holiday|American jazz singer|1959-07-17|1915-04-07|Manhattan|40.73|-73.99|92|God Bless the Child
Errol Flynn|Australian actor|1959-10-14|1909-06-20|Vancouver|49.26|-123.11|78
Heitor Villa-Lobos|Brazilian composer|1959-11-17|1887-03-05|Rio de Janeiro|-22.91|-43.21|53|Bachianas Brasileiras|String Quartet No. 14
Gérard Philipe|French actor|1959-11-25|1922-12-04|Paris|48.85|2.33|67|Fanfan la Tulipe|Les liaisons dangereuses
Fausto Coppi|Italian cyclist|1960-01-02|1919-09-15|Tortona|44.89|8.87|55
Albert Camus|French philosopher, author, and journalist|1960-01-04|1913-11-07|Villeblevin|48.32|3.08|206|The Stranger|The Plague
Zora Neale Hurston|African American folklorist, novelist, short story writer|1960-01-28|1891-01-07|Fort Pierce|27.44|-80.34|68|Their Eyes Were Watching God
Igor Kurchatov|Soviet nuclear physicist|1960-02-07|1903-01-12|Barvikha|55.72|37.27|63
Max von Laue|German physicist and Nobel laureate|1960-04-24|1879-10-09|West Berlin|52.5|13.28|94|X-ray|Laue equations
Boris Pasternak|Russian writer|1960-05-30|1890-02-10|Peredelkino|55.66|37.33|144|Doctor Zhivago
Walter Baade|German astronomer|1960-06-25|1893-03-24|Göttingen|51.53|9.94|59
Frank Lloyd|British film director|1960-08-10|1886-02-02|Santa Monica|34.02|-118.48|55
Vicki Baum|Austrian writer|1960-08-29|1888-01-24|Hollywood|34.1|-118.33|52
Melanie Klein|British Austrian born psychoanalyst|1960-09-22|1882-03-30|London|51.51|-0.13|58
Clark Gable|American actor|1960-11-16|1901-02-01|Los Angeles|34.05|-118.24|108
Richard Wright|American novelist and poet|1960-11-28|1908-09-04|Paris|48.86|2.35|52|Black Boy|Native Son
Erwin Schrödinger|Austrian physicist|1961-01-04|1887-08-12|Vienna|48.21|16.37|166|Schrödinger's cat|Schrödinger equation
Dashiell Hammett|American writer|1961-01-10|1894-05-27|Manhattan|40.73|-73.99|72|The Maltese Falcon|The Glass Key
Maurice Merleau-Ponty|French phenomenological philosopher|1961-05-03|1908-03-14|Paris|48.85|2.33|59
Gary Cooper|American actor|1961-05-13|1901-05-07|Beverly Hills|34.07|-118.4|97
Carl Jung|Swiss psychiatrist and psychotherapist|1961-06-06|1875-07-26|Küsnacht|47.32|8.58|154|Man and His Symbols|Memories, Dreams, Reflections
Lee de Forest|American inventor|1961-06-30|1873-08-26|Hollywood|34.1|-118.33|55|triode
Ernest Hemingway|American author and journalist|1961-07-02|1899-07-21|Ketchum|43.67|-114.37|210|The Old Man and the Sea|A Farewell to Arms
Percy Williams Bridgman|American physicist|1961-08-20|1882-04-21|Randolph|44.38|-71.28|80
Arthur Holly Compton|American physicist|1962-03-15|1892-09-10|Berkeley|37.87|-122.27|89|Compton effect
Stuart Sutcliffe|Scottish painter and original bassist of the Beatles|1962-04-10|1940-06-23|Hamburg|53.55|10|53
Frank Borzage|American film director and actor|1962-06-19|1894-04-23|Hollywood|34.1|-118.33|53
William Faulkner|American writer|1962-07-06|1897-09-25|Byhalia|34.87|-89.69|149|The Sound and the Fury|As I Lay Dying
Georges Bataille|French intellectual and literary figure|1962-07-09|1897-09-10|Paris|48.86|2.35|71|Story of the Eye|The Accursed Share
Richard Aldington|English writer and poet|1962-07-27|1892-07-08|Sury-en-Vaux|47.37|2.8|53|Death of a Hero
Ronald Fisher|British statistician, evolutionary biologist and geneticist|1962-07-29|1890-02-17|Adelaide|-34.93|138.6|66
Marilyn Monroe|American actress and model|1962-08-04|1926-06-01|Brentwood|34.05|-118.47|244|Some Like It Hot|Gentlemen Prefer Blondes
Hermann Hesse|Nobel Prize winning German-Swiss poet, novelist and painter|1962-08-09|1877-07-02|Montagnola|45.97|8.92|164|Siddhartha|Steppenwolf
E. E. Cummings|American author|1962-09-03|1894-10-14|North Conway|44.05|-71.13|62|The Enormous Room|Tulips and Chimneys
Karen Blixen|Danish writer|1962-09-07|1885-04-17|Hørsholm|55.88|12.5|93|Out of Africa|Babette's Feast
Gaston Bachelard|French writer and philosopher|1962-10-16|1884-06-27|Paris|48.88|2.34|61|The Psychoanalysis of Fire
Niels Bohr|Danish physicist|1962-11-18|1885-10-07|Copenhagen|55.68|12.57|188|Bohr model|correspondence principle
Charles Laughton|British-American actor|1962-12-15|1899-07-01|Hollywood|34.1|-118.33|66|The Night of the Hunter
Józef Gosławski|Polish sculptor and medallic artist|1963-01-23|1908-04-24|Warsaw|52.23|21.01|57|Frédéric Chopin monument in Żelazowa Wola
Robert Frost|American poet|1963-01-29|1874-03-26|Boston|42.36|-71.06|129|North of Boston|New Hampshire
Francis Poulenc|French composer and pianist|1963-01-30|1899-01-07|Paris|48.86|2.35|57|Dialogues of the Carmelites|La voix humaine
Sylvia Plath|American poet and writer|1963-02-11|1932-10-27|London|51.51|-0.13|112|The Bell Jar|Ariel
William Carlos Williams|American poet|1963-03-04|1883-09-17|Rutherford|40.82|-74.11|66|Paterson
Patsy Cline|American country singer|1963-03-05|1932-09-08|Camden|36.05|-88.09|57
Nâzım Hikmet|Turkish communist poet, playwright and novelist|1963-06-03|1901-11-30|Moscow|55.75|37.62|81
Georges Braque|French painter and sculptor|1963-08-31|1882-05-13|Paris|48.86|2.35|86|Houses at l'Estaque|Mandola
Édith Piaf|French singer|1963-10-10|1915-12-19|Grasse|43.66|6.93|147|La Vie en rose|Non, je ne regrette rien
Jean Cocteau|French writer and film director|1963-10-11|1889-07-05|Milly-la-Forêt|48.4|2.47|124|Beauty and the Beast|The Blood of a Poet
Aldous Huxley|British author|1963-11-22|1894-07-26|Hollywood|34.1|-118.33|144|Brave New World|The Doors of Perception
C. S. Lewis|British writer, lay theologian, and scholar|1963-11-22|1898-11-29|Oxford|51.75|-1.26|132|The Chronicles of Narnia|The Screwtape Letters
Yasujirō Ozu|Japanese film director, screenwriter|1963-12-12|1903-12-12|Bunkyō-ku|35.71|139.75|58|Late Spring|Equinox Flower
Tristan Tzara|Romanian-French poet|1963-12-24|1896-04-16|Paris|48.86|2.31|86|Handkerchief of Clouds
Paul Hindemith|German composer|1963-12-28|1895-11-16|Frankfurt|50.11|8.68|58|Der Schwanendreher|Symphony in B-flat for Band
Alexander Archipenko|American sculptor and artist of Ukrainian origin|1964-02-25|1887-05-30|New York|40.71|-74.01|53|Queen of Sheba
Norbert Wiener|American mathematician, scientist in cybernetics and artificial intelligence|1964-03-18|1894-11-26|Stockholm|59.33|18.07|74|Wiener filter|Paley–Wiener theorem
Peter Lorre|Hungarian and American actor|1964-03-23|1904-06-26|Los Angeles|34.05|-118.24|57
Rachel Carson|American marine biologist and conservationist|1964-04-14|1907-05-27|Silver Spring|39|-77.02|116|Silent Spring|The Sea Around Us
James Franck|German-American physicist|1964-05-21|1882-08-26|Göttingen|51.53|9.94|88
Leó Szilárd|Hungarian-American Jewish physicist and inventor|1964-05-30|1898-02-11|La Jolla|32.84|-117.28|68
Frans Eemil Sillanpää|Finnish writer|1964-06-03|1888-09-16|Helsinki|60.17|24.94|85
Flannery O'Connor|American writer|1964-08-03|1925-03-25|Milledgeville|33.08|-83.23|59|Wise Blood|A Good Man Is Hard to Find and Other Stories
Ian Fleming|British author|1964-08-12|1908-05-28|Canterbury|51.28|1.08|107
Vasily Grossman|Russian Soviet writer and journalist|1964-09-14|1905-12-12|Moscow|55.75|37.62|54|Life and Fate
Cole Porter|American composer and songwriter|1964-10-15|1891-06-09|Santa Monica|34.02|-118.48|60|Night and Day|So Near and Yet so Far
Hans von Euler-Chelpin|Swedish scientist|1964-11-06|1873-02-15|Stockholm|59.33|18.07|59
J.B.S. Haldane|Geneticist and evolutionary biologist|1964-12-01|1892-11-05|Bhubaneswar|20.3|85.83|62|population genetics
Sam Cooke|American singer and songwriter|1964-12-11|1931-01-22|Los Angeles|34.05|-118.24|58
T. S. Eliot|US-British poet|1965-01-04|1888-09-26|Kensington|51.5|-0.19|160|The Waste Land|Four Quartets
Nat King Cole|American singer and jazz pianist|1965-02-15|1919-03-17|Santa Monica|34.02|-118.48|78
Stan Laurel|English actor|1965-02-23|1890-06-16|Santa Monica|34.02|-118.48|62
Philip Showalter Hench|American physician|1965-03-30|1896-02-28|Ocho Rios|18.4|-77.1|55
Edward Victor Appleton|English physicist|1965-04-21|1892-09-06|Edinburgh|55.95|-3.19|85
Judy Holliday|American actress, comedian and singer|1965-06-07|1921-06-21|New York|40.71|-74.01|59
Martin Buber|German Jewish Existentialist philosopher and theologian|1965-06-13|1878-02-08|Jerusalem|31.78|35.23|79|I and Thou|A Land of Two Peoples
Le Corbusier|Swiss-French architect, designer, urbanist, and writer|1965-08-27|1887-10-06|Roquebrune-Cap-Martin|43.76|7.47|200|Notre Dame du Haut|Villa Savoye
Albert Schweitzer|French-German physician, theologian, musician, and philosopher|1965-09-04|1875-01-14|Lambaréné|-0.69|10.23|122|The Quest of the Historical Jesus
Clara Bow|American actress|1965-09-27|1905-07-29|Los Angeles|34.05|-118.24|59
Paul Hermann Müller|Swiss chemist|1965-10-12|1899-01-12|Basel|47.56|7.59|56
Paul Tillich|German-American theologian and philosopher|1965-10-22|1886-08-20|Chicago|41.88|-87.63|54
W. Somerset Maugham|English playwright and author|1965-12-16|1874-01-25|Nice|43.7|7.27|115|Of Human Bondage|The Razor's Edge
Alberto Giacometti|Swiss sculptor and painter|1966-01-11|1901-10-10|Chur|46.85|9.53|61|L'Homme qui marche I|The Nose
Sergei Korolev|Soviet rocket engineer and spacecraft designer|1966-01-14|1907-01-12|Moscow|55.75|37.62|82|R-7
Buster Keaton|American actor, comedian and filmmaker|1966-02-01|1895-10-04|Woodland Hills|34.17|-118.61|102|The General|Sherlock, Jr.
Anna Akhmatova|Russian poet|1966-03-05|1889-06-23|Domodedovo|55.43|37.75|132
Frits Zernike|Dutch physicist|1966-03-10|1888-07-16|Groningen|53.22|6.57|76|phase contrast microscopy
Evelyn Waugh|British writer and journalist|1966-04-10|1903-10-28|Taunton|51.01|-3.1|71|Brideshead Revisited|A Handful of Dust
Stanisław Jerzy Lec|Polish writer|1966-05-07|1909-03-06|Warsaw|52.23|21.01|58|Unkempt Thoughts
Jean Arp|Alsatian sculptor, painter, poet and abstract artist|1966-06-07|1886-09-16|Basel|47.56|7.59|62|Evocation of a Form: Human, Lunar, Spectral
Giuseppe Farina|Italian racecar driver|1966-06-30|1906-10-30|Chambéry|45.57|5.92|59
George de Hevesy|Hungarian chemist|1966-07-05|1885-08-01|Freiburg im Breisgau|47.99|7.85|67
Montgomery Clift|American actor|1966-07-23|1920-10-17|New York|40.71|-74.01|69
André Breton|French writer and poet, co-founder of Surrealism|1966-09-28|1896-02-19|Paris|48.86|2.35|90|Surrealist Manifesto|Second Surrealist Manifesto
Peter Debye|Dutch-American physicist and physical chemist|1966-11-02|1884-03-24|Ithaca|42.44|-76.5|80|Debye length|Debye–Hückel equation
Walt Disney|American animator, producer, director, screenwriter, voice actor and entrepreneur|1966-12-15|1901-12-05|Burbank|34.18|-118.33|219|Mickey Mouse
J. Robert Oppenheimer|American theoretical physicist|1967-02-18|1904-04-22|Princeton|40.35|-74.66|130|nuclear bomb
Jaroslav Heyrovský|Czech chemist|1967-03-27|1890-12-20|Prague|50.09|14.42|64
Langston Hughes|American writer and social activist|1967-05-22|1901-02-01|New York|40.71|-74.01|88|The Negro Speaks of Rivers
Dorothy Parker|American poet, short story writer, critic and satirist|1967-06-07|1893-08-22|New York|40.71|-74.01|74
Spencer Tracy|American actor|1967-06-10|1900-04-05|Los Angeles|34.05|-118.24|88
Jayne Mansfield|American actress|1967-06-29|1933-04-19|Slidell|30.28|-89.78|69
Vivien Leigh|British actress|1967-07-08|1913-11-05|Eaton Square|51.5|-0.15|109
John Coltrane|American jazz saxophonist|1967-07-17|1926-09-23|Huntington|40.87|-73.43|74|A Love Supreme|Giant Steps
Carl Sandburg|American writer and editor|1967-07-22|1878-01-06|Flat Rock|36.51|-80.58|86
René Magritte|Belgian surrealist|1967-08-15|1898-11-21|Brussels|50.85|4.35|97|The Treachery of Images|The Son of Man
Ilya Ehrenburg|Soviet writer, Bolshevik revolutionary, journalist and historian|1967-08-31|1891-01-26|Moscow|55.75|37.62|68|Black Book|The Thaw
John Cockcroft|British physicist|1967-09-18|1897-05-27|Churchill College|52.21|0.1|80
Woody Guthrie|American singer-songwriter|1967-10-03|1912-07-14|New York|40.71|-74.01|64|This Land Is Your Land
André Maurois|French author|1967-10-09|1885-07-26|Neuilly-sur-Seine|48.89|2.27|77|Alain|The Art of Living
Carl Theodor Dreyer|Danish film director|1968-03-20|1889-02-03|Copenhagen|55.68|12.57|61
Yuri Gagarin|Soviet pilot and cosmonaut, first human in space|1968-03-27|1934-03-09|Novosyolovo|56.07|39.05|206
Lev Landau|Soviet theoretical physicist|1968-04-01|1908-01-22|Moscow|55.75|37.62|99|Ginzburg–Landau–Abrikosov–Gor'kov theory|Landau quantization
Jim Clark|British racecar driver|1968-04-07|1936-03-04|Hockenheimring|49.33|8.57|55
Salvatore Quasimodo|Italian writer|1968-06-14|1901-08-20|Naples|40.84|14.25|96|Dare e avere|La terra impareggiabile
Otto Hahn|German chemist and physicist|1968-07-28|1879-03-08|Göttingen|51.53|9.94|96
George Gamow|Russian-American theoretical physicist and cosmologist|1968-08-19|1904-03-04|Boulder|40.02|-105.29|66|cosmic microwave background|Alpher–Bethe–Gamow theory
Marcel Duchamp|French painter, sculptor, and chess player|1968-10-02|1887-07-28|Neuilly-sur-Seine|48.89|2.27|93|Nude Descending a Staircase, No. 2|L.H.O.O.Q.
Lise Meitner|Austrian-Swedish physicist|1968-10-27|1878-11-07|Cambridge|52.21|0.12|101|discovery of nuclear fission
Upton Sinclair|American writer|1968-11-25|1878-09-20|Bound Brook|40.57|-74.54|73|The Jungle
Enid Blyton|English author|1968-11-28|1897-08-11|Hampstead|51.55|-0.17|91|The Famous Five|The Secret Seven
Tallulah Bankhead|American actress|1968-12-12|1902-01-31|New York|40.71|-74.01|55
John Steinbeck|American writer|1968-12-20|1902-02-27|Manhattan|40.73|-73.99|151|The Grapes of Wrath|Of Mice and Men
Max Brod|Bohemian-Israeli author, composer, and journalist|1968-12-20|1884-05-27|Jaffa|32.05|34.75|58
Karl Jaspers|German-Swiss psychiatrist and philosopher|1969-02-26|1883-02-23|Basel|47.56|7.59|98|Axial Age
Morihei Ueshiba|Japanese aikidoka|1969-04-26|1883-12-14|Iwama|36.3|140.29|67
Judy Garland|American actress, singer, dancer and vaudevillian|1969-06-22|1922-06-10|Chelsea|51.49|-0.17|154
Walter Gropius|German-American architect|1969-07-05|1883-05-18|Boston|42.36|-71.06|91
Otto Dix|German painter and printmaker|1969-07-25|1891-12-02|Singen|47.76|8.84|67|The War|Metropolis
Theodor W. Adorno|German philosopher, sociologist and theorist|1969-08-06|1903-09-11|Visp|46.29|7.88|104|Dialectic of Enlightenment|Minima Moralia
Cecil Frank Powell|British physicist|1969-08-09|1903-12-05|Casargo|46.04|9.39|73
Otto Stern|German-American physicist|1969-08-17|1888-02-17|Berkeley|37.87|-122.27|89|Stern–Gerlach experiment
Ludwig Mies van der Rohe|German architect|1969-08-17|1886-03-27|Chicago|41.88|-87.63|88|Seagram Building|German Pavilion, Barcelona
Rocky Marciano|American heavyweight boxing champion|1969-08-31|1923-09-01|Newton|41.7|-93.05|60
Sonja Henie|Norwegian figure skater and actress|1969-10-12|1912-04-08|Oslo|59.91|10.73|61
Jack Kerouac|American writer|1969-10-21|1922-03-12|St. Petersburg|27.77|-82.64|101|On the Road|The Dharma Bums
Korney Chukovsky|Russian children's poet|1969-10-28|1882-03-31|Moscow|55.75|37.62|61
Max Born|German-Jewish physicist and mathematician|1970-01-05|1882-12-11|Göttingen|51.53|9.94|120|Born-Oppenheimer approximation|probability amplitude
Bertrand Russell|British philosopher and logician|1970-02-02|1872-05-18|Penrhyndeudraeth|52.93|-4.07|187|Principia Mathematica|A History of Western Philosophy
Shmuel Yosef Agnon|Ukrainian-born Israeli Hebrew writer, Nobel laureate in Literature|1970-02-17|1887-08-08|Jerusalem|31.78|35.23|97|The Bridal Canopy|Those Were the Days
Mark Rothko|American painter of Latvian-Jewish descent|1970-02-25|1903-09-25|Manhattan|40.73|-73.99|72|Rothko Chapel|Orange, Red, Yellow
Nelly Sachs|Jewish German poet and playwright|1970-05-12|1891-12-10|Stockholm|59.33|18.05|108
E. M. Forster|English novelist|1970-06-07|1879-01-01|Coventry|52.42|-1.52|86|A Passage to India|A Room with a View
Abraham Maslow|American psychologist|1970-06-08|1908-04-01|Menlo Park|37.45|-122.18|97|Maslow's hierarchy of needs
François Mauriac|French writer|1970-09-01|1885-10-11|Paris|48.86|2.28|119|Thérèse Desqueyroux|Vipers' Tangle
Jimi Hendrix|American guitarist|1970-09-18|1942-11-27|Kensington|51.5|-0.19|136|Electric Ladyland|Axis: Bold as Love
Erich Maria Remarque|German novelist|1970-09-25|1898-06-22|Locarno|46.17|8.8|125|All Quiet on the Western Front|The Road Back
Janis Joplin|American singer|1970-10-04|1943-01-19|Hollywood|34.1|-118.33|101|Mercedes Benz|Me and Bobby McGee
Napoleon Hill|American author|1970-11-08|1883-10-26|Greenville|34.84|-82.39|72|Think and Grow Rich|The Law of Success
C. V. Raman|Indian physicist|1970-11-21|1888-11-07|Bengaluru|12.98|77.59|117|Raman scattering
Yukio Mishima|Japanese author|1970-11-25|1925-01-14|Tokyo|35.68|139.77|113|Confessions of a Mask|The Temple of the Golden Pavilion
Coco Chanel|French fashion designer|1971-01-10|1883-08-19|Paris|48.87|2.33|127
Theodor Svedberg|Swedish chemist|1971-02-25|1884-08-30|Kopparberg|59.87|14.99|67
Fernandel|French actor and singer|1971-02-26|1903-05-08|Paris|48.86|2.28|76
Harold Lloyd|American actor and comedian|1971-03-08|1893-04-20|Beverly Hills|34.07|-118.4|75
Igor Stravinsky|Russian, French, and American composer|1971-04-06|1882-06-17|New York|40.71|-74.01|170|The Rite of Spring|The Firebird
Igor Tamm|Soviet physicist|1971-04-12|1895-07-08|Moscow|55.75|37.62|80|Cherenkov radiation|Frank–Tamm formula
Georg Lukács|Hungarian marxist philosopher and literary critic|1971-06-04|1885-04-13|Budapest|47.5|19.04|70
Wendell Meredith Stanley|American biochemist and virologist, winner of the Nobel Prize in Chemistry|1971-06-15|1904-08-16|Salamanca|40.97|-5.66|63
Paul Karrer|Swiss chemist|1971-06-18|1889-04-21|Zurich|47.37|8.54|67
William Lawrence Bragg|Australian-born British physicist and X-ray crystallographer|1971-07-01|1890-03-31|Ipswich|52.06|1.16|91|X-ray diffraction
Jim Morrison|American singer and poet; lead vocalist of The Doors|1971-07-03|1943-12-08|Paris|48.86|2.36|150
Louis Armstrong|American jazz musician, trumpeter and singer|1971-07-06|1901-08-04|Corona|40.73|-73.86|182|Louis Armstrong--a self-portrait
Giorgos Seferis|Greek poet and diplomat|1971-09-20|1900-03-13|Athens|37.98|23.73|95|Strophe
Bernardo Houssay|Argentine physician|1971-09-21|1887-04-10|Buenos Aires|-34.6|-58.38|92
Maurice Chevalier|French singer, actor, and entertainer|1972-01-01|1888-09-12|Paris|48.84|2.3|69
Mahalia Jackson|American gospel singer|1972-01-27|1911-10-26|Evergreen Park|41.72|-87.7|56
Dino Buzzati|Italian writer|1972-01-28|1906-10-16|Milan|45.47|9.19|58|The Tartar Steppe|Coco
Natalie Clifford Barney|American writer and literary salon host|1972-02-02|1876-10-31|Paris|48.86|2.34|52|Quelques Portraits-Sonnets de Femmes
Maria Goeppert Mayer|German-born American theoretical physicist|1972-02-20|1906-06-28|La Jolla|32.84|-117.28|103|nuclear shell model
Yasunari Kawabata|Japanese novelist|1972-04-16|1899-06-11|Zushi|35.3|139.58|126|Snow Country|Thousand Cranes
Edward Calvin Kendall|American chemist|1972-05-04|1886-03-08|Princeton|40.35|-74.66|56
Asta Nielsen|Danish actress|1972-05-25|1881-09-11|Frederiksberg|55.68|12.53|69
Georg von Békésy|Hungarian physicist|1972-06-13|1899-06-03|Honolulu|21.3|-157.86|60
Henry de Montherlant|French writer|1972-09-21|1895-04-20|Paris|48.86|2.31|54
Louis Leakey|Kenyan-British archaeologist|1972-10-01|1903-08-07|London|51.51|-0.13|53
Harlow Shapley|American astronomer|1972-10-20|1885-11-02|Boulder|40.02|-105.29|53
Ezra Pound|American poet and critic|1972-11-01|1885-10-30|Venice|45.44|12.33|110
Ip Man|Hong Kong martial artist|1972-12-02|1893-10-01|British Hong Kong|22.28|114.16|54
Pearl S. Buck|American novelist and Nobel laureate|1973-03-06|1892-06-26|Danby|43.37|-73.05|144|The Good Earth|East Wind: West Wind
Pablo Picasso|Spanish painter and sculptor|1973-04-08|1881-10-25|Mougins|43.6|6.99|294|Guernica|Les Demoiselles d'Avignon
P. Ramlee|Malaysian singer, actor and film director|1973-05-29|1929-03-22|Kuala Lumpur|3.15|101.7|66
Max Horkheimer|German philosopher and sociologist|1973-07-07|1895-02-14|Nuremberg|49.45|11.08|67|Dialectic of Enlightenment|Eclipse of Reason
Karl Ziegler|German chemist|1973-08-12|1898-11-26|Mülheim an der Ruhr|51.43|6.88|63
John Ford|American film director|1973-08-31|1894-02-01|Palm Desert|33.73|-116.37|90
J. R. R. Tolkien|English writer and philologist|1973-09-02|1892-01-03|Bournemouth|50.72|-1.88|206|The Lord of the Rings|The Hobbit
Anna Magnani|Italian actress|1973-09-26|1908-03-07|Rome|41.89|12.48|75
W. H. Auden|British-American poet|1973-09-29|1907-02-21|Vienna|48.21|16.37|101|The Orators
Paavo Nurmi|Finnish middle and long distance runner|1973-10-02|1897-06-13|Helsinki|60.17|24.94|71
Gabriel Marcel|French philosopher, playwright, music critic and leading Christian existentialist|1973-10-08|1889-12-07|Paris|48.86|2.31|62
Pau Casals|Spanish cellist, conductor and composer|1973-10-22|1876-12-29|Hato Rey|18.42|-66.08|92
Abebe Bikila|Ethiopian double Olympic marathon champion|1973-10-25|1932-08-07|Addis Ababa|9.04|38.75|64
Artturi Ilmari Virtanen|Finnish chemist and professor|1973-11-11|1895-01-15|Helsinki|60.17|24.94|66
Imre Lakatos|Hungarian philosopher of mathematics and science|1974-02-02|1922-11-09|London|51.51|-0.13|58|Proofs and Refutations|For and Against Method
Satyendra Nath Bose|Indian Bengali physicist and polymath|1974-02-04|1894-01-01|Kolkata|22.57|88.37|83|boson|Bose–Einstein condensate
Fritz Zwicky|Swiss astronomer|1974-02-08|1898-02-14|Pasadena|34.15|-118.14|55
Marcel Pagnol|Novelist, playwright and filmmaker from France|1974-04-18|1895-02-28|Paris|48.86|2.28|67|The Baker's Wife|Topaze
Duke Ellington|American jazz pianist and composer|1974-05-24|1899-04-29|New York|40.71|-74.01|88|It Don't Mean a Thing|Solitude
Pär Lagerkvist|Swedish writer|1974-07-11|1891-05-23|Danderyd|59.41|18.03|95
Patrick Blackett|British physicist|1974-07-13|1897-11-18|London|51.51|-0.13|75
James Chadwick|English physicist, who discovered the neutron in 1932|1974-07-24|1891-10-20|Cambridge|52.21|0.12|99
Erich Kästner|German children's writer|1974-07-29|1899-02-23|Munich|48.14|11.57|72|Emil and the Detectives|Lottie and Lisa
Charles Lindbergh|American aviator, author, inventor, explorer, and social activist|1974-08-26|1902-02-04|Kīpahulu|20.66|-156.1|89
Marcel Achard|French writer|1974-09-04|1899-07-05|Paris|48.86|2.31|56
Walter Brennan|American actor|1974-09-21|1894-07-25|Oxnard|34.19|-119.18|56
Vasily Shukshin|Soviet actor, writer, screenwriter and film director|1974-10-02|1929-07-25|Kletskaya|49.31|43.06|55|The Red Snowball Tree
Vittorio De Sica|Italian film director|1974-11-13|1901-07-07|Neuilly-sur-Seine|48.89|2.27|83|Bicycle Thieves|Two Women
Umm Kulthum|Egyptian singer and actress|1975-02-03|1898-12-31|Cairo|30.04|31.24|111
Robert Robinson|English chemist|1975-02-08|1886-09-13|Great Missenden|51.7|-0.71|59
P. G. Wodehouse|English author|1975-02-14|1881-10-15|Southampton|40.89|-72.4|66
Mikhail Bakhtin|Russian intellectual and philosopher|1975-03-07|1895-11-17|Moscow|55.75|37.62|68|polyphony
Ivo Andrić|Yugoslav novelist|1975-03-13|1892-10-10|Belgrade|44.82|20.46|121|The Bridge on the Drina|Bosnian Chronicle
Susan Hayward|American actress|1975-03-14|1917-06-30|Hollywood|34.1|-118.33|62
Josephine Baker|American-born French dancer, singer and actress|1975-04-12|1906-06-03|Paris|48.86|2.35|98|Les mémoires de Joséphine Baker
Dmitri Shostakovich|Soviet composer and pianist|1975-08-09|1906-09-25|Moscow|55.75|37.62|106|Lady Macbeth of the Mtsensk District|Symphony No. 5
George Paget Thomson|English physicist|1975-09-10|1892-05-03|Cambridge|52.21|0.12|81
Saint-John Perse|French poet and diplomat|1975-09-20|1887-05-31|Hyères|43.12|6.13|93|Amers|Anabase
Gustav Ludwig Hertz|German physicist|1975-10-30|1887-07-22|East Berlin|52.52|13.4|89|Franck–Hertz experiment
Pier Paolo Pasolini|Italian writer, filmmaker, poet, and intellectual|1975-11-02|1922-03-05|Lido di Ostia|41.73|12.28|96|Salò, or the 120 Days of Sodom|The Gospel According to St. Matthew
Hannah Arendt|German-American political theorist and philosopher|1975-12-04|1906-10-14|Upper West Side|40.79|-73.98|128|The Origins of Totalitarianism|Eichmann in Jerusalem
Thornton Wilder|American playwright and novelist|1975-12-07|1897-04-17|New Haven|41.31|-72.92|69|The Bridge of San Luis Rey
Agatha Christie|English mystery and detective writer|1976-01-12|1890-09-15|Cholsey|51.57|-1.15|200|And Then There Were None|Murder on the Orient Express
Werner Heisenberg|German theoretical physicist and nobel prize winner|1976-02-01|1901-12-05|Munich|48.14|11.57|141|uncertainty principle|isospin
Luchino Visconti|Italian director|1976-03-17|1906-11-02|Rome|41.89|12.48|73|The Leopard|Rocco and His Brothers
Max Ernst|German artist|1976-04-01|1891-04-02|Paris|48.86|2.31|72|The Elephant Celebes|The Hat Makes the Man
Howard Hughes|American aviator, engineer, industrialist, and film producer|1976-04-05|1905-12-24|Houston|29.76|-95.38|77
Alvar Aalto|Finnish architect and designer|1976-05-11|1898-02-03|Helsinki|60.17|24.94|98|Finlandia Hall|Vyborg Library
Jacques Monod|French biologist and biochemist, Nobel laureate|1976-05-31|1910-02-09|Cannes|43.55|7.02|76|Chance and Necessity|Monod equation
Fritz Lang|Austrian filmmaker|1976-08-02|1890-12-05|Beverly Hills|34.07|-118.4|77|Metropolis|M
Eyvind Johnson|Swedish writer|1976-08-25|1900-07-29|Stockholm|59.33|18.07|86
Leopold Ružička|Croatian-Swiss chemist, Nobel laureate and professor at ETH Zurich|1976-09-26|1887-09-13|Mammern|47.65|8.92|66
Lars Onsager|American physical chemist and theoretical physicist|1976-10-05|1903-11-27|Coral Gables|25.75|-80.27|71
Jean Gabin|French actor and singer|1976-11-15|1904-05-17|Neuilly-sur-Seine|48.89|2.27|87
Man Ray|American and French visual artist|1976-11-18|1890-08-27|Paris|48.85|2.33|69|Ingres's Violin|Gift
Benjamin Britten|English composer, conductor, and pianist|1976-12-04|1913-11-22|Aldeburgh|52.15|1.6|68|Peter Grimes|The Young Person's Guide to the Orchestra
Anaïs Nin|French-born American author|1977-01-14|1903-02-21|Los Angeles|34.05|-118.24|120|Delta of Venus
Stefania Turkevych-Lukiianovych|Ukrainian pianist, composer, and musicologist|1977-04-08|1898-04-25|Cambridge|52.21|0.12|103
Jacques Prévert|French poet and screenwriter|1977-04-11|1900-02-04|Teloché|47.89|0.27|81|Paroles
Joan Crawford|American actress|1977-05-10|1906-03-23|New York|40.71|-74.01|105
Roberto Rossellini|Italian film director|1977-06-03|1906-05-08|Rome|41.89|12.48|71|Rome, Open City|Paisà
Archibald Hill|English physiologist and biophysicist|1977-06-03|1886-09-26|Cambridge|52.21|0.12|66
Vladimir Nabokov|Russian-American novelist, lepidopterist, professor|1977-07-02|1899-04-22|Montreux|46.44|6.91|154|Lolita|Pale Fire
Ernst Bloch|German philosopher|1977-08-04|1885-07-08|Tübingen|48.52|9.06|62|The Principle of Hope|Atheism in Christianity
Elvis Presley|American singer and actor|1977-08-16|1935-01-08|Memphis|35.15|-90.05|217
Groucho Marx|American comedian|1977-08-19|1890-10-02|Beverly Grove|34.07|-118.38|96|Duck Soup|A Night at the Opera
Bing Crosby|American singer and actor|1977-10-14|1903-05-03|Alcobendas|40.53|-3.63|123|White Christmas
René Goscinny|French comic book artist and author|1977-11-05|1926-08-14|Paris|48.88|2.31|61|Asterix|Lucky Luke
Clarice Lispector|Ukrainian-Brazilian writer, poet, and journalist|1977-12-09|1920-12-10|Rio de Janeiro|-22.91|-43.21|63|The Hour of the Star|Near to the Wild Heart
Charlie Chaplin|English actor and filmmaker|1977-12-25|1889-04-16|Corsier-sur-Vevey|46.47|6.85|266
Harry Martinson|Swedish writer|1978-02-11|1904-05-06|Solna|59.37|18.02|84
Aram Khachaturian|Soviet Armenian composer|1978-05-01|1903-06-06|Moscow|55.75|37.62|80|Masquerade|Piano Concerto
Tamara Karsavina|Russian ballet dancer|1978-05-26|1885-03-09|Beaconsfield|51.6|-0.63|55
Santiago Bernabéu|Spanish footballer|1978-06-02|1895-06-08|Madrid|40.42|-3.7|84
Ronald George Wreyford Norrish|British chemist|1978-06-07|1897-11-09|Cambridge|52.21|0.12|56
Manne Siegbahn|Swedish physicist|1978-09-24|1886-12-03|Stockholm|59.34|18.07|81|X-ray spectroscopy
Jacques Brel|Belgian singer|1978-10-09|1929-04-08|Bobigny|48.91|2.42|82|Ne me quitte pas|Amsterdam
Norman Rockwell|American painter and illustrator|1978-11-08|1894-02-03|Stockbridge|42.29|-73.32|53|Freedom of Speech|Freedom from Fear
Margaret Mead|American anthropologist|1978-11-15|1901-12-16|New York|40.71|-74.01|98|Coming of Age in Samoa
Giorgio de Chirico|Italian artist|1978-11-20|1888-07-10|Rome|41.89|12.48|66|The Song of Love|Mystery and Melancholy of a Street
Vincent du Vigneaud|American biochemist|1978-12-11|1901-05-18|White Plains|41.03|-73.77|55
Sid Vicious|English bassist|1979-02-02|1957-05-10|Manhattan|40.73|-73.99|75
Dennis Gabor|Hungarian-British physicist, inventor of holography|1979-02-08|1900-06-05|London|51.51|-0.13|88
Jean Renoir|French film director and screenwriter|1979-02-12|1894-09-15|Beverly Hills|34.07|-118.4|73
Giulio Natta|Italian chemist|1979-05-02|1903-02-26|Bergamo|45.7|9.67|69
Mary Pickford|Canadian actress and producer|1979-05-29|1892-04-08|Santa Monica|34.02|-118.48|102
John Wayne|American actor|1979-06-11|1907-05-26|Westwood|34.06|-118.43|122
Shinichiro Tomonaga|Japanese physicist|1979-07-08|1906-03-31|Tokyo|35.68|139.77|77|quantum electrodynamics|interaction picture
Robert Burns Woodward|American chemist|1979-07-08|1917-04-10|Cambridge|42.38|-71.11|69
Herbert Marcuse|German philosopher, sociologist, and political theorist|1979-07-29|1898-07-19|Starnberg|48|11.34|88|One-Dimensional Man|Eros and Civilization
Ernst Chain|German-born British biochemist|1979-08-12|1906-06-19|Castlebar|53.86|-9.3|63
Giuseppe Meazza|Italian association football player and manager|1979-08-21|1910-08-23|Rapallo|44.35|9.23|67
Mika Waltari|Finnish writer|1979-08-26|1908-09-19|Helsinki|60.17|24.94|61
Elizabeth Bishop|American poet|1979-10-06|1911-02-08|Boston|42.36|-71.06|59|One Art
Cecilia Payne-Gaposchkin|British-born American astronomer|1979-12-07|1900-05-10|Cambridge|42.38|-71.11|63
Erich Fromm|German-American sociologist and psychoanalyst|1980-03-18|1900-03-23|Muralto|46.17|8.8|108|The Art of Loving|Escape from Freedom
Roland Barthes|French philosopher and essayist|1980-03-26|1915-11-12|Paris|48.86|2.35|83|Mythologies
Jesse Owens|American track and field athlete|1980-03-31|1913-09-12|Tucson|32.22|-110.93|97
Alejo Carpentier|Cuban-French writer and musicologist|1980-04-24|1904-12-26|Paris|48.86|2.31|101|The Kingdom of this World|Explosion in a Cathedral
Alfred Hitchcock|British filmmaker|1980-04-29|1899-08-13|Bel Air|34.08|-118.45|190|Psycho|Vertigo
Henry Miller|American novelist|1980-06-07|1891-12-26|Pacific Palisades|34.05|-118.53|97|Tropic of Cancer|Tropic of Capricorn
Peter Sellers|British actor and comedian|1980-07-24|1925-09-08|Fitzrovia|51.52|-0.14|95
Vladimir Vysotsky|Soviet singer-songwriter and actor|1980-07-25|1938-01-25|Moscow|55.75|37.62|118
Willard Libby|American physical chemist|1980-09-08|1908-12-17|Los Angeles|34.05|-118.24|72
Jean Piaget|Swiss psychologist, biologist, logician, philosopher and academic|1980-09-16|1896-08-09|Geneva|46.2|6.15|107
Steve McQueen|American actor|1980-11-07|1930-03-24|Ciudad Juárez|31.67|-106.42|80
Mae West|American actress, singer, screenwriter, and writer|1980-11-22|1893-08-17|Hollywood|34.1|-118.33|112
John Lennon|British musician|1980-12-08|1940-10-09|New York|40.71|-74.01|186|Imagine
Marshall McLuhan|Canadian educator, philosopher, and scholar|1980-12-31|1911-07-21|Toronto|43.67|-79.39|90
Harold Urey|American physical chemist|1981-01-05|1893-04-29|La Jolla|32.84|-117.28|77
Joe Louis|American boxer|1981-04-12|1914-05-13|Las Vegas|36.17|-115.15|64
Bob Marley|Jamaican reggae musician|1981-05-11|1945-02-06|Miami|25.77|-80.19|166
William Saroyan|Armenian-American novelist, playwright, and short story writer|1981-05-18|1908-08-31|Fresno|36.78|-119.79|73|The Time of Your Life|My Name Is Aram
William Wyler|Swiss-German-American director and producer|1981-07-27|1902-07-01|Los Angeles|34.05|-118.24|72|Ben-Hur|Roman Holiday
Hideki Yukawa|Japanese theoretical physicist|1981-09-08|1907-01-23|Sakyō-ku|35.05|135.78|94|pion|Yukawa potential
Jacques Lacan|French psychoanalyst and writer|1981-09-09|1901-04-13|Paris|48.85|2.33|85|Écrits|Seminars of Jacques Lacan
Eugenio Montale|Italian poet|1981-09-12|1896-10-12|Milan|45.47|9.19|94|Auto da fé|Dinard butterfly
Bill Shankly|Scottish footballer and manager|1981-09-29|1913-09-02|Liverpool|53.41|-2.99|67
Will Durant|American historian, philosopher and writer|1981-11-07|1885-11-05|Los Angeles|34.05|-118.24|69
William Holden|American actor|1981-11-12|1918-04-17|Santa Monica|34.02|-118.48|74
Hans Krebs|German-British biochemist|1981-11-22|1900-08-25|Oxford|51.75|-1.26|67|tricarboxylic acid cycle|urea cycle
Max Euwe|Dutch chess player and mathematician|1981-11-26|1901-05-20|Amsterdam|52.37|4.88|77
Natalie Wood|American actress|1981-11-29|1938-07-20|Santa Catalina Island|33.38|-118.42|74
Huang Xianfan|Chinese historian, ethnologist and educator|1982-01-18|1899-11-13|Guilin|25.27|110.28|172|General History of the Zhuang
Thelonious Monk|American jazz pianist and composer|1982-02-17|1917-10-10|Englewood|40.89|-73.98|62
Philip K. Dick|American science fiction author|1982-03-02|1928-12-16|Santa Ana|33.74|-117.88|97|Do Androids Dream of Electric Sheep?|The Man in the High Castle
John Belushi|American actor|1982-03-05|1949-01-24|Chateau Marmont|34.1|-118.37|60
Ayn Rand|Russian-born American writer and public philosopher|1982-03-06|1905-02-02|Manhattan|40.73|-73.99|127|Atlas Shrugged|The Fountainhead
Carl Orff|German composer|1982-03-29|1895-07-10|Munich|48.14|11.57|63|Carmina Burana|Catulli Carmina
Romy Schneider|German-French actress|1982-05-29|1938-09-23|Paris|48.86|2.31|71|La Piscine|Sissi
Rainer Werner Fassbinder|German filmmaker, playwright and actor|1982-06-10|1945-05-31|Munich|48.14|11.57|64|Anarchy in Bavaria
Roman Jakobson|Russian linguist|1982-07-18|1896-10-10|Cambridge|42.38|-71.11|67
Henry Fonda|American actor|1982-08-12|1905-05-16|Los Angeles|34.05|-118.24|100
Ingrid Bergman|Swedish actress|1982-08-29|1915-08-29|London|51.51|-0.13|126
Grace Kelly|American actress and Princess consort of Monaco|1982-09-14|1929-11-12|Monte Carlo|43.74|7.43|123
Anna Freud|Austrian-British psychoanalyst|1982-10-09|1895-12-03|London|51.51|-0.13|60|Children in the Hospital
Arthur Rubinstein|Polish-American classical pianist|1982-12-20|1887-01-28|Geneva|46.2|6.15|71
Louis Aragon|French poet|1982-12-24|1897-10-03|Paris|48.86|2.31|86
Garrincha|Brazilian association football player|1983-01-20|1933-10-28|Rio de Janeiro|-22.91|-43.21|79
George Cukor|American film director and producer|1983-01-24|1899-07-07|Los Angeles|34.05|-118.24|67
Louis de Funès|French actor and comedian|1983-01-27|1914-07-31|Nantes|47.22|-1.55|126
Tennessee Williams|American playwright|1983-02-25|1911-03-26|New York|40.71|-74.01|103|A Streetcar Named Desire|Cat on a Hot Tin Roof
Hergé|Belgian comics writer|1983-03-03|1907-05-22|Woluwe-Saint-Lambert|50.84|4.43|65|The Adventures of Tintin|Quick & Flupke
Gloria Swanson|American actress|1983-04-04|1899-03-27|Manhattan|40.73|-73.99|91
Mercè Rodoreda|Spanish writer|1983-04-13|1908-10-10|Girona|41.98|2.82|88|The Time of the Doves|War so much war
Anna Seghers|German writer|1983-06-01|1900-11-19|East Berlin|52.52|13.4|61|The Seventh Cross
Norma Shearer|Canadian-American actress|1983-06-12|1902-08-10|Woodland Hills|34.17|-118.61|69
Buckminster Fuller|American architect, systems theorist, author, designer, inventor and futurist|1983-07-01|1895-07-12|Los Angeles|34.05|-118.24|89|Dymaxion map|Montreal Biosphère
Luis Buñuel|Spanish-Mexican filmmaker|1983-07-29|1900-02-22|Mexico City|19.35|-99.14|123|The Discreet Charm of the Bourgeoisie|Un Chien Andalou
David Niven|British actor and novelist|1983-07-29|1910-03-01|Château-d’Oex|46.47|7.12|68
Raymond Aron|French philosopher, sociologist, journalist, and political scientist|1983-10-17|1905-03-14|Paris|48.86|2.36|65
Joan Miró|Spanish painter, sculptor, and ceramicist|1983-12-25|1893-04-20|Palma de Mallorca|39.57|2.65|134|Dona i Ocell|The Farm
Alfred Kastler|French physicist|1984-01-07|1902-05-03|Bandol|43.14|5.75|76|optical pumping|Nuclear acoustic resonance
Johnny Weissmuller|American swimmer, water polo player, and actor|1984-01-21|1904-06-02|Acapulco|16.86|-99.89|69
Julio Cortázar|Argentine writer and translator|1984-02-12|1914-08-26|Paris|48.88|2.36|118|Hopscotch
Mikhail Sholokhov|Soviet writer|1984-02-21|1905-05-24|Vyoshenskaya|49.63|41.73|119|And Quiet Flows the Don|Fate of a Man
Marvin Gaye|American R&B and soul singer|1984-04-01|1939-04-02|Los Angeles|34.05|-118.24|80
Pyotr Kapitsa|Soviet physicist|1984-04-08|1894-07-08|Moscow|55.75|37.62|91
Ansel Adams|American photographer and environmentalist|1984-04-22|1902-02-20|Carmel-by-the-Sea|36.56|-121.92|69|Moonrise, Hernandez, New Mexico|The Tetons and the Snake River
Michel Foucault|French philosopher|1984-06-25|1926-10-15|Paris|48.83|2.36|130|Madness and Civilization|Discipline and Punish
Richard Burton|Welsh actor|1984-08-05|1925-11-10|Céligny|46.35|6.2|91
Tigran Petrosian|Soviet Armenian Grandmaster and World Chess Champion|1984-08-13|1929-06-17|Moscow|55.75|37.62|79
Truman Capote|American writer|1984-08-25|1924-09-30|Bel Air|34.08|-118.45|106|Breakfast at Tiffany's|In Cold Blood
Paul Dirac|British theoretical physicist|1984-10-20|1902-08-08|Tallahassee|30.44|-84.28|125|Dirac equation|Dirac delta function
François Truffaut|French film director|1984-10-21|1932-02-06|Neuilly-sur-Seine|48.89|2.27|99
Vicente Aleixandre|Spanish poet|1984-12-14|1898-04-26|Madrid|40.42|-3.7|114
Marc Chagall|Belarusian-French artist|1985-03-28|1887-07-06|Saint-Paul-de-Vence|43.7|7.12|104|White Crucifixion|I and the Village
Jean Dubuffet|French artist|1985-05-12|1901-07-31|Paris|48.85|2.33|69|Monument with Standing Beast|Jardin d'émail
Heinrich Böll|German writer|1985-07-16|1917-12-21|Kreuzau|50.75|6.49|120|The Lost Honour of Katharina Blum|The Clown
Ruth Gordon|American actress and writer|1985-08-28|1896-10-30|Edgartown|41.39|-70.51|54
Paul Flory|American chemist|1985-09-08|1910-06-19|Big Sur|36.11|-121.63|60|Principles of Polymer Chemistry
George Pólya|Hungarian mathematician|1985-09-08|1887-12-13|Palo Alto|37.44|-122.16|54|How to Solve It|Pólya conjecture
Italo Calvino|Italian journalist and writer|1985-09-19|1923-10-15|Siena|43.32|11.33|89|If on a Winter’s Night a Traveler|The Baron in the Trees
Simone Signoret|French actress|1985-09-30|1921-03-25|Autheuil-Authouillet|49.1|1.28|76
Rock Hudson|American actor|1985-10-02|1925-11-17|Los Angeles|34.05|-118.24|69
Orson Welles|American actor and filmmaker|1985-10-10|1915-05-06|Hollywood|34.1|-118.33|114
Yul Brynner|Russian-born American actor|1985-10-10|1920-07-11|New York|40.71|-74.01|73
László Bíró|Hungarian-Argentine inventor|1985-10-24|1899-09-29|Buenos Aires|-34.6|-58.38|86
Elsa Morante|Italian novelist|1985-11-25|1912-08-18|Rome|41.89|12.48|52|History
Robert Graves|English poet and novelist|1985-12-07|1895-07-24|Deià|39.75|2.63|77|I, Claudius|The White Goddess
Anne Baxter|American actress|1985-12-12|1923-05-07|New York|40.71|-74.01|68
Juan Rulfo|Mexican writer|1986-01-07|1917-05-16|Mexico City|19.35|-99.14|87|Pedro Páramo Paternina|The Burning Plain and Other Stories
Jaroslav Seifert|Czechoslovak poet, Nobel prize laureate|1986-01-10|1901-09-23|Prague|50.09|14.42|96|Všecky krásy světa
Frank Herbert|American writer|1986-02-11|1920-10-08|Madison|43.07|-89.38|92|Dune
Jiddu Krishnamurti|Indian spiritual philosopher, mystic, speaker and writer|1986-02-17|1895-05-12|Ojai|34.45|-119.25|106|The First and Last Freedom|Krishnamurti Foundation
Georgia O'Keeffe|American modernist artist|1986-03-06|1887-11-15|Santa Fe|35.67|-105.97|97|Horse's Skull on Blue
James Cagney|American actor and dancer|1986-03-30|1899-07-17|Stanford|41.88|-73.7|92
Leonid Kantorovich|Russian mathematician|1986-04-07|1912-01-19|Moscow|55.75|37.62|69|Kantorovich inequality|Kantorovich theorem
James Rainwater|American physicist|1986-05-31|1917-12-09|New York|40.71|-74.01|65
Jorge Luis Borges|Argentine writer, essayist, poet and translator|1986-06-14|1899-08-24|Geneva|46.2|6.15|224|The Library of Babel
Henry Moore|English sculptor|1986-08-31|1898-07-30|Much Hadham|51.85|0.07|71|Draped Seated Woman|Two-Piece Reclining Figure: Points
Nikolay Semyonov|Soviet physical chemist|1986-09-25|1896-04-15|Moscow|55.75|37.62|67
Albert Szent-Györgyi|Hungarian biochemist, Nobel Prize laureate in Physiology or Medicine in 1937|1986-10-22|1893-09-16|Woods Hole|41.53|-70.66|83
Cary Grant|British-American actor|1986-11-29|1904-01-18|Davenport|41.54|-90.59|100|North by Northwest|Charade
Andrei Tarkovsky|Soviet and Russian film director, screenwriter, film editor, film theorist|1986-12-29|1932-04-04|Paris|48.86|2.35|101|Stalker|Solaris
Carl Rogers|American psychologist|1987-02-04|1902-01-08|La Jolla|32.84|-117.28|76
Andy Warhol|American artist, film director, and producer|1987-02-22|1928-08-06|Manhattan|40.73|-73.99|181|Chelsea Girls|Marilyn Diptyque
Louis de Broglie|French physicist, pioneer of wave mechanics|1987-03-19|1892-08-15|Louveciennes|48.86|2.12|101|matter wave
Primo Levi|Italian chemist, partisan, Holocaust survivor, and writer|1987-04-11|1919-07-31|Turin|45.08|7.68|92|If This Is a Man|The Periodic Table
Dalida|Egyptian-French singer and actress|1987-05-03|1933-01-17|Paris|48.89|2.34|74
Rita Hayworth|American actress|1987-05-14|1918-10-17|New York|40.71|-74.01|106|Gilda|The Lady from Shanghai
John Howard Northrop|American biochemist|1987-05-27|1891-07-05|Wickenburg|33.97|-112.75|71
Fred Astaire|American dancer, choreographer, actor, and singer|1987-06-22|1899-05-10|Los Angeles|34.05|-118.24|103
John Huston|American film director, screenwriter, and actor|1987-08-28|1906-08-05|Middletown|41.55|-71.29|71|Chinatown|The African Queen
Jean Anouilh|French playwright and screenwriter|1987-10-03|1910-06-23|Lausanne|46.53|6.63|77
Walter Houser Brattain|American physicist|1987-10-13|1902-02-10|Seattle|47.6|-122.33|78
Andrey Kolmogorov|Russian mathematician|1987-10-20|1903-04-25|Moscow|55.75|37.62|77|probability axioms|Kolmogorov complexity
Luis Federico Leloir|Argentine biochemist|1987-12-02|1906-09-06|Catamarca Province|-28.47|-65.78|87
Marguerite Yourcenar|Belgian-born French novelist and essayist|1987-12-17|1903-06-08|Northeast Harbor|44.29|-68.29|93|Memoirs of Hadrian|L'Oeuvre au noir
Isidor Isaac Rabi|American physicist|1988-01-11|1898-07-29|Manhattan|40.73|-73.99|87
Richard Feynman|American theoretical physicist|1988-02-15|1918-05-11|Los Angeles|34.05|-118.24|159|Feynman diagram|Feynman point
Clifford D. Simak|American writer, journalist|1988-04-25|1904-08-03|Minneapolis|44.98|-93.27|54|Way Station
Robert A. Heinlein|American author and aeronautical engineer|1988-05-08|1907-07-07|Carmel-by-the-Sea|36.56|-121.92|101|Starship Troopers|Stranger in a Strange Land
Chet Baker|American jazz trumpeter and vocalist|1988-05-13|1929-12-23|Amsterdam|52.37|4.88|55
Ernst Ruska|German physicist|1988-05-27|1906-12-25|West Berlin|52.5|13.28|76
Raj Kapoor|Indian actor and filmmaker|1988-06-02|1924-12-14|New Delhi|28.61|77.21|78
Nico|German singer and actress|1988-07-18|1938-10-16|Ibiza|38.91|1.43|54
Raymond Carver|American short story writer and poet|1988-08-02|1938-05-25|Port Angeles|48.11|-123.44|56
Enzo Ferrari|Italian racing driver and entrepreneur|1988-08-12|1898-02-18|Modena|44.65|10.93|77
Jean-Michel Basquiat|American artist|1988-08-12|1960-12-22|Manhattan|40.73|-73.99|58
Luis Walter Alvarez|American experimental physicist, inventor, and professor|1988-09-01|1911-06-13|Berkeley|37.87|-122.27|83
Roy Orbison|American musician|1988-12-06|1936-04-23|Nashville|36.16|-86.77|66|Oh, Pretty Woman|Crying
Nikolaas Tinbergen|Dutch Zoologist, ethologist|1988-12-21|1907-04-15|Oxford|51.75|-1.26|61
Salvador Dalí|Spanish artist|1989-01-23|1904-05-11|Figueres|42.27|2.95|276|The Persistence of Memory|The Great Masturbator
Osamu Tezuka|Japanese cartoonist and animator|1989-02-09|1928-11-03|Tokyo|35.69|139.69|67|Astro Boy|Kimba the White Lion
Emilio G. Segrè|Italian physicist and Nobel laureate|1989-04-22|1905-02-01|Lafayette|37.89|-122.12|80
Lucille Ball|American actress|1989-04-26|1911-08-06|Beverly Grove|34.07|-118.38|84
Sergio Leone|Italian filmmaker|1989-04-30|1929-01-03|Rome|41.89|12.48|90|The Good, the Bad and the Ugly|A Fistful of Dollars
George Wells Beadle|American geneticist|1989-06-09|1903-10-22|Pomona|34.06|-117.76|60
Laurence Olivier|English actor and director|1989-07-11|1907-05-22|Steyning|50.89|-0.33|95|Rebecca|Hamlet
William Shockley|American physicist and inventor|1989-08-12|1910-02-13|Stanford|37.42|-122.17|93
Georges Simenon|Belgian writer|1989-09-04|1903-02-13|Lausanne|46.53|6.63|88|Jules Maigret
Irving Berlin|American composer and lyricist|1989-09-22|1888-05-11|New York|40.71|-74.01|73|White Christmas|Alexander's Ragtime Band
Bette Davis|American actress|1989-10-06|1908-04-05|Neuilly-sur-Seine|48.89|2.27|112
Vladimir Horowitz|Russian/Ukrainian and American pianist|1989-11-05|1903-10-01|New York|40.71|-74.01|60
Lee Van Cleef|American actor|1989-12-16|1925-01-09|Oxnard|34.19|-119.18|61
Samuel Beckett|Irish writer|1989-12-22|1906-04-13|Paris|48.83|2.33|140|Waiting for Godot|Endgame
Barbara Stanwyck|American actress|1990-01-20|1907-07-16|Santa Monica|34.02|-118.48|86
Ava Gardner|American actress|1990-01-25|1922-12-24|Westminster|51.5|-0.13|89|The Barefoot Contessa|The Killers
Lev Yashin|Soviet football goalkeeper|1990-03-20|1929-10-22|Moscow|55.75|37.62|88
Greta Garbo|Swedish-American actress|1990-04-15|1905-09-18|New York|40.71|-74.01|118
Paulette Goddard|American actress|1990-04-23|1910-06-03|Ronco sopra Ascona|46.13|8.73|69
Ilya Frank|Soviet physicist|1990-06-22|1908-10-23|Moscow|55.75|37.62|74
Viktor Tsoi|Soviet rock musician|1990-08-15|1962-06-21|Latvian Soviet Socialist Republic|56.96|24.1|85|The Star Called Sun
Alberto Moravia|Italian writer and journalist|1990-09-26|1907-11-28|Rome|41.89|12.48|90|Contempt|Gli indifferenti
Patrick White|English-born Australian writer|1990-09-30|1912-05-28|Sydney|-33.87|151.21|92|Voss
Leonard Bernstein|American conductor and composer|1990-10-14|1918-08-25|New York|40.71|-74.01|83|West Side Story|Candide
Robert Hofstadter|American physicist and Nobel laureate|1990-11-17|1915-02-05|Stanford|37.42|-122.17|71
Roald Dahl|British writer and poet|1990-11-23|1916-09-13|Oxford|51.75|-1.26|108|Danny the Champion of the World
Aaron Copland|American composer, composition teacher, writer, and conductor|1990-12-02|1900-11-14|Sleepy Hollow|41.09|-73.86|62
Friedrich Dürrenmatt|Swiss author and dramatist|1990-12-14|1921-01-05|Neuchâtel|46.99|6.93|85|The Visit|The Physicists
Carl David Anderson|American physicist|1991-01-11|1905-09-03|San Marino|34.12|-118.11|85
John Bardeen|American physicist and engineer|1991-01-30|1908-05-23|Boston|42.36|-71.06|95
Margot Fonteyn|British ballerina|1991-02-21|1919-05-18|Panama City|8.97|-79.53|69
Serge Gainsbourg|French singer, songwriter, composer, writer, actor and director|1991-03-02|1928-04-02|Paris|48.86|2.31|70
Graham Greene|British writer, playwright and literary critic|1991-04-03|1904-10-02|Corseaux|46.47|6.83|111|The Quiet American|The Power and the Glory
Max Frisch|Swiss playwright and novelist|1991-04-04|1911-05-15|Zurich|47.37|8.54|73
David Lean|British filmmaker and editor|1991-04-16|1908-03-25|Limehouse|51.52|-0.03|64|Lawrence of Arabia|The Bridge on the River Kwai
Isaac Bashevis Singer|Polish-American writer|1991-07-24|1904-07-14|Miami|25.77|-80.19|114|The Magician of Lublin|Meshugah
Frank Capra|Italian-born American film director|1991-09-03|1897-05-18|La Quinta|33.68|-116.3|85
Edwin McMillan|American physicist|1991-09-07|1907-09-18|El Cerrito|37.92|-122.31|63
Dr. Seuss|American children's author and cartoonist|1991-09-24|1904-03-02|La Jolla|32.84|-117.28|79|The Cat in the Hat|How the Grinch Stole Christmas!
Miles Davis|American jazz trumpeter, bandleader, and composer|1991-09-28|1926-05-26|Santa Monica|34.02|-118.48|99
Yves Montand|French-Italian actor and singer|1991-11-09|1921-10-13|Senlis|49.21|2.59|74
Freddie Mercury|British singer, frontman of Queen|1991-11-24|1946-09-05|Kensington|51.5|-0.19|177|Bohemian Rhapsody|We Are the Champions
José Ferrer|American actor and director|1992-01-26|1912-01-08|Coral Gables|25.75|-80.27|81
Friedrich Hayek|Austrian and British economist|1992-03-23|1899-05-08|Freiburg im Breisgau|47.99|7.85|113|The Road to Serfdom|The Constitution of Liberty
Isaac Asimov|American writer and biochemist|1992-04-06|1920-01-02|Manhattan|40.73|-73.99|163|I, Robot|Foundation series
Satyajit Ray|Indian filmmaker and writer|1992-04-23|1921-05-02|Kolkata|22.57|88.37|146|Pather Panchali|Apur Sansar
Olivier Messiaen|French composer, organist and ornithologist|1992-04-27|1908-12-10|Clichy|48.9|2.31|66|Quatuor pour la fin du temps|Saint François d'Assise
Francis Bacon|Irish-born British figurative painter|1992-04-28|1909-10-28|Madrid|40.42|-3.7|71|Triptych, 1976
Marlene Dietrich|German and American actress and singer|1992-05-06|1901-12-27|Paris|48.87|2.31|204|The Blue Angel
Rafael Orozco|Colombian singer|1992-06-11|1954-03-24|Barranquilla|10.98|-74.8|194
Pumpuang Duangjan|Thai singer|1992-06-13|1961-08-04|Phitsanulok|16.82|100.26|83
Joan Fuster|Valencian writer and essayist|1992-06-21|1922-11-23|Sueca|39.2|-0.31|123|Nosaltres, els valencians|Diccionario para ociosos
Mikhail Tal|Soviet-Latvian chess player|1992-06-27|1936-11-09|Moscow|55.75|37.62|82
Astor Piazzolla|Argentine tango composer, bandoneon player and arranger|1992-07-04|1921-03-11|Buenos Aires|-34.6|-58.38|89|Libertango|Estaciones Porteñas
John Cage|American avant-garde composer|1992-08-12|1912-10-05|New York|40.71|-74.01|76|ORGAN²/ASLSP
Barbara McClintock|American scientist and cytogeneticist|1992-09-02|1902-06-16|Huntington|40.87|-73.43|95
Rudolf Nureyev|Soviet ballet dancer and choreographer|1993-01-06|1938-03-17|Levallois-Perret|48.89|2.29|76
Audrey Hepburn|British actress|1993-01-20|1929-05-04|Tolochenaz|46.5|6.47|154|Roman Holiday|My Fair Lady
Kōbō Abe|Japanese writer, playwright, photographer and inventor|1993-01-22|1924-03-07|Tama|35.64|139.45|74|The Woman in the Dunes
Lillian Gish|American actress|1993-02-27|1893-10-14|New York|40.71|-74.01|97
Helen Hayes|American actress|1993-03-17|1900-10-10|Nyack|41.09|-73.92|74
Polykarp Kusch|German-American physicist|1993-03-20|1911-01-26|Dallas|32.78|-96.81|70
Cantinflas|Mexican comic film actor, producer, and screenwriter|1993-04-20|1911-08-12|Mexico City|19.35|-99.14|80|Around the World in 80 Days|Pepe
William Golding|British novelist, Nobel laureate in Literature|1993-06-19|1911-09-19|Perranarworthal|50.21|-5.12|119|Lord of the Flies|To the Ends of the Earth
Vincent Price|American actor|1993-10-25|1911-05-27|Los Angeles|34.05|-118.24|66
Federico Fellini|Italian filmmaker|1993-10-31|1920-01-20|Rome|41.89|12.48|165|La Dolce Vita|8½
Severo Ochoa|Spanish physician|1993-11-01|1905-09-24|Carabanchel|40.38|-3.73|89
Anthony Burgess|English writer and composer|1993-11-22|1917-02-25|London|51.51|-0.13|77|A Clockwork Orange
Frank Zappa|American musician|1993-12-04|1940-12-21|Laurel Canyon|34.12|-118.38|110
Wolfgang Paul|German physicist|1993-12-07|1913-08-10|Bonn|50.74|7.1|71|quadrupole ion trap
Yevgeny Leonov|Soviet and Russian actor|1994-01-29|1926-09-02|Moscow|55.75|37.62|63
Jack Kirby|American comic book artist|1994-02-06|1917-08-28|Thousand Oaks|34.19|-118.88|63|Hulk|Captain America
Charles Bukowski|German-American writer|1994-03-09|1920-08-16|San Pedro|33.74|-118.29|106|Ham on Rye|Women
Eugène Ionesco|Romanian-French playwright|1994-03-28|1909-11-26|Paris|48.83|2.33|103|The Bald Soprano|Rhinoceros
Kurt Cobain|American rock musician, singer and songwriter|1994-04-05|1967-02-20|Seattle|47.6|-122.33|129|Nevermind|Smells Like Teen Spirit
Ayrton Senna|Brazilian racing driver|1994-05-01|1960-03-21|Imola Circuit|44.34|11.71|110
Erik Erikson|American German-born psychoanalyst & essayist|1994-05-12|1902-06-15|Harwich|41.69|-70.08|72
Julian Schwinger|American theoretical physicist|1994-07-16|1918-02-12|Los Angeles|34.05|-118.24|74|Schwinger effect|Lippmann–Schwinger equation
Dorothy Hodgkin|British chemist|1994-07-29|1910-05-12|Ilmington|52.09|-1.69|110
Elias Canetti|Bulgarian-born Swiss and British Jewish modernist novelist, playwright, memoirist|1994-08-14|1905-07-25|Zurich|47.37|8.54|112|Auto-da-Fé|Crowds and Power
Linus Pauling|American scientist|1994-08-19|1901-02-28|Big Sur|36.11|-121.63|112
Jessica Tandy|British actress|1994-09-11|1909-06-07|Easton|41.27|-73.3|64
Karl Popper|Austrian–British philosopher, academic and social commentator|1994-09-17|1902-07-28|London|51.51|-0.13|132|The Open Society and Its Enemies|The Logic of Scientific Discovery
Burt Lancaster|American actor|1994-10-20|1913-11-02|Century City|34.06|-118.42|84
Eugene Paul Wigner|Hungarian-American physicist and mathematician|1995-01-01|1902-11-17|Princeton|40.35|-74.66|98|Wigner's theorem
Donald Pleasence|British actor|1995-02-02|1919-10-05|Saint-Paul-de-Vence|43.7|7.12|76
Selena|American singer|1995-03-31|1971-04-16|Corpus Christi|27.74|-97.4|124|Como la Flor|Amor Prohibido
Hannes Alfvén|Swedish electrical engineer, plasma physicist and science fiction author|1995-04-02|1908-05-30|Danderyd|59.4|18.08|85|The Great Computer. A Vision|The End of Man?
Ginger Rogers|American actress and dancer|1995-04-25|1911-07-16|Rancho Mirage|33.77|-116.42|82|Top Hat|Monkey Business
Mikhail Botvinnik|Soviet chess player|1995-05-05|1911-08-17|Moscow|55.75|37.62|84
Teresa Teng|Taiwanese singer|1995-05-08|1953-01-29|Chiang Mai|18.79|98.98|81|I Only Care About You|Changhuan
Emil Cioran|Romanian-French philosopher and essayist|1995-06-20|1911-04-08|Paris|48.83|2.36|83|A Short History of Decay|The Trouble With Being Born
Juan Manuel Fangio|Argentine racing driver|1995-07-17|1911-06-24|Buenos Aires|-34.6|-58.38|106
Subrahmanyan Chandrasekhar|Indian-American astrophysicist|1995-08-21|1910-10-19|Chicago|41.88|-87.63|94|Chandrasekhar limit|dynamical friction
Michael Ende|German writer|1995-08-28|1929-11-12|Filderstadt|48.67|9.22|73|The Neverending Story|Momo
Gilles Deleuze|French philosopher|1995-11-04|1925-01-18|Paris|48.88|2.31|89|Anti-Oedipus|A Thousand Plateaus
Konrad Zuse|German computer scientist and engineer|1995-12-18|1910-06-22|Hünfeld|50.67|9.77|69|Z3|Plankalkül
Dean Martin|American singer, actor, comedian and film producer|1995-12-25|1917-06-07|Beverly Hills|34.07|-118.4|84
Joseph Brodsky|Russian-American poet, essayist, and Nobel laureate|1996-01-28|1940-05-24|Brooklyn|40.65|-73.95|126|Gorbunov and Gorchakov
Gene Kelly|American dancer, actor, singer, director and choreographer|1996-02-02|1912-08-23|Beverly Hills|34.07|-118.4|88
Marguerite Duras|French writer and film director|1996-03-03|1911-04-04|Paris|48.85|2.33|81|The Lover|The Ravishing of Lol Stein
Krzysztof Kieślowski|Polish film director and screenwriter|1996-03-13|1941-06-27|Warsaw|52.23|21.01|70
Odysseas Elytis|Greek poet and art critic|1996-03-18|1911-11-02|Athens|37.98|23.73|86|Axion Esti
Ella Fitzgerald|American jazz singer|1996-06-15|1917-04-25|Beverly Hills|34.07|-118.4|104
Thomas Kuhn|American historian, physicist and philosopher|1996-06-17|1922-07-18|Cambridge|42.38|-71.11|78|The Structure of Scientific Revolutions|The Copernican Revolution
Claudette Colbert|American actress|1996-07-30|1903-09-13|Speightstown|13.25|-59.64|88
Tadeusz Reichstein|Polish-Swiss chemist|1996-08-01|1897-07-20|Basel|47.56|7.59|70
Victor Ambartsumian|Soviet Armenian astrophysicist|1996-08-12|1908-09-18|Byurakan|40.34|44.27|65
Paul Erdős|Hungarian mathematician|1996-09-20|1913-03-26|Warsaw|52.23|21.01|84|Erdős–Straus conjecture|Erdős–Borwein constant
Abdus Salam|Pakistani physicist and Nobel laureate|1996-11-21|1926-01-29|Oxford|51.75|-1.26|87
Marcello Mastroianni|Italian actor|1996-12-19|1924-09-28|Paris|48.85|2.33|99
Carl Sagan|American astrophysicist, cosmologist and author|1996-12-20|1934-11-09|Seattle|47.6|-122.33|146|Cosmos: A Personal Voyage|Cosmos
Melvin Calvin|American biochemist|1997-01-08|1911-04-08|Berkeley|37.87|-122.27|69
Clyde Tombaugh|American astronomer|1997-01-17|1906-02-04|Las Cruces|32.31|-106.78|70
Chien-Shiung Wu|Chinese-American physicist|1997-02-16|1912-05-31|New York|40.71|-74.01|67
Edward Mills Purcell|American physicist|1997-03-07|1912-08-30|Cambridge|42.38|-71.11|77|Electricity and Magnetism
The Notorious B.I.G.|American rapper|1997-03-09|1972-05-21|Los Angeles|34.05|-118.24|71
Allen Ginsberg|American poet and writer|1997-04-05|1926-06-03|East Village|40.73|-73.99|95|Howl|Kaddish
Jacques Cousteau|French naval officer, oceanographer, filmmaker and author|1997-06-25|1910-06-11|Paris|48.88|2.31|101
Robert Mitchum|American actor|1997-07-01|1917-08-06|Santa Barbara|34.43|-119.71|76
James Stewart|American actor and military officer|1997-07-02|1908-05-20|Beverly Hills|34.07|-118.4|100|It's a Wonderful Life|Vertigo
Yuri Nikulin|Soviet and Russian actor and clown|1997-08-21|1921-12-18|Moscow|55.75|37.62|63
Viktor Frankl|Austrian Holocaust survivor, psychiatrist, philosopher and author|1997-09-02|1905-03-26|Vienna|48.21|16.37|83|Man's Search for Meaning|The Doctor and the Soul
Burgess Meredith|American actor|1997-09-09|1907-11-16|Malibu|34.03|-118.69|64
John Denver|American singer|1997-10-12|1943-12-31|Monterey|36.6|-121.89|65|Take Me Home, Country Roads
Toshirō Mifune|Japanese actor|1997-12-24|1920-04-01|Mitaka|35.68|139.56|125|Seven Samurai|Rashomon
Kenichi Fukui|Japanese chemist|1998-01-09|1918-10-04|Kyoto|35.01|135.77|65
Halldór Laxness|Icelandic author|1998-02-08|1902-04-23|Reykjavík|64.15|-21.93|102
Ernst Jünger|German writer|1998-02-17|1895-03-29|Riedlingen|48.16|9.47|71|Storm of Steel|Eumeswil
Derek Barton|English organic chemist|1998-03-16|1918-09-08|College Station|30.6|-96.31|58
Octavio Paz|Mexican poet and diplomat, Nobel laureate|1998-04-19|1914-03-31|Mexico City|19.35|-99.14|150
Jean-François Lyotard|French philosopher, sociologist, and literary theorist|1998-04-21|1924-08-10|Paris|48.84|2.3|64
Carlos Castañeda|Peruvian-American author|1998-04-27|1925-12-25|Los Angeles|34.05|-118.24|93
Allan McLeod Cormack|American physicist|1998-05-07|1924-02-23|South East England|51.3|-0.8|63
Frank Sinatra|American singer and actor|1998-05-14|1915-12-12|Los Angeles|34.05|-118.24|141
Alan Shepard|American astronaut, first American in space, lunar explorer|1998-07-21|1923-11-18|Pebble Beach|36.57|-121.95|71
Frederick Reines|American physicist|1998-08-26|1918-03-16|Orange|33.8|-117.83|68|neutrino
Akira Kurosawa|Japanese filmmaker|1998-09-06|1910-03-23|Setagaya|35.65|139.65|178|Seven Samurai|Rashomon
Florence Griffith Joyner|American track and field athlete|1998-09-21|1959-12-21|Mission Viejo|33.61|-117.66|58
Momoko Kōchi|Japanese actress|1998-11-05|1932-03-07|Shibuya|35.66|139.7|73
Jean Marais|French actor and theatre director|1998-11-08|1913-12-11|Cannes|43.55|7.02|78|Bust of Jean Gabin
Iris Murdoch|Irish-born British writer and philosopher|1999-02-08|1919-07-15|Oxford|51.75|-1.26|78|The Sea, the Sea|The Bell
Henry Way Kendall|American particle physicist and Nobel laureate|1999-02-15|1926-12-09|Wakulla County|30.15|-84.38|65
Gertrude B. Elion|American biochemist and pharmacologist|1999-02-21|1918-01-23|Chapel Hill|35.91|-79.05|88
Glenn T. Seaborg|American chemist|1999-02-25|1912-04-19|Lafayette|37.89|-122.12|78
Stanley Kubrick|American filmmaker and photographer|1999-03-07|1928-07-26|St Michael|51.75|-0.39|163|2001: A Space Odyssey|The Shining
Yehudi Menuhin|American violinist and conductor|1999-03-12|1916-04-22|Berlin|52.52|13.38|58
Arthur Leonard Schawlow|American physicist|1999-04-28|1921-05-05|Palo Alto|37.44|-122.16|73
Mario Puzo|American author, screenwriter, and journalist|1999-07-02|1920-10-15|Long Island|40.79|-73.23|87|The Godfather
Pete Conrad|American astronaut and lunar explorer|1999-07-08|1930-06-02|Ojai|34.45|-119.25|57
Anatoliy Solovyanenko|Ukrainian singer|1999-07-29|1932-09-25|Obukhiv Raion|50.12|30.62|120
George C. Scott|American actor, film director and producer|1999-09-22|1927-10-18|Westlake Village|34.14|-118.82|62|Dr. Strangelove|Patton
Wilt Chamberlain|American basketball player|1999-10-12|1936-08-21|Bel Air|34.08|-118.45|73
Joseph Heller|American writer|1999-12-12|1923-05-01|East Hampton|40.96|-72.18|67|Catch-22|God Knows
Robert Bresson|French film director|1999-12-18|1901-09-25|Droue-sur-Drouette|48.6|1.7|61
Hedy Lamarr|Austrian-American actress and inventor|2000-01-19|1914-11-09|Casselberry|28.66|-81.32|105|Algiers|Samson and Delilah
Jim Varney|American actor|2000-02-10|1949-06-15|White House|36.47|-86.66|74|Ernest P. Worrell
Stanley Matthews|English association football player|2000-02-23|1915-02-01|Newcastle-under-Lyme|53.01|-2.23|58
Barbara Cartland|English writer and media personality|2000-05-21|1901-07-09|Hatfield|51.76|-0.23|60|Le choix de l'amour
John Gielgud|British actor and theatre director|2000-05-21|1904-04-14|Wotton House|51.84|-1.01|60
Vittorio Gassman|Italian actor|2000-06-29|1922-09-01|Rome|41.89|12.48|58|Big Deal on Madonna Street|Il sorpasso
Walter Matthau|American actor, comedian and director|2000-07-01|1920-10-01|Santa Monica|34.02|-118.48|67
Alec Guinness|British actor|2000-08-05|1914-04-02|Midhurst|50.98|-0.74|82
Loretta Young|American actress|2000-08-12|1913-01-06|Los Angeles|34.05|-118.24|69
Gherman Titov|Soviet cosmonaut|2000-09-20|1935-09-11|Moscow|55.75|37.62|60
Konrad Emil Bloch|German American biochemist|2000-10-15|1912-01-21|Lexington|42.45|-71.23|58
Louis Néel|French physicist|2000-11-17|1904-11-22|Brive-la-Gaillarde|45.16|1.53|72
Emil Zátopek|Czech long-distance runner|2000-11-21|1922-09-19|Prague|50.09|14.42|64
Willard Van Orman Quine|American philosopher and logician|2000-12-25|1908-06-25|Boston|42.36|-71.06|63|Duhem–Quine thesis|Quine–McCluskey algorithm
Claude Shannon|American mathematician and information theorist|2001-02-24|1916-04-30|Medford|42.42|-71.11|71|information entropy|Nyquist–Shannon sampling theorem
Clifford Shull|American physicist|2001-03-31|1915-09-23|Medford|42.42|-71.11|62
Douglas Adams|British science fiction writer and humorist|2001-05-11|1952-03-11|Santa Barbara|34.43|-119.71|134|The Hitchhiker's Guide to the Galaxy|The Private Life of Genghis Khan
Anthony Quinn|Mexican and American actor|2001-06-03|1915-04-21|Boston|42.36|-71.06|84
John Lee Hooker|American blues musician|2001-06-21|1917-08-22|Los Altos|37.37|-122.1|60
Tove Jansson|Finnish children's writer and illustrator|2001-06-27|1914-08-09|Helsinki|60.17|24.94|86|Moomins|Moomin comic strips
Jack Lemmon|American actor|2001-06-27|1925-02-08|Los Angeles|34.05|-118.24|80
Nikolay Basov|Soviet physicist|2001-07-01|1922-12-14|Moscow|55.75|37.62|76
Jorge Amado|Brazilian writer|2001-08-06|1912-08-10|Salvador|-12.98|-38.49|80|Gabriela, Clove and Cinnamon|Dona Flor and Her Two Husbands
Fred Hoyle|British astronomer|2001-08-20|1915-06-24|Bournemouth|50.72|-1.88|71|The Black Cloud|Hoyle's fallacy
Aaliyah|American R&B singer|2001-08-25|1979-01-16|Marsh Harbour|26.53|-77.07|79
Christiaan Barnard|South African cardiac surgeon|2001-09-02|1922-11-08|Paphos|34.78|32.43|66
Ken Kesey|American novelist|2001-11-10|1935-09-17|Eugene|44.05|-123.09|70|One Flew Over the Cuckoo's Nest|Sometimes a Great Notion
George Harrison|English musician and member of the Beatles|2001-11-29|1943-02-25|Los Angeles|34.05|-118.24|125|Something|While My Guitar Gently Weeps
Alexander Prokhorov|Soviet and Russian physicist|2002-01-08|1916-07-11|Moscow|55.75|37.62|79
Camilo José Cela|Spanish writer|2002-01-17|1916-05-11|Madrid|40.42|-3.7|126|The Family of Pascual Duarte|The Hive
Astrid Lindgren|Swedish writer of fiction and screenplays|2002-01-28|1907-11-14|Stockholm|59.33|18.05|120|Ronja, the Robber's Daughter|The Brothers Lionheart
Max Perutz|Austrian-born British molecular biologist|2002-02-06|1914-05-19|Cambridge|52.21|0.12|63
Hans-Georg Gadamer|German philosopher|2002-03-13|1900-02-11|Heidelberg|49.41|8.69|79|Truth and Method
César Milstein|Argentine biochemist|2002-03-24|1927-10-08|Cambridge|52.21|0.12|87
Billy Wilder|Austrian and American filmmaker|2002-03-27|1906-06-22|Beverly Hills|34.07|-118.4|82|Some Like It Hot|Sunset Boulevard
Thor Heyerdahl|Norwegian anthropologist and adventurer|2002-04-18|1914-10-06|Colla Micheri|43.97|8.16|89
Stephen Jay Gould|American biologist and historian of science|2002-05-20|1941-09-10|New York|40.71|-74.01|68|punctuated equilibrium
Edsger W. Dijkstra|Dutch computer scientist|2002-08-06|1930-05-11|Nuenen|51.49|5.53|87|Dijkstra's algorithm|banker's algorithm
George Porter|British chemist|2002-08-31|1920-12-06|Canterbury|51.28|1.08|62
Richard Harris|Irish actor and singer|2002-10-25|1930-10-01|London Borough of Camden|51.54|-0.16|70|Gladiator|Harry Potter
James Coburn|American actor|2002-11-18|1928-08-31|Beverly Hills|34.07|-118.4|68
John Rawls|American philosopher, philosophy teacher|2002-11-24|1921-02-21|Lexington|42.45|-71.23|86|A Theory of Justice|Political Liberalism
Kalpana Chawla|American astronaut|2003-02-01|1962-03-17|Texas|31|-100|74
Alberto Sordi|Italian actor|2003-02-24|1920-06-15|Rome|41.89|12.48|65
Bernard Katz|German-British biophysicist|2003-04-20|1911-03-26|London|51.51|-0.13|59
Ilya Prigogine|Russian-Belgian physical chemist|2003-05-28|1917-01-25|Brussels metropolitan area|50.85|4.35|77
Gregory Peck|American actor|2003-06-12|1916-04-05|Los Angeles|34.05|-118.24|99
Katharine Hepburn|American actress|2003-06-29|1907-05-12|Fenwick|41.27|-72.36|134
Roberto Bolaño|Chilean author|2003-07-15|1953-04-28|Barcelona|41.38|2.18|82|2666|The Savage Detectives
Celia Cruz|Cuban singer|2003-07-16|1925-10-21|Fort Lee|40.85|-73.97|87
Bob Hope|American entertainer|2003-07-27|1903-05-29|Toluca Lake|34.15|-118.35|82
Charles Bronson|American actor|2003-08-30|1921-11-03|Los Angeles|34.05|-118.24|97
Edward Teller|Hungarian-American Jewish nuclear physicist|2003-09-09|1908-01-15|Stanford|37.42|-122.17|84
Johnny Cash|American country singer|2003-09-12|1932-02-26|Nashville|36.16|-86.77|119|I Walk the Line|Folsom Prison Blues
Elia Kazan|American director and actor|2003-09-28|1909-09-07|Manhattan|40.73|-73.99|82
Bertram Brockhouse|Canadian physicist|2003-10-13|1918-07-15|Hamilton|43.26|-79.87|64
Peter Ustinov|British actor, writer and director|2004-03-28|1921-04-16|Genolier|46.43|6.22|89
Ray Charles|American singer, pianist and songwriter|2004-06-10|1930-09-23|Beverly Hills|34.07|-118.4|107
Marlon Brando|American actor|2004-07-01|1924-04-03|Los Angeles|34.05|-118.24|159|The Godfather|Apocalypse Now
Jerry Goldsmith|American film composer|2004-07-21|1929-02-10|Beverly Hills|34.07|-118.4|59
Francis Crick|British molecular biologist, biophysicist, neuroscientist|2004-07-28|1916-06-08|La Jolla|32.84|-117.28|97|Life Itself: Its Origin and Nature
Henri Cartier-Bresson|French photographer|2004-08-03|1908-08-22|Montjustin|43.85|5.63|66
Czesław Miłosz|Polish-American poet and Nobel laureate|2004-08-14|1911-06-30|Kraków|50.06|19.94|123|The Captive Mind|Ocalenie
Laura Branigan|American singer and actress|2004-08-26|1952-07-03|East Quogue|40.85|-72.58|59
Janet Leigh|American actress|2004-10-03|1927-07-06|Beverly Hills|34.07|-118.4|64
Maurice Wilkins|New Zealand-born English physicist and biologist|2004-10-05|1916-12-15|Blackheath|51.47|0.01|71
Jacques Derrida|French philosopher|2004-10-09|1930-07-15|Paris|48.85|2.34|102
Christopher Reeve|American actor|2004-10-10|1952-09-25|Mount Kisco|41.2|-73.73|78
Stieg Larsson|Swedish author|2004-11-09|1954-08-15|Stockholm|59.33|18.07|68|Millennium
Susan Sontag|American writer and filmmaker, professor, and activist|2004-12-28|1933-01-16|New York|40.71|-74.01|96|On Photography|Against Interpretation
Philip Johnson|American architect|2005-01-25|1906-07-08|New Canaan|41.15|-73.49|67|Crystal Cathedral|Philip Johnson House
Ernst Mayr|German-American evolutionary biologist|2005-02-03|1904-07-05|Bedford|42.49|-71.28|62
Arthur Miller|American playwright and essayist|2005-02-10|1915-10-17|Roxbury|41.55|-73.3|114|Death of a Salesman|The Crucible
Omar Sívori|Italian-Argentine footballer|2005-02-17|1935-10-02|San Nicolás de los Arroyos|-33.33|-60.22|85
Hunter S. Thompson|American journalist and author|2005-02-20|1937-07-18|Woody Creek|39.27|-106.89|75|Fear and Loathing in Las Vegas|The Rum Diary
Hans Bethe|German-American nuclear physicist|2005-03-06|1906-07-02|Ithaca|42.44|-76.5|94|Bethe formula|Bethe-Slater curve
Kenzō Tange|Japanese architect|2005-03-22|1913-09-04|Minato|35.66|139.75|67|National Stadium in Tokyo|Yoyogi National Gymnasium
Saul Bellow|Canadian-American writer|2005-04-05|1915-06-10|Brookline|42.33|-71.12|121|The Adventures of Augie March|Herzog
Anne Bancroft|American actress|2005-06-06|1931-09-17|Manhattan|40.73|-73.99|85
Jack Kilby|American electrical engineer|2005-06-20|1923-11-08|Dallas|32.78|-96.81|79|integrated circuit
Claude Simon|French writer|2005-07-06|1913-10-10|Paris|48.85|2.34|91|Hommage à Piero della Francesca
Richard Smalley|American chemist|2005-10-28|1943-06-06|Houston|29.76|-95.38|61
John Fowles|English novelist|2005-11-05|1926-03-31|Axminster|50.78|-3|66|The French Lieutenant's Woman|The Collector
George Best|Northern Irish footballer|2005-11-25|1946-05-22|London|51.51|-0.13|88
Shelley Winters|American actress|2006-01-14|1920-08-18|Beverly Hills|34.07|-118.4|66
Don Knotts|American actor and stand-up comedian|2006-02-24|1924-07-21|Los Angeles|34.05|-118.24|57|The Andy Griffith Show
Owen Chamberlain|American physicist|2006-02-28|1920-07-10|Berkeley|37.87|-122.27|72
Stanisław Lem|Polish science fiction author, philosopher and futurologist|2006-03-27|1921-09-12|Kraków|50.06|19.94|103|Solaris|The Invincible
Raymond Davis Jr.|American scientist|2006-05-31|1914-10-14|New York|40.71|-74.01|65
György Ligeti|Hungarian composer|2006-06-12|1923-05-28|Vienna|48.21|16.37|56|Poème symphonique
Syd Barrett|British musician|2006-07-07|1946-01-06|Cambridge|52.21|0.12|74
Naguib Mahfouz|Egyptian writer|2006-08-30|1911-12-11|Agouza|30.05|31.22|175|Children of Gebelawi|Midaq Alley
Oriana Fallaci|Italian journalist|2006-09-15|1929-06-29|Florence|43.77|11.25|78
Marek Grechuta|Polish singer and composer|2006-10-09|1945-12-10|Kraków|50.06|19.94|62
Jack Palance|American actor|2006-11-10|1919-02-18|Montecito|34.43|-119.63|60
Ferenc Puskás|Hungarian association football player|2006-11-17|1927-04-01|Budapest|47.5|19.04|94
Robert Altman|American filmmaker|2006-11-20|1925-02-20|Los Angeles|34.05|-118.24|71
Philippe Noiret|French actor|2006-11-23|1930-10-01|Paris|48.86|2.31|60
Sidney Sheldon|American writer|2007-01-30|1917-02-11|Rancho Mirage|33.77|-116.42|66
Alan MacDiarmid|New Zealand chemist|2007-02-07|1927-04-14|Philadelphia|39.95|-75.16|60
Jean Baudrillard|French sociologist, philosopher and cultural theorist|2007-03-06|1929-07-27|Paris|48.85|2.33|85|The Consumer Society|The System of Objects
Kurt Vonnegut|American author|2007-04-11|1922-11-11|New York|40.71|-74.01|123|Slaughterhouse-Five|Cat's Cradle
Mstislav Rostropovich|Soviet and Russian cellist and conductor|2007-04-27|1927-03-27|Moscow|55.75|37.62|66
Pierre-Gilles de Gennes|French physicist|2007-05-18|1932-10-24|Orsay|48.7|2.19|67
Ingmar Bergman|Swedish director and screenwriter|2007-07-30|1918-07-14|Gotland|57.62|18.28|167|The Seventh Seal|Fanny and Alexander
Michelangelo Antonioni|Italian film director and screenwriter|2007-07-30|1912-09-29|Rome|41.89|12.48|81|Blowup|L'Avventura
Luciano Pavarotti|Italian operatic tenor|2007-09-06|1935-10-12|Modena|44.65|10.93|117
Jane Wyman|American actress|2007-09-10|1917-01-05|Rancho Mirage|33.77|-116.42|70
Deborah Kerr|British actress|2007-10-16|1921-09-30|Mid Suffolk|52.16|1.05|71
Arthur Kornberg|American biochemist|2007-10-26|1918-03-03|Stanford|37.42|-122.17|61
Karlheinz Stockhausen|German composer|2007-12-05|1928-08-22|Kürten|51.05|7.27|63|Licht|Klang
Edmund Hillary|New Zealand mountaineer and philanthropist|2008-01-11|1919-07-20|Auckland|-36.85|174.77|135
Bobby Fischer|American chess player|2008-01-17|1943-03-09|Reykjavík|64.15|-21.93|118
Heath Ledger|Australian actor|2008-01-22|1979-04-04|Manhattan|40.73|-73.99|110
Arthur C. Clarke|British science fiction writer, inventor, and futurist|2008-03-19|1917-12-16|Colombo|6.93|79.86|128|Rendezvous with Rama|2001: A Space Odyssey
Charlton Heston|American actor|2008-04-05|1923-10-04|Beverly Hills|34.07|-118.4|93
Albert Hofmann|Swiss chemist|2008-04-29|1906-01-11|Burg im Leimental|47.46|7.44|78
Sydney Pollack|American film director, producer and actor|2008-05-26|1934-07-01|Pacific Palisades|34.05|-118.53|80|Out of Africa|Tootsie
Yves Saint Laurent|French fashion designer|2008-06-01|1936-08-01|Paris|48.86|2.31|77|Le Smoking
Chingiz Aitmatov|Soviet and Kyrgyz author|2008-06-10|1928-12-12|Nuremberg|49.45|11.08|101|Jamilia|The Day Lasts More Than a Hundred Years
Aleksandr Solzhenitsyn|Russian writer, publicist, poet and politician|2008-08-03|1918-12-11|Moscow|55.75|37.62|160|The Gulag Archipelago|One Day in the Life of Ivan Denisovich
Paul Newman|American actor|2008-09-26|1925-01-26|Westport|41.14|-73.36|109
Michael Crichton|American author, screenwriter, film director|2008-11-04|1942-10-23|Los Angeles|34.05|-118.24|84|Jurassic Park
Harold Pinter|British playwright|2008-12-24|1930-10-10|London|51.51|-0.13|114|The Caretaker|The Birthday Party
Eartha Kitt|American singer and actress|2008-12-25|1927-01-17|Weston|41.23|-73.37|81|The Emperor's New Groove|Batman
John Updike|American novelist, poet|2009-01-27|1932-03-18|Danvers|42.58|-70.93|92|The Witches of Eastwick
Maurice Jarre|French composer and conductor|2009-03-28|1924-09-13|Malibu|34.03|-118.69|64|Lara's Theme
Michael Jackson|American singer, songwriter, record producer, and dancer|2009-06-25|1958-08-29|Los Angeles|34.05|-118.24|326|Thriller|Bad
Farrah Fawcett|American actress|2009-06-25|1947-02-02|Santa Monica|34.02|-118.48|80|Charlie's Angels
Les Paul|American jazz guitarist, country guitarist, songwriter and inventor|2009-08-13|1915-06-09|White Plains|41.03|-73.77|63
Sergey Mikhalkov|Soviet and Russian writer|2009-08-27|1913-03-13|Moscow|55.75|37.62|60|State Anthem of the Russian Federation|State Anthem of the Soviet Union
Aage Bohr|Danish physicist|2009-09-08|1922-06-19|Copenhagen|55.68|12.57|82|Nuclear Structure
Norman Borlaug|American biologist|2009-09-12|1914-03-25|Dallas|32.78|-96.81|82
Patrick Swayze|American actor and dancer|2009-09-14|1952-08-18|Los Angeles|34.05|-118.24|81|Ghost|Dirty Dancing
Mercedes Sosa|Argentine singer|2009-10-04|1935-07-09|Buenos Aires|-34.6|-58.38|81|Todo cambia
Claude Lévi-Strauss|French anthropologist and ethnologist|2009-10-30|1908-11-28|Paris|48.86|2.28|100
Vitaly Ginzburg|Russian physicist|2009-11-08|1916-10-04|Moscow|55.75|37.62|87
Jennifer Jones|American actress|2009-12-17|1919-03-02|Malibu|34.03|-118.69|66
Brittany Murphy|American actress and singer|2009-12-20|1977-11-10|Los Angeles|34.05|-118.24|70|Happy Feet|8 Mile
J. D. Salinger|American author|2010-01-27|1919-01-01|Cornish|43.46|-72.37|117|The Catcher in the Rye|Franny and Zooey
Vasily Smyslov|Soviet chess grandmaster|2010-03-27|1921-03-24|Moscow|55.75|37.62|65
Ronnie James Dio|American heavy metal singer|2010-05-16|1942-07-10|Houston|29.76|-95.38|74|Heaven and Hell|Holy Diver
Gary Coleman|American actor|2010-05-28|1968-02-08|Provo|40.23|-111.66|69
Dennis Hopper|American actor and film director|2010-05-29|1936-05-17|Venice|33.99|-118.46|81|Apocalypse Now|Blue Velvet
José Saramago|Portuguese novelist|2010-06-18|1922-11-16|Lanzarote|29.04|-13.63|136|Blindness|The Gospel According to Jesus Christ
Patricia Neal|American stage and film actress|2010-08-08|1926-01-20|Edgartown|41.39|-70.51|71
Gloria Stuart|American actress|2010-09-26|1910-07-04|Beverly Hills|34.07|-118.4|63
Tony Curtis|American actor|2010-09-29|1925-06-03|Henderson|36.03|-114.98|82
Georges Charpak|French physicist|2010-09-29|1924-08-01|Paris|48.85|2.34|81|Devenez sorciers, devenez savants
Benoit Mandelbrot|Polish-born, French and American mathematician|2010-10-14|1924-11-20|Cambridge|42.38|-71.11|82|Mandelbrot set|Zipf–Mandelbrot law
Harry Mulisch|Dutch writer|2010-10-30|1927-07-29|Amsterdam|52.37|4.88|75|The Discovery of Heaven|The Assault
Leslie Nielsen|Canadian-American actor and comedian|2010-11-28|1926-02-11|Fort Lauderdale|26.14|-80.14|78
Simon van der Meer|Dutch physicist|2011-03-04|1925-11-24|Geneva|46.2|6.15|77
Elizabeth Taylor|British-American actress|2011-03-23|1932-02-27|Beverly Grove|34.07|-118.38|148
Sidney Lumet|American director, producer and screenwriter|2011-04-09|1924-06-25|Manhattan|40.73|-73.99|74
Ernesto Sabato|Argentine writer, painter and physicist|2011-04-30|1911-06-24|Santos Lugares|-34.6|-58.55|100|El Túnel|On Heroes and Tombs
Willard Boyle|Canadian physicist and inventor|2011-05-07|1924-08-19|Truro|50.26|-5.05|69
Rosalyn Sussman Yalow|American medical physicist|2011-05-30|1921-07-19|The Bronx|40.85|-73.87|88
Amy Winehouse|English singer-songwriter|2011-07-23|1983-09-14|London Borough of Camden|51.54|-0.16|131
Baruj Benacerraf|Venezuelan-American immunologist|2011-08-02|1920-10-29|Jamaica Plain|42.31|-71.11|90
Rudolf Ludwig Mössbauer|German physicist and Nobel laureate|2011-09-14|1929-01-31|Grünwald|48.05|11.53|76
Steve Jobs|American entrepreneur, co-founder of Apple|2011-10-05|1955-02-24|Palo Alto|37.44|-122.16|233|iPhone|iPad
Dennis Ritchie|American computer scientist, creator of C|2011-10-12|1941-09-09|Berkeley Heights|40.68|-74.43|93|C|Unix
Joe Frazier|American boxer|2011-11-07|1944-01-12|Philadelphia|39.95|-75.16|73
Har Gobind Khorana|Indian-American molecular biologist|2011-11-09|1922-01-09|Concord|42.46|-71.35|77
Cesária Évora|Cape Verdean singer-songwriter|2011-12-17|1941-08-27|Mindelo|16.89|-24.99|75
Wisława Szymborska|Polish poet, Nobel Prize winner|2012-02-01|1923-07-02|Kraków|50.06|19.94|123|Cat in an Empty Apartment
Whitney Houston|American singer, actress, and film producer|2012-02-11|1963-08-09|The Beverly Hilton|34.07|-118.41|137|I Wanna Dance with Somebody|Saving All My Love for You
Matilde Camus|Spanish poet|2012-04-28|1919-09-26|Santander|43.47|-3.8|82
Carlos Fuentes|Mexican writer|2012-05-15|1928-11-11|Mexico City|19.35|-99.14|109|The Death of Artemio Cruz|Terra Nostra
Donna Summer|American singer|2012-05-17|1948-12-31|Naples|26.15|-81.8|80
Ray Bradbury|American author and screenwriter|2012-06-05|1920-08-22|Los Angeles|34.05|-118.24|121|Fahrenheit 451|The Martian Chronicles
Sally Ride|American astronaut and physicist|2012-07-23|1951-05-26|La Jolla|32.84|-117.28|91
Gore Vidal|American writer|2012-07-31|1925-10-03|Hollywood|34.1|-118.33|81|Myra Breckinridge
Neil Armstrong|American astronaut and lunar explorer|2012-08-25|1930-08-05|Cincinnati|39.1|-84.51|221
Michael Clarke Duncan|American actor|2012-09-03|1957-12-10|Los Angeles|34.05|-118.24|91
Hebe Camargo|Brazilian recording artist, television host, actress and singer|2012-09-29|1929-03-08|Morumbi|-23.6|-46.71|151
Oscar Niemeyer|Brazilian architect|2012-12-05|1907-12-15|Rio de Janeiro|-22.91|-43.21|98|Palácio do Planalto|Cathedral of Brasília
Ravi Shankar|Indian sitar player|2012-12-11|1920-04-07|San Diego|32.72|-117.16|96
Rita Levi-Montalcini|Italian neurologist|2012-12-30|1909-04-22|Rome|41.89|12.48|108
Conrad Bain|Canadian-American actor, personality, entertainer, and activist|2013-01-14|1923-02-04|Livermore|37.69|-121.76|83|Diff'rent Strokes|Maude
Donald Arthur Glaser|American physicist and neurobiologist|2013-02-28|1926-09-21|Berkeley|37.87|-122.27|80
Chinua Achebe|Nigerian novelist, poet, professor, and critic|2013-03-21|1930-11-16|Boston|42.36|-71.06|106|Things Fall Apart|A Man of the People
James Gandolfini|American actor|2013-06-19|1961-09-18|Rome|41.89|12.48|94
Pran|Indian actor|2013-07-12|1920-02-12|Mumbai|19.08|72.88|93
Seamus Heaney|Irish poet, playwright, translator, lecturer|2013-08-30|1939-04-13|Dublin|53.35|-6.26|106|Human Chain|Death of a Naturalist
Tom Clancy|American author|2013-10-01|1947-04-12|Baltimore|39.29|-76.61|80|The Hunt for Red October|Threat Vector
Lou Reed|American rock musician|2013-10-27|1942-03-02|East Hampton|40.96|-72.18|79|Transformer|Walk on the Wild Side
Doris Lessing|British novelist, poet, playwright, librettist, biographer, and short story writer|2013-11-17|1919-10-22|London|51.51|-0.13|135|The Golden Notebook|The Memoirs of a Survivor
Frederick Sanger|British biochemist|2013-11-19|1918-08-13|Cambridge|52.21|0.12|87
Paul Walker|American actor|2013-11-30|1973-09-12|Valencia|34.39|-118.56|100|Fast & Furious
Peter O'Toole|British-Irish actor|2013-12-14|1932-08-02|St John's Wood|51.54|-0.18|103
Joan Fontaine|British actress|2013-12-15|1917-10-22|Carmel Highlands|36.5|-121.93|79
`;
