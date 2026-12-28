import React, {useState} from 'react'
import { Board } from "../helper";
import Cell from './Cell';
import Tile from './Tile';
import useEvent from './../hooks/useEvent';
import useSwipe from './../hooks/useSwipe';
import GameOverLayout from './GameOverLayout';

const BoardView = () => {
    const [board, setBoard] = useState(new Board());

    const move = (direction) => {
        if (board.hasWon()) {
            return;
        }

        let boardClone = Object.assign(Object.create(Object.getPrototypeOf(board)), board);
        let newBoard = boardClone.move(direction);
        setBoard(newBoard);
    };

    const handleKeyDown = (event) => {
        if (event.keyCode >= 37 && event.keyCode <= 40) {
            move(event.keyCode - 37);
        }
    };

    useEvent("keydown", handleKeyDown);
    const swipe = useSwipe(move);

    const cells = board.cells.map((row, rowIndex) => {
        return (
            <div key={rowIndex}>
                {row.map((col, colIndex) => {
                    return <Cell key={rowIndex * board.size + colIndex} col={col} />
                })}
            </div>
        )
    });

    const tiles = board.tiles.filter(tile => tile.value !== 0).map((tile, index) => {
        return <Tile key={index} tile={tile} />
    }) ;

    const resetGame = () => {
        setBoard(new Board());
    }; 

    return (
        <div>
            <div className="details-box">
                <div className="resetButton" onClick={resetGame}>New Game</div>
                <div className="score-box">
                    <div className="score-header">SCORE</div>
                    <div>{board.score}</div>
                </div>
            </div>
            <div className="board" {...swipe}>
                {cells}{tiles}
                <GameOverLayout onRestart={resetGame} board={board} />
            </div>
        </div>
    )
}

export default BoardView
