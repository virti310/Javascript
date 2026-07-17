//Step 1. Drop Zone Allow For Drop a Draggable Item
function DragOverEvent(event)
{
    event.preventDefault();
    // console.log(event);
}

//Step 2: Set a Draggable Item in Transfer Mode 
function DragStartEvent(event)
{
    var TransferTagId = event.target.id;
    event.dataTransfer.setData("html",TransferTagId);

    // console.log(event);
    // console.log(TransferTagId);
}

//Step 3 : Drop a Draggable Item in Drop Zone
function DropEvent(event)
{
    var DropZoneId = event.target.id;
    var TransferTagId = event.dataTransfer.getData("html");
    document.getElementById(DropZoneId).appendChild(document.getElementById(TransferTagId));

    // console.log(event);
    // console.log(DropZoneId);
    // console.log(TransferTagId);
}