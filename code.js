function getParameter(iSide1, iSide2, iSide3) {
    var sInput = "Input: " + iSide1 + ", " + iSide2 + ", " + iSide3;

    console.log(sInput);

    if (iSide1 > 0 && iSide2 > 0 && iSide3 > 0 && !isNaN(iSide1) && !isNaN(iSide2) && !isNaN(iSide3)) {
        console.log("Output: ", iSide1 + iSide2 + iSide3);
    } else {
        console.log("Invalid entry. Please enter numbers that are greater that 0.");
    }
}

getParameter(10, 10, 10);