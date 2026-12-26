let Month_of_Quarter = prompt("Enter the month of quarter");

switch (Month_of_Quarter) {
    case "1":
        console.log("January,february,March");
        break;
    case "2":
        console.log("April,May,June");
        break;
    case "3":
        console.log("july,August,September");
        break;
    case "4":
        console.log("October,November,December");
        break;
    default:
        console.log("Input the month of quarter between 1 to 4");
}