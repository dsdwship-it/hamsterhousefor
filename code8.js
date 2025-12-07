gdjs._355Code = {};
gdjs._355Code.localVariables = [];
gdjs._355Code.idToCallbackMap = new Map();
gdjs._355Code.GDbackgroundObjects1= [];
gdjs._355Code.GDbackgroundObjects2= [];
gdjs._355Code.GDtalk1Objects1= [];
gdjs._355Code.GDtalk1Objects2= [];
gdjs._355Code.GDtalk2Objects1= [];
gdjs._355Code.GDtalk2Objects2= [];
gdjs._355Code.GDtalk3Objects1= [];
gdjs._355Code.GDtalk3Objects2= [];
gdjs._355Code.GDtalk4Objects1= [];
gdjs._355Code.GDtalk4Objects2= [];
gdjs._355Code.GDtalk5Objects1= [];
gdjs._355Code.GDtalk5Objects2= [];
gdjs._355Code.GDoutObjects1= [];
gdjs._355Code.GDoutObjects2= [];
gdjs._355Code.GDreturnObjects1= [];
gdjs._355Code.GDreturnObjects2= [];
gdjs._355Code.GDno1Objects1= [];
gdjs._355Code.GDno1Objects2= [];
gdjs._355Code.GDno2Objects1= [];
gdjs._355Code.GDno2Objects2= [];
gdjs._355Code.GDNewSprite1Objects1= [];
gdjs._355Code.GDNewSprite1Objects2= [];
gdjs._355Code.GDNewSprite2Objects1= [];
gdjs._355Code.GDNewSprite2Objects2= [];
gdjs._355Code.GDNewSprite3Objects1= [];
gdjs._355Code.GDNewSprite3Objects2= [];
gdjs._355Code.GDNewSprite4Objects1= [];
gdjs._355Code.GDNewSprite4Objects2= [];
gdjs._355Code.GDNewSprite5Objects1= [];
gdjs._355Code.GDNewSprite5Objects2= [];
gdjs._355Code.GDNewSprite_9595goObjects1= [];
gdjs._355Code.GDNewSprite_9595goObjects2= [];
gdjs._355Code.GDNewSprite_9595baaObjects1= [];
gdjs._355Code.GDNewSprite_9595baaObjects2= [];
gdjs._355Code.GDNewSprite_9595backObjects1= [];
gdjs._355Code.GDNewSprite_9595backObjects2= [];


gdjs._355Code.mapOfGDgdjs_9546_9595355Code_9546GDNewSprite_95959595goObjects1Objects = Hashtable.newFrom({"NewSprite_go": gdjs._355Code.GDNewSprite_9595goObjects1});
gdjs._355Code.mapOfGDgdjs_9546_9595355Code_9546GDNewSprite_95959595baaObjects1Objects = Hashtable.newFrom({"NewSprite_baa": gdjs._355Code.GDNewSprite_9595baaObjects1});
gdjs._355Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "Through the Sunset Window.mp3", false, 70, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite1"), gdjs._355Code.GDNewSprite1Objects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "photo");
}
{for(var i = 0, len = gdjs._355Code.GDNewSprite1Objects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite1Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite_go"), gdjs._355Code.GDNewSprite_9595goObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._355Code.mapOfGDgdjs_9546_9595355Code_9546GDNewSprite_95959595goObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "#6", true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite_baa"), gdjs._355Code.GDNewSprite_9595baaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._355Code.mapOfGDgdjs_9546_9595355Code_9546GDNewSprite_95959595baaObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "#8", true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite1"), gdjs._355Code.GDNewSprite1Objects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite1Objects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite1Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 3;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite1"), gdjs._355Code.GDNewSprite1Objects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite1Objects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite1Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._355Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 5;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._355Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite2Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 7;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._355Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._355Code.GDNewSprite3Objects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite3Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 9;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._355Code.GDNewSprite3Objects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite3Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 11;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._355Code.GDNewSprite3Objects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite3Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._355Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite4Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 13;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._355Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite4Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 15;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._355Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite4Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs._355Code.GDNewSprite5Objects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite5Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 17;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs._355Code.GDNewSprite5Objects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite5Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 19;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs._355Code.GDNewSprite5Objects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite5Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite_baa"), gdjs._355Code.GDNewSprite_9595baaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite_go"), gdjs._355Code.GDNewSprite_9595goObjects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite_9595baaObjects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite_9595baaObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs._355Code.GDNewSprite_9595goObjects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite_9595goObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "photo") > 19;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite_baa"), gdjs._355Code.GDNewSprite_9595baaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite_go"), gdjs._355Code.GDNewSprite_9595goObjects1);
{for(var i = 0, len = gdjs._355Code.GDNewSprite_9595baaObjects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite_9595baaObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._355Code.GDNewSprite_9595goObjects1.length ;i < len;++i) {
    gdjs._355Code.GDNewSprite_9595goObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs._355Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._355Code.GDbackgroundObjects1.length = 0;
gdjs._355Code.GDbackgroundObjects2.length = 0;
gdjs._355Code.GDtalk1Objects1.length = 0;
gdjs._355Code.GDtalk1Objects2.length = 0;
gdjs._355Code.GDtalk2Objects1.length = 0;
gdjs._355Code.GDtalk2Objects2.length = 0;
gdjs._355Code.GDtalk3Objects1.length = 0;
gdjs._355Code.GDtalk3Objects2.length = 0;
gdjs._355Code.GDtalk4Objects1.length = 0;
gdjs._355Code.GDtalk4Objects2.length = 0;
gdjs._355Code.GDtalk5Objects1.length = 0;
gdjs._355Code.GDtalk5Objects2.length = 0;
gdjs._355Code.GDoutObjects1.length = 0;
gdjs._355Code.GDoutObjects2.length = 0;
gdjs._355Code.GDreturnObjects1.length = 0;
gdjs._355Code.GDreturnObjects2.length = 0;
gdjs._355Code.GDno1Objects1.length = 0;
gdjs._355Code.GDno1Objects2.length = 0;
gdjs._355Code.GDno2Objects1.length = 0;
gdjs._355Code.GDno2Objects2.length = 0;
gdjs._355Code.GDNewSprite1Objects1.length = 0;
gdjs._355Code.GDNewSprite1Objects2.length = 0;
gdjs._355Code.GDNewSprite2Objects1.length = 0;
gdjs._355Code.GDNewSprite2Objects2.length = 0;
gdjs._355Code.GDNewSprite3Objects1.length = 0;
gdjs._355Code.GDNewSprite3Objects2.length = 0;
gdjs._355Code.GDNewSprite4Objects1.length = 0;
gdjs._355Code.GDNewSprite4Objects2.length = 0;
gdjs._355Code.GDNewSprite5Objects1.length = 0;
gdjs._355Code.GDNewSprite5Objects2.length = 0;
gdjs._355Code.GDNewSprite_9595goObjects1.length = 0;
gdjs._355Code.GDNewSprite_9595goObjects2.length = 0;
gdjs._355Code.GDNewSprite_9595baaObjects1.length = 0;
gdjs._355Code.GDNewSprite_9595baaObjects2.length = 0;
gdjs._355Code.GDNewSprite_9595backObjects1.length = 0;
gdjs._355Code.GDNewSprite_9595backObjects2.length = 0;

gdjs._355Code.eventsList0(runtimeScene);
gdjs._355Code.GDbackgroundObjects1.length = 0;
gdjs._355Code.GDbackgroundObjects2.length = 0;
gdjs._355Code.GDtalk1Objects1.length = 0;
gdjs._355Code.GDtalk1Objects2.length = 0;
gdjs._355Code.GDtalk2Objects1.length = 0;
gdjs._355Code.GDtalk2Objects2.length = 0;
gdjs._355Code.GDtalk3Objects1.length = 0;
gdjs._355Code.GDtalk3Objects2.length = 0;
gdjs._355Code.GDtalk4Objects1.length = 0;
gdjs._355Code.GDtalk4Objects2.length = 0;
gdjs._355Code.GDtalk5Objects1.length = 0;
gdjs._355Code.GDtalk5Objects2.length = 0;
gdjs._355Code.GDoutObjects1.length = 0;
gdjs._355Code.GDoutObjects2.length = 0;
gdjs._355Code.GDreturnObjects1.length = 0;
gdjs._355Code.GDreturnObjects2.length = 0;
gdjs._355Code.GDno1Objects1.length = 0;
gdjs._355Code.GDno1Objects2.length = 0;
gdjs._355Code.GDno2Objects1.length = 0;
gdjs._355Code.GDno2Objects2.length = 0;
gdjs._355Code.GDNewSprite1Objects1.length = 0;
gdjs._355Code.GDNewSprite1Objects2.length = 0;
gdjs._355Code.GDNewSprite2Objects1.length = 0;
gdjs._355Code.GDNewSprite2Objects2.length = 0;
gdjs._355Code.GDNewSprite3Objects1.length = 0;
gdjs._355Code.GDNewSprite3Objects2.length = 0;
gdjs._355Code.GDNewSprite4Objects1.length = 0;
gdjs._355Code.GDNewSprite4Objects2.length = 0;
gdjs._355Code.GDNewSprite5Objects1.length = 0;
gdjs._355Code.GDNewSprite5Objects2.length = 0;
gdjs._355Code.GDNewSprite_9595goObjects1.length = 0;
gdjs._355Code.GDNewSprite_9595goObjects2.length = 0;
gdjs._355Code.GDNewSprite_9595baaObjects1.length = 0;
gdjs._355Code.GDNewSprite_9595baaObjects2.length = 0;
gdjs._355Code.GDNewSprite_9595backObjects1.length = 0;
gdjs._355Code.GDNewSprite_9595backObjects2.length = 0;


return;

}

gdjs['_355Code'] = gdjs._355Code;
