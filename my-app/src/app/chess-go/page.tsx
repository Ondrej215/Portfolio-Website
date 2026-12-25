import { Heading } from "../../../components/heading"
import { Subheading } from "../../../components/subheading"
import Link from "next/link"

export default function ChessGo() {
    return (<>
        <div className="background">
            <Heading text="Chess Go"/>
            <br></br>
            <Subheading text="Overview"></Subheading>
            <p className="paragraph">
                Chess Go is a chess application I developed that combines a chess engine, a player vs player mode and chess puzzles. The project gave me the opportunity to explore how a computer can evaluate a position and choose a move, while building an application that people could use to play and practise chess.
            </p>
            <br></br>
            <Subheading text="Technologies Used"></Subheading>
            <br></br>
            <Subheading text="Goals and Purpose"></Subheading>
            <p className="paragraph">
                My main goal was to understand how to translate the rules and decisions of chess into a program. I was particularly interested in how an engine can compare possible moves, look ahead at the opponent's responses and decide which resulting positions are more promising. Of course this requires various heuristics. Therefore I aimed to research a range of possible heuristics, implement them and adjust based on results.
            </p>
            <p className="paragraph">
                There was also a focus on ensuring the application is useful and accessible to anyone of any chess level. Therefore I planned to allow the user to choose a difficulty when playing the engine, rather than making them play it at full strength. I also wanted to make the project useful beyond playing against the engine. Adding player vs player games and puzzles gave me a way to explore different uses of the same underlying chess logic.
            </p>
            <br></br>
            <Subheading text="Features"></Subheading>
            <br></br>
            <Subheading text="Github Repository"></Subheading>
            <Link className="link" href="https://github.com/Ondrej215/Chess-Go" target="_blank" rel="noopener noreferrer">Link Here</Link>
            <br></br>
            <Subheading text="Conclusion"></Subheading>
            <br></br>
        </div>
    </>
    )
}