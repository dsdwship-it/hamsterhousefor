gdjs._358Code = {};
gdjs._358Code.localVariables = [];
gdjs._358Code.idToCallbackMap = new Map();
gdjs._358Code.GDNewSpriteObjects1= [];
gdjs._358Code.GDNewSpriteObjects2= [];
gdjs._358Code.GDNewSprite3Objects1= [];
gdjs._358Code.GDNewSprite3Objects2= [];
gdjs._358Code.GDNewSprite2Objects1= [];
gdjs._358Code.GDNewSprite2Objects2= [];
gdjs._358Code.GDNewSprite4Objects1= [];
gdjs._358Code.GDNewSprite4Objects2= [];
gdjs._358Code.GDNewSprite5Objects1= [];
gdjs._358Code.GDNewSprite5Objects2= [];
gdjs._358Code.GDNewSprite6Objects1= [];
gdjs._358Code.GDNewSprite6Objects2= [];
gdjs._358Code.GDNewSprite7Objects1= [];
gdjs._358Code.GDNewSprite7Objects2= [];


gdjs._358Code.mapOfGDgdjs_9546_9595358Code_9546GDNewSprite6Objects1Objects = Hashtable.newFrom({"NewSprite6": gdjs._358Code.GDNewSprite6Objects1});
gdjs._358Code.mapOfGDgdjs_9546_9595358Code_9546GDNewSprite7Objects1Objects = Hashtable.newFrom({"NewSprite7": gdjs._358Code.GDNewSprite7Objects1});
gdjs._358Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "Bittersweet Goodbye.mp3", false, 80, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._358Code.GDNewSprite3Objects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "photo");
}
{for(var i = 0, len = gdjs._358Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs._358Code.GDNewSprite3Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._358Code.GDNewSprite3Objects1);
{for(var i = 0, len = gdjs._358Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs._358Code.GDNewSprite3Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 3;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._358Code.GDNewSprite3Objects1);
{for(var i = 0, len = gdjs._358Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs._358Code.GDNewSprite3Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._358Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._358Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._358Code.GDNewSprite2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 5;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._358Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._358Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._358Code.GDNewSprite2Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 7;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._358Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._358Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._358Code.GDNewSprite2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._358Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs._358Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs._358Code.GDNewSprite4Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 9;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._358Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs._358Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs._358Code.GDNewSprite4Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 11;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._358Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs._358Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs._358Code.GDNewSprite4Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs._358Code.GDNewSprite5Objects1);
{for(var i = 0, len = gdjs._358Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs._358Code.GDNewSprite5Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 11;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs._358Code.GDNewSprite5Objects1);
{for(var i = 0, len = gdjs._358Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs._358Code.GDNewSprite5Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs._358Code.GDNewSprite6Objects1);
{for(var i = 0, len = gdjs._358Code.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs._358Code.GDNewSprite6Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 14;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs._358Code.GDNewSprite6Objects1);
{for(var i = 0, len = gdjs._358Code.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs._358Code.GDNewSprite6Objects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs._358Code.GDNewSprite6Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._358Code.mapOfGDgdjs_9546_9595358Code_9546GDNewSprite6Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "#5", true);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs._358Code.GDNewSprite7Objects1);
{for(var i = 0, len = gdjs._358Code.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs._358Code.GDNewSprite7Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 14;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs._358Code.GDNewSprite7Objects1);
{for(var i = 0, len = gdjs._358Code.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs._358Code.GDNewSprite7Objects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs._358Code.GDNewSprite7Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._358Code.mapOfGDgdjs_9546_9595358Code_9546GDNewSprite7Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "제목없는 장면", true);
}
}

}


};

gdjs._358Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._358Code.GDNewSpriteObjects1.length = 0;
gdjs._358Code.GDNewSpriteObjects2.length = 0;
gdjs._358Code.GDNewSprite3Objects1.length = 0;
gdjs._358Code.GDNewSprite3Objects2.length = 0;
gdjs._358Code.GDNewSprite2Objects1.length = 0;
gdjs._358Code.GDNewSprite2Objects2.length = 0;
gdjs._358Code.GDNewSprite4Objects1.length = 0;
gdjs._358Code.GDNewSprite4Objects2.length = 0;
gdjs._358Code.GDNewSprite5Objects1.length = 0;
gdjs._358Code.GDNewSprite5Objects2.length = 0;
gdjs._358Code.GDNewSprite6Objects1.length = 0;
gdjs._358Code.GDNewSprite6Objects2.length = 0;
gdjs._358Code.GDNewSprite7Objects1.length = 0;
gdjs._358Code.GDNewSprite7Objects2.length = 0;

gdjs._358Code.eventsList0(runtimeScene);
gdjs._358Code.GDNewSpriteObjects1.length = 0;
gdjs._358Code.GDNewSpriteObjects2.length = 0;
gdjs._358Code.GDNewSprite3Objects1.length = 0;
gdjs._358Code.GDNewSprite3Objects2.length = 0;
gdjs._358Code.GDNewSprite2Objects1.length = 0;
gdjs._358Code.GDNewSprite2Objects2.length = 0;
gdjs._358Code.GDNewSprite4Objects1.length = 0;
gdjs._358Code.GDNewSprite4Objects2.length = 0;
gdjs._358Code.GDNewSprite5Objects1.length = 0;
gdjs._358Code.GDNewSprite5Objects2.length = 0;
gdjs._358Code.GDNewSprite6Objects1.length = 0;
gdjs._358Code.GDNewSprite6Objects2.length = 0;
gdjs._358Code.GDNewSprite7Objects1.length = 0;
gdjs._358Code.GDNewSprite7Objects2.length = 0;


return;

}

gdjs['_358Code'] = gdjs._358Code;
