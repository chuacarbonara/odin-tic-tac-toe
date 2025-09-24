const Gameboard = (() => {
    let gameboard = ["","","","","","","","",""];

    const getBoard = () => gameboard;

    const putMarker = (index, marker) => {
        if (gameboard[index] === ""){
            gameboard[index] = marker;
            return true;
        } return false;
    };

    const reset = () => {
        gameboard = ["","","","","","","","",""];
    }

    return {
        getBoard, putMarker, reset
    };
})();


const Player = (name, marker) => {
    return {name, marker}
};


const GameLogic = (() => {

})();