# Select grids that keep words whole at the largest text sizes

Status: implemented for the react-native 1.24.0 release.

Scalewing request from FutMas.

Renderer: react-native
Missing surface: none new; a behaviour of the `SingleSelect` grid
(`variant="grid"`).
Problem: at the largest accessibility text sizes the grid halved its
columns (3 to 2), which still left too little room: FutMas's
start-a-league E2E run at accessibility-extra-extra-extra-large showed
"Wednesday" as "Wedn / esday", "Sunday" as "Sunda / y" and "Women" as
"Wome / n".
FutMas use: F-031's journey pages (Your league's players and ages, Your
season's days), and every grid after them.
Proposed behaviour: at an accessibility text size the grid measures its
own width and uses the most columns, up to the halved count, in which its
longest word fits a pill (padding and the chosen edge included), judged
generously at 0.65 of the type size a character: label words at the
label's size, a tile's detail words at the caption's. Labels and details
then wrap between words and never inside one; short answers ("1" to "5") keep their
columns; before the first measure it draws the halved count.
Failure boundary: a single word wider than the whole grid still wraps,
in one column; below an accessibility size nothing changes.
Tests: the column rule (`gridColumnsToFit`, `longestLabelWord`) and a
rendered grid that drops to one column once measured.
