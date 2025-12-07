gdjs._354Code = {};
gdjs._354Code.localVariables = [];
gdjs._354Code.idToCallbackMap = new Map();
gdjs._354Code.GDtalkObjects1= [];
gdjs._354Code.GDtalkObjects2= [];
gdjs._354Code.GDNewSpriteObjects1= [];
gdjs._354Code.GDNewSpriteObjects2= [];
gdjs._354Code.GDNewSprite2Objects1= [];
gdjs._354Code.GDNewSprite2Objects2= [];
gdjs._354Code.GDNewSprite3Objects1= [];
gdjs._354Code.GDNewSprite3Objects2= [];
gdjs._354Code.GDNewSprite_9595cheesObjects1= [];
gdjs._354Code.GDNewSprite_9595cheesObjects2= [];
gdjs._354Code.GDNewSprite4_9595vegeObjects1= [];
gdjs._354Code.GDNewSprite4_9595vegeObjects2= [];
gdjs._354Code.GDNewSprit4_9595pinutObjects1= [];
gdjs._354Code.GDNewSprit4_9595pinutObjects2= [];
gdjs._354Code.GDhamObjects1= [];
gdjs._354Code.GDhamObjects2= [];


gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamObjects1Objects = Hashtable.newFrom({"ham": gdjs._354Code.GDhamObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprite_95959595cheesObjects1Objects = Hashtable.newFrom({"NewSprite_chees": gdjs._354Code.GDNewSprite_9595cheesObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamObjects1Objects = Hashtable.newFrom({"ham": gdjs._354Code.GDhamObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprit4_95959595pinutObjects1Objects = Hashtable.newFrom({"NewSprit4_pinut": gdjs._354Code.GDNewSprit4_9595pinutObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamObjects1Objects = Hashtable.newFrom({"ham": gdjs._354Code.GDhamObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprite4_95959595vegeObjects1Objects = Hashtable.newFrom({"NewSprite4_vege": gdjs._354Code.GDNewSprite4_9595vegeObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs._354Code.GDNewSprite3Objects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamObjects1Objects = Hashtable.newFrom({"ham": gdjs._354Code.GDhamObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprite_95959595cheesObjects1Objects = Hashtable.newFrom({"NewSprite_chees": gdjs._354Code.GDNewSprite_9595cheesObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamObjects1Objects = Hashtable.newFrom({"ham": gdjs._354Code.GDhamObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprit4_95959595pinutObjects1Objects = Hashtable.newFrom({"NewSprit4_pinut": gdjs._354Code.GDNewSprit4_9595pinutObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamObjects1Objects = Hashtable.newFrom({"ham": gdjs._354Code.GDhamObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprite4_95959595vegeObjects1Objects = Hashtable.newFrom({"NewSprite4_vege": gdjs._354Code.GDNewSprite4_9595vegeObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprite_95959595cheesObjects1Objects = Hashtable.newFrom({"NewSprite_chees": gdjs._354Code.GDNewSprite_9595cheesObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprit4_95959595pinutObjects1Objects = Hashtable.newFrom({"NewSprit4_pinut": gdjs._354Code.GDNewSprit4_9595pinutObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprite4_95959595vegeObjects1Objects = Hashtable.newFrom({"NewSprite4_vege": gdjs._354Code.GDNewSprite4_9595vegeObjects1});
gdjs._354Code.eventsList0 = function(runtimeScene) {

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
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._354Code.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._354Code.GDNewSprite3Objects1);
{for(var i = 0, len = gdjs._354Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs._354Code.GDNewSprite3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._354Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._354Code.GDNewSprite2Objects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer5");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._354Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._354Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._354Code.GDNewSprite2Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 3;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs._354Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs._354Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs._354Code.GDNewSprite2Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite_chees"), gdjs._354Code.GDNewSprite_9595cheesObjects1);
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._354Code.GDhamObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamObjects1Objects, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprite_95959595cheesObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(18387740);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(3).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprit4_pinut"), gdjs._354Code.GDNewSprit4_9595pinutObjects1);
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._354Code.GDhamObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamObjects1Objects, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprit4_95959595pinutObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(19365820);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(3).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite4_vege"), gdjs._354Code.GDNewSprite4_9595vegeObjects1);
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._354Code.GDhamObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamObjects1Objects, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprite4_95959595vegeObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(19985900);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(3).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() == 10);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._354Code.GDNewSprite3Objects1);
{for(var i = 0, len = gdjs._354Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs._354Code.GDNewSprite3Objects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._354Code.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprite3Objects1Objects, runtimeScene, true, false);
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
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._354Code.GDhamObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamObjects1[i].addForce(400, 0, 0);
}
}
{for(var i = 0, len = gdjs._354Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("right");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._354Code.GDhamObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamObjects1[i].addForce(-(400), 0, 0);
}
}
{for(var i = 0, len = gdjs._354Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("left");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._354Code.GDhamObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamObjects1[i].addForce(0, -(400), 0);
}
}
{for(var i = 0, len = gdjs._354Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("back");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._354Code.GDhamObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamObjects1[i].addForce(0, 400, 0);
}
}
{for(var i = 0, len = gdjs._354Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("hiree");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._354Code.GDhamObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("stop");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._354Code.GDhamObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("stop");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Down");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._354Code.GDhamObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("stop");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Up");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._354Code.GDhamObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamObjects1[i].getBehavior("Animation").setAnimationName("stop");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite_chees"), gdjs._354Code.GDNewSprite_9595cheesObjects1);
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._354Code.GDhamObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamObjects1Objects, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprite_95959595cheesObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._354Code.GDNewSprite_9595cheesObjects1 */
{for(var i = 0, len = gdjs._354Code.GDNewSprite_9595cheesObjects1.length ;i < len;++i) {
    gdjs._354Code.GDNewSprite_9595cheesObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_치즈");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprit4_pinut"), gdjs._354Code.GDNewSprit4_9595pinutObjects1);
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._354Code.GDhamObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamObjects1Objects, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprit4_95959595pinutObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._354Code.GDNewSprit4_9595pinutObjects1 */
{for(var i = 0, len = gdjs._354Code.GDNewSprit4_9595pinutObjects1.length ;i < len;++i) {
    gdjs._354Code.GDNewSprit4_9595pinutObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_피넛");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite4_vege"), gdjs._354Code.GDNewSprite4_9595vegeObjects1);
gdjs.copyArray(runtimeScene.getObjects("ham"), gdjs._354Code.GDhamObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamObjects1Objects, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprite4_95959595vegeObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._354Code.GDNewSprite4_9595vegeObjects1 */
{for(var i = 0, len = gdjs._354Code.GDNewSprite4_9595vegeObjects1.length ;i < len;++i) {
    gdjs._354Code.GDNewSprite4_9595vegeObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_야채2");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "respawn_치즈") > 3;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20052980);
}
}
if (isConditionTrue_0) {
gdjs._354Code.GDNewSprite_9595cheesObjects1.length = 0;

{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_치즈");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprite_95959595cheesObjects1Objects, gdjs.randomInRange(50, 650), gdjs.randomInRange(200, 1000), "UI");
}
{for(var i = 0, len = gdjs._354Code.GDNewSprite_9595cheesObjects1.length ;i < len;++i) {
    gdjs._354Code.GDNewSprite_9595cheesObjects1[i].getBehavior("Scale").setScale(0.19);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "respawn_피넛") > 3;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20040476);
}
}
if (isConditionTrue_0) {
gdjs._354Code.GDNewSprit4_9595pinutObjects1.length = 0;

{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_치즈");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprit4_95959595pinutObjects1Objects, gdjs.randomInRange(50, 600), gdjs.randomInRange(200, 1000), "UI");
}
{for(var i = 0, len = gdjs._354Code.GDNewSprit4_9595pinutObjects1.length ;i < len;++i) {
    gdjs._354Code.GDNewSprit4_9595pinutObjects1[i].getBehavior("Scale").setScale(0.19);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "respawn_야채2") > 3;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20059036);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite4_vege"), gdjs._354Code.GDNewSprite4_9595vegeObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_치즈");
}
{for(var i = 0, len = gdjs._354Code.GDNewSprite4_9595vegeObjects1.length ;i < len;++i) {
    gdjs._354Code.GDNewSprite4_9595vegeObjects1[i].getBehavior("Scale").setScale(0.19);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDNewSprite4_95959595vegeObjects1Objects, gdjs.randomInRange(50, 600), gdjs.randomInRange(200, 600), "UI");
}
{for(var i = 0, len = gdjs._354Code.GDNewSprite4_9595vegeObjects1.length ;i < len;++i) {
    gdjs._354Code.GDNewSprite4_9595vegeObjects1[i].getBehavior("Scale").setScale(0.19);
}
}
}

}


};

gdjs._354Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._354Code.GDtalkObjects1.length = 0;
gdjs._354Code.GDtalkObjects2.length = 0;
gdjs._354Code.GDNewSpriteObjects1.length = 0;
gdjs._354Code.GDNewSpriteObjects2.length = 0;
gdjs._354Code.GDNewSprite2Objects1.length = 0;
gdjs._354Code.GDNewSprite2Objects2.length = 0;
gdjs._354Code.GDNewSprite3Objects1.length = 0;
gdjs._354Code.GDNewSprite3Objects2.length = 0;
gdjs._354Code.GDNewSprite_9595cheesObjects1.length = 0;
gdjs._354Code.GDNewSprite_9595cheesObjects2.length = 0;
gdjs._354Code.GDNewSprite4_9595vegeObjects1.length = 0;
gdjs._354Code.GDNewSprite4_9595vegeObjects2.length = 0;
gdjs._354Code.GDNewSprit4_9595pinutObjects1.length = 0;
gdjs._354Code.GDNewSprit4_9595pinutObjects2.length = 0;
gdjs._354Code.GDhamObjects1.length = 0;
gdjs._354Code.GDhamObjects2.length = 0;

gdjs._354Code.eventsList0(runtimeScene);
gdjs._354Code.GDtalkObjects1.length = 0;
gdjs._354Code.GDtalkObjects2.length = 0;
gdjs._354Code.GDNewSpriteObjects1.length = 0;
gdjs._354Code.GDNewSpriteObjects2.length = 0;
gdjs._354Code.GDNewSprite2Objects1.length = 0;
gdjs._354Code.GDNewSprite2Objects2.length = 0;
gdjs._354Code.GDNewSprite3Objects1.length = 0;
gdjs._354Code.GDNewSprite3Objects2.length = 0;
gdjs._354Code.GDNewSprite_9595cheesObjects1.length = 0;
gdjs._354Code.GDNewSprite_9595cheesObjects2.length = 0;
gdjs._354Code.GDNewSprite4_9595vegeObjects1.length = 0;
gdjs._354Code.GDNewSprite4_9595vegeObjects2.length = 0;
gdjs._354Code.GDNewSprit4_9595pinutObjects1.length = 0;
gdjs._354Code.GDNewSprit4_9595pinutObjects2.length = 0;
gdjs._354Code.GDhamObjects1.length = 0;
gdjs._354Code.GDhamObjects2.length = 0;


return;

}

gdjs['_354Code'] = gdjs._354Code;
