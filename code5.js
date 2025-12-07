gdjs._352Code = {};
gdjs._352Code.localVariables = [];
gdjs._352Code.idToCallbackMap = new Map();
gdjs._352Code.GDhamsterObjects1= [];
gdjs._352Code.GDhamsterObjects2= [];
gdjs._352Code.GDNewSprite1Objects1= [];
gdjs._352Code.GDNewSprite1Objects2= [];
gdjs._352Code.GDbaackObjects1= [];
gdjs._352Code.GDbaackObjects2= [];
gdjs._352Code.GDNewSpriteObjects1= [];
gdjs._352Code.GDNewSpriteObjects2= [];
gdjs._352Code.GDNewSprite2Objects1= [];
gdjs._352Code.GDNewSprite2Objects2= [];
gdjs._352Code.GDhamObjects1= [];
gdjs._352Code.GDhamObjects2= [];


gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDhamObjects1Objects = Hashtable.newFrom({"ham": gdjs._352Code.GDhamObjects1});
gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDNewSprite1Objects1Objects = Hashtable.newFrom({"NewSprite1": gdjs._352Code.GDNewSprite1Objects1});
gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDhamObjects1Objects = Hashtable.newFrom({"ham": gdjs._352Code.GDhamObjects1});
gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs._352Code.GDNewSpriteObjects1});
gdjs._352Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "Whisker Wonderland.mp3", false, 30, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._352Code.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._352Code.GDhamObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber((( gdjs._352Code.GDhamObjects1.length === 0 ) ? 0 :gdjs._352Code.GDhamObjects1[0].getPointX("")));
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber((( gdjs._352Code.GDhamObjects1.length === 0 ) ? 0 :gdjs._352Code.GDhamObjects1[0].getPointY("")));
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer5");
}
{for(var i = 0, len = gdjs._352Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._352Code.GDNewSprite2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._352Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._352Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._352Code.GDNewSprite2Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 4;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._352Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._352Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._352Code.GDNewSprite2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._352Code.GDhamObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamObjects1[i].addForce(400, 0, 0);
}
}
{for(var i = 0, len = gdjs._352Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("right");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._352Code.GDhamObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamObjects1[i].addForce(-(400), 0, 0);
}
}
{for(var i = 0, len = gdjs._352Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("left");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._352Code.GDhamObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamObjects1[i].addForce(0, -(400), 0);
}
}
{for(var i = 0, len = gdjs._352Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("back");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._352Code.GDhamObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamObjects1[i].addForce(0, 400, 0);
}
}
{for(var i = 0, len = gdjs._352Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("hiree");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._352Code.GDhamObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("stop");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._352Code.GDhamObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("stop");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Down");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._352Code.GDhamObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("stop");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Up");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._352Code.GDhamObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("stop");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite1"), gdjs._352Code.GDNewSprite1Objects1);
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._352Code.GDhamObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDhamObjects1Objects, gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDNewSprite1Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._352Code.GDhamObjects1 */
{for(var i = 0, len = gdjs._352Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamObjects1[i].setPosition(52,840);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs._352Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._352Code.GDhamObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDhamObjects1Objects, gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "#3", false);
}
}

}


};

gdjs._352Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._352Code.GDhamsterObjects1.length = 0;
gdjs._352Code.GDhamsterObjects2.length = 0;
gdjs._352Code.GDNewSprite1Objects1.length = 0;
gdjs._352Code.GDNewSprite1Objects2.length = 0;
gdjs._352Code.GDbaackObjects1.length = 0;
gdjs._352Code.GDbaackObjects2.length = 0;
gdjs._352Code.GDNewSpriteObjects1.length = 0;
gdjs._352Code.GDNewSpriteObjects2.length = 0;
gdjs._352Code.GDNewSprite2Objects1.length = 0;
gdjs._352Code.GDNewSprite2Objects2.length = 0;
gdjs._352Code.GDhamObjects1.length = 0;
gdjs._352Code.GDhamObjects2.length = 0;

gdjs._352Code.eventsList0(runtimeScene);
gdjs._352Code.GDhamsterObjects1.length = 0;
gdjs._352Code.GDhamsterObjects2.length = 0;
gdjs._352Code.GDNewSprite1Objects1.length = 0;
gdjs._352Code.GDNewSprite1Objects2.length = 0;
gdjs._352Code.GDbaackObjects1.length = 0;
gdjs._352Code.GDbaackObjects2.length = 0;
gdjs._352Code.GDNewSpriteObjects1.length = 0;
gdjs._352Code.GDNewSpriteObjects2.length = 0;
gdjs._352Code.GDNewSprite2Objects1.length = 0;
gdjs._352Code.GDNewSprite2Objects2.length = 0;
gdjs._352Code.GDhamObjects1.length = 0;
gdjs._352Code.GDhamObjects2.length = 0;


return;

}

gdjs['_352Code'] = gdjs._352Code;
