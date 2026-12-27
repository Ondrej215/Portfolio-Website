import { Heading } from "../../../components/heading"
import { Subheading } from "../../../components/subheading"
import Link from "next/link"
import Image from "next/image"

export default function ChessGo() {
    return (<>
        <div className="background">
            <Heading text="Chess Go"/>
            <br></br>
            <Subheading text="Overview"></Subheading>
            <p className="paragraph">
                Chess Go is a chess application I developed that combines a chess engine, a player vs player mode and chess puzzles.  I built the engine independently because I wanted to understand how computers evaluate positions and make decisions, rather than relying on an existing engine.
            </p>
            <p className="paragraph">
                The project gave me the opportunity to explore how a computer can evaluate a position and choose a move, while building an application that people could use to play and practise chess.
            </p>
            <Image src="/assets/CGimage3.png" alt="gamemode selection screen" width={550} height={450} className="image"></Image>
            <br></br>
            <Subheading text="Technologies Used"></Subheading>
            <p className="paragraph">Most gamemodes made use of the Python library python-chess which handled checking and generating legal moves for me, so I could focus on designing the engine and gamemodes. My linear-regression derived piece square values came from the source below, with my adjustments made on top of these.</p>
            <Link className="link" href="https://www.talkchess.com/forum3/viewtopic.php?f=2&t=68311&start=19" target="_blank" rel="noopener noreferrer">Source</Link>
            <p className="paragraph">For the interface I used the Python GUI library tkinter for its flexibility and as it allowed me to create a responsive layout that works well on both mobile and PC.</p>
            <br></br>
            <Subheading text="Goals and Purpose"></Subheading>
            <p className="paragraph">
                Having played chess myself, I was curious about how to turn my understanding of a position into something a computer could evaluate. Material is relatively easy to quantify, but concepts such as piece activity and king safety are harder to express as numbers.
            </p>
            <p className="paragraph">
                I also wanted to investigate how much the engine could improve within a limited time per move. A more detailed evaluation might help it recognise a better position, but if that evaluation takes longer, the engine may have to search fewer positions before making its decision.
            </p>
            <Image src="/assets/CGimage.png" alt="player vs player gamemode" width={550} height={450} className="image"></Image>
            <br></br>
            <Subheading text="Features"></Subheading>
            <p className="paragraph">
                The engine uses minimax with alpha-beta pruning to compare possible moves and anticipate the opponent's responses. Its evaluation function combines material values with piece-square tables, which assign values to pieces based on where they stand on the board. I used linear regression to derive these values and experimented with additional heuristics for factors such as king safety.
            </p>
            <p className="paragraph">
                I used tapered evaluation to blend separate middlegame and endgame tables. The balance depends on the material remaining on the board, based on the number and value of the pieces. This lets the engine gradually shift its priorities as the position changes. For example, an active king becomes more valuable in the endgame, as does advancing pawns towards promotion.
            </p>
            <p className="paragraph">
                The engine also uses quiescence search to look beyond the normal search depth in tactically unsettled positions. I cached promising moves from earlier searches so they could be considered sooner, helping alpha-beta pruning cut off less useful branches.
            </p>
            <p className="paragraph">
                To make better use of the time available, I also varied the search depth with the stage of the game. The engine typically searched to around depth 4 in the early middlegame, but could reach depths of 8 or 9 in endgames with fewer pieces. It took up to roughly five or six seconds per move and, in testing, was capable of beating Chess.com bots rated around 2000 Elo.
            </p>
            <Image src="/assets/CGimage4.png" alt="player vs AI gamemode" width={550} height={450} className="image"></Image>
            <p className="paragraph">
                There was also a big focus on ensuring the app is accessible to anyone of any chess level. I therefore introduced various difficulties for the chess engine rather than only letting the user play the engine at full strength. I achieved this by introducing some noise to the engine's evaluation. The lower the difficulty, the more random noise that was added to the engine's evaluation, making it more likely to find a less good move.
            </p>
            <p className="paragraph">
                I also made the app more accessible by introducing a player vs player game mode. This mode lets two people play a game against each other without the engine choosing moves for either side.
            </p>
            <p className="paragraph">
                Users can also play chess puzzles on the app to improve their skill. The application includes around 15 pre-made puzzles. Players must find the correct sequence of moves to solve each one. If they make a wrong move, they retry the puzzle and can use what they learned from the attempt to find the solution.
            </p>
            <Image src="/assets/CGimage2.png" alt="puzzle gamemode" width={550} height={450} className="image"></Image>
            <br></br>
            <Subheading text="GitHub Repository"></Subheading>
            <Link className="link" href="https://github.com/Ondrej215/Chess-Go" target="_blank" rel="noopener noreferrer">Link Here</Link>
            <br></br>
            <Subheading text="Conclusion"></Subheading>
            <p className="paragraph">
                Chess Go gave me the chance to explore how algorithms and evaluation functions can work together to make decisions in a complex game. The most valuable lesson came when an attempt to improve the engine made it weaker.
            </p>
            <p className="paragraph">
                I introduced additional heuristics for pawn structure and positional imbalances, expecting a more detailed evaluation to improve play. Instead, the engine performed worse in my tests. One possible explanation was that the extra calculations reduced the number of positions it could search within the time limit, although I did not establish that as the cause.
            </p>
            <p className="paragraph">
                Comparing the engine's results against bots before and after each change taught me to test my assumptions rather than judge an idea by how convincing it sounded. I particularly enjoyed finding that a plausible improvement could have the opposite effect, then working out how to investigate why.
            </p>
            <br></br>
        </div>
    </>
    )
}