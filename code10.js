gdjs._357Code = {};
gdjs._357Code.localVariables = [];
gdjs._357Code.idToCallbackMap = new Map();
gdjs._357Code.GDendObjects1= [];
gdjs._357Code.GDendObjects2= [];
gdjs._357Code.GDNewSpriteObjects1= [];
gdjs._357Code.GDNewSpriteObjects2= [];
gdjs._357Code.GDNewSprite2Objects1= [];
gdjs._357Code.GDNewSprite2Objects2= [];
gdjs._357Code.GDNewSprite3Objects1= [];
gdjs._357Code.GDNewSprite3Objects2= [];
gdjs._357Code.GDNewSprite4Objects1= [];
gdjs._357Code.GDNewSprite4Objects2= [];
gdjs._357Code.GDNewSprite5Objects1= [];
gdjs._357Code.GDNewSprite5Objects2= [];
gdjs._357Code.GDNewSprite6Objects1= [];
gdjs._357Code.GDNewSprite6Objects2= [];
gdjs._357Code.GDNewSprite7Objects1= [];
gdjs._357Code.GDNewSprite7Objects2= [];
gdjs._357Code.GDNewSprite8Objects1= [];
gdjs._357Code.GDNewSprite8Objects2= [];


gdjs._357Code.mapOfGDgdjs_9546_9595357Code_9546GDNewSprite7Objects1Objects = Hashtable.newFrom({"NewSprite7": gdjs._357Code.GDNewSprite7Objects1});
gdjs._357Code.mapOfGDgdjs_9546_9595357Code_9546GDNewSprite8Objects1Objects = Hashtable.newFrom({"NewSprite8": gdjs._357Code.GDNewSprite8Objects1});
gdjs._357Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "Final Goodbye.mp3", false, 70, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._357Code.GDNewSpriteObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "photo");
}
{for(var i = 0, len = gdjs._357Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSpriteObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._357Code.GDNewSpriteObjects1);
{for(var i = 0, len = gdjs._357Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSpriteObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 3;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._357Code.GDNewSpriteObjects1);
{for(var i = 0, len = gdjs._357Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSpriteObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._357Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 5;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._357Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite2Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 7;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._357Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._357Code.GDNewSprite3Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite3Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 10;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._357Code.GDNewSprite3Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite3Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 12;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._357Code.GDNewSprite3Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite3Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._357Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite4Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 14;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._357Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite4Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 16;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._357Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite4Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs._357Code.GDNewSprite5Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite5Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 18;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs._357Code.GDNewSprite5Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite5Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 20;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs._357Code.GDNewSprite5Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite5Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs._357Code.GDNewSprite7Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite7Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 25;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs._357Code.GDNewSprite7Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite7Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite7Objects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite7"), gdjs._357Code.GDNewSprite7Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._357Code.mapOfGDgdjs_9546_9595357Code_9546GDNewSprite7Objects1Objects, runtimeScene, true, false);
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
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs._357Code.GDNewSprite6Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite6Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 22;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs._357Code.GDNewSprite6Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite6Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs._357Code.GDNewSprite8Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite8Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 25;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs._357Code.GDNewSprite8Objects1);
{for(var i = 0, len = gdjs._357Code.GDNewSprite8Objects1.length ;i < len;++i) {
    gdjs._357Code.GDNewSprite8Objects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite8"), gdjs._357Code.GDNewSprite8Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._357Code.mapOfGDgdjs_9546_9595357Code_9546GDNewSprite8Objects1Objects, runtimeScene, true, false);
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

gdjs._357Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._357Code.GDendObjects1.length = 0;
gdjs._357Code.GDendObjects2.length = 0;
gdjs._357Code.GDNewSpriteObjects1.length = 0;
gdjs._357Code.GDNewSpriteObjects2.length = 0;
gdjs._357Code.GDNewSprite2Objects1.length = 0;
gdjs._357Code.GDNewSprite2Objects2.length = 0;
gdjs._357Code.GDNewSprite3Objects1.length = 0;
gdjs._357Code.GDNewSprite3Objects2.length = 0;
gdjs._357Code.GDNewSprite4Objects1.length = 0;
gdjs._357Code.GDNewSprite4Objects2.length = 0;
gdjs._357Code.GDNewSprite5Objects1.length = 0;
gdjs._357Code.GDNewSprite5Objects2.length = 0;
gdjs._357Code.GDNewSprite6Objects1.length = 0;
gdjs._357Code.GDNewSprite6Objects2.length = 0;
gdjs._357Code.GDNewSprite7Objects1.length = 0;
gdjs._357Code.GDNewSprite7Objects2.length = 0;
gdjs._357Code.GDNewSprite8Objects1.length = 0;
gdjs._357Code.GDNewSprite8Objects2.length = 0;

gdjs._357Code.eventsList0(runtimeScene);
gdjs._357Code.GDendObjects1.length = 0;
gdjs._357Code.GDendObjects2.length = 0;
gdjs._357Code.GDNewSpriteObjects1.length = 0;
gdjs._357Code.GDNewSpriteObjects2.length = 0;
gdjs._357Code.GDNewSprite2Objects1.length = 0;
gdjs._357Code.GDNewSprite2Objects2.length = 0;
gdjs._357Code.GDNewSprite3Objects1.length = 0;
gdjs._357Code.GDNewSprite3Objects2.length = 0;
gdjs._357Code.GDNewSprite4Objects1.length = 0;
gdjs._357Code.GDNewSprite4Objects2.length = 0;
gdjs._357Code.GDNewSprite5Objects1.length = 0;
gdjs._357Code.GDNewSprite5Objects2.length = 0;
gdjs._357Code.GDNewSprite6Objects1.length = 0;
gdjs._357Code.GDNewSprite6Objects2.length = 0;
gdjs._357Code.GDNewSprite7Objects1.length = 0;
gdjs._357Code.GDNewSprite7Objects2.length = 0;
gdjs._357Code.GDNewSprite8Objects1.length = 0;
gdjs._357Code.GDNewSprite8Objects2.length = 0;


return;

}

gdjs['_357Code'] = gdjs._357Code;
