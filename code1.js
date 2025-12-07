gdjs._51228_47785_50630_45716_32_51109_477322Code = {};
gdjs._51228_47785_50630_45716_32_51109_477322Code.localVariables = [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.idToCallbackMap = new Map();
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegatableObjects1= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegatableObjects2= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDwaterObjects1= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDwaterObjects2= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDtalk1Objects1= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDtalk1Objects2= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDbackground2Objects1= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDbackground2Objects2= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GD_95951Objects1= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GD_95951Objects2= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDballObjects1= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDballObjects2= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDnext1Objects1= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDnext1Objects2= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDcheeeeseeeObjects1= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDcheeeeseeeObjects2= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegetable2Objects1= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegetable2Objects2= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhapyObjects1= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhapyObjects2= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1= [];
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects2= [];


gdjs._51228_47785_50630_45716_32_51109_477322Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_9595477322Code_9546GDnext1Objects1Objects = Hashtable.newFrom({"next1": gdjs._51228_47785_50630_45716_32_51109_477322Code.GDnext1Objects1});
gdjs._51228_47785_50630_45716_32_51109_477322Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_9595477322Code_9546GDhamster2Objects1Objects = Hashtable.newFrom({"hamster2": gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1});
gdjs._51228_47785_50630_45716_32_51109_477322Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_9595477322Code_9546GDcheeeeseeeObjects1Objects = Hashtable.newFrom({"cheeeeseee": gdjs._51228_47785_50630_45716_32_51109_477322Code.GDcheeeeseeeObjects1});
gdjs._51228_47785_50630_45716_32_51109_477322Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_9595477322Code_9546GDhamster2Objects1Objects = Hashtable.newFrom({"hamster2": gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1});
gdjs._51228_47785_50630_45716_32_51109_477322Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_9595477322Code_9546GDvegetable2Objects1Objects = Hashtable.newFrom({"vegetable2": gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegetable2Objects1});
gdjs._51228_47785_50630_45716_32_51109_477322Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_9595477322Code_9546GDcheeeeseeeObjects1Objects = Hashtable.newFrom({"cheeeeseee": gdjs._51228_47785_50630_45716_32_51109_477322Code.GDcheeeeseeeObjects1});
gdjs._51228_47785_50630_45716_32_51109_477322Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_9595477322Code_9546GDvegetable2Objects1Objects = Hashtable.newFrom({"vegetable2": gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegetable2Objects1});
gdjs._51228_47785_50630_45716_32_51109_477322Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("next1"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GDnext1Objects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "ButtonTimer");
}
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDnext1Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDnext1Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "ButtonTimer") > 8;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("next1"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GDnext1Objects1);
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDnext1Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDnext1Objects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("next1"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GDnext1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51228_47785_50630_45716_32_51109_477322Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_9595477322Code_9546GDnext1Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "대사치는 화면속", true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("_1"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GD_95951Objects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer");
}
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GD_95951Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GD_95951Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer") > 3;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("_1"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GD_95951Objects1);
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GD_95951Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GD_95951Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer") > 6;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("_1"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GD_95951Objects1);
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GD_95951Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GD_95951Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster2"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1);
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1[i].getBehavior("Animation").setAnimationName("right");
}
}
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1[i].addForce(400, 0, 0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster2"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1);
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1[i].addForce(-(400), 0, 0);
}
}
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1[i].getBehavior("Animation").setAnimationName("left");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster2"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1);
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1[i].addForce(0, -(400), 0);
}
}
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1[i].getBehavior("Animation").setAnimationName("back");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster2"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1);
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1[i].getBehavior("Animation").setAnimationName("hiree");
}
}
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1[i].addForce(0, 400, 0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster2"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1);
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1[i].getBehavior("Animation").setAnimationName("stop");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster2"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1);
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1[i].getBehavior("Animation").setAnimationName("stop");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Down");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster2"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1);
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1[i].getBehavior("Animation").setAnimationName("stop");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Up");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster2"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1);
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1[i].getBehavior("Animation").setAnimationName("stop");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("cheeeeseee"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GDcheeeeseeeObjects1);
gdjs.copyArray(runtimeScene.getObjects("hamster2"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51228_47785_50630_45716_32_51109_477322Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_9595477322Code_9546GDhamster2Objects1Objects, gdjs._51228_47785_50630_45716_32_51109_477322Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_9595477322Code_9546GDcheeeeseeeObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._51228_47785_50630_45716_32_51109_477322Code.GDcheeeeseeeObjects1 */
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDcheeeeseeeObjects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDcheeeeseeeObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_치즈");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("hamster2"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1);
gdjs.copyArray(runtimeScene.getObjects("vegetable2"), gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegetable2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._51228_47785_50630_45716_32_51109_477322Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_9595477322Code_9546GDhamster2Objects1Objects, gdjs._51228_47785_50630_45716_32_51109_477322Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_9595477322Code_9546GDvegetable2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegetable2Objects1 */
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegetable2Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegetable2Objects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_야채");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "respawn_치즈") > 3;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(21119948);
}
}
if (isConditionTrue_0) {
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDcheeeeseeeObjects1.length = 0;

{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_치즈");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs._51228_47785_50630_45716_32_51109_477322Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_9595477322Code_9546GDcheeeeseeeObjects1Objects, 187, 309, "UI");
}
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDcheeeeseeeObjects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDcheeeeseeeObjects1[i].getBehavior("Scale").setScale(0.19);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "respawn_야채") > 3;
if (isConditionTrue_0) {
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegetable2Objects1.length = 0;

{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_야채");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs._51228_47785_50630_45716_32_51109_477322Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_9595477322Code_9546GDvegetable2Objects1Objects, 1093, 767, "UI");
}
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegetable2Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegetable2Objects1[i].getBehavior("Scale").setScale(0.19);
}
}
}

}


};

gdjs._51228_47785_50630_45716_32_51109_477322Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegatableObjects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegatableObjects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDwaterObjects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDwaterObjects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDtalk1Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDtalk1Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDbackground2Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDbackground2Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GD_95951Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GD_95951Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDballObjects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDballObjects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDnext1Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDnext1Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDcheeeeseeeObjects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDcheeeeseeeObjects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegetable2Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegetable2Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhapyObjects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhapyObjects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects2.length = 0;

gdjs._51228_47785_50630_45716_32_51109_477322Code.eventsList0(runtimeScene);
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegatableObjects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegatableObjects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDwaterObjects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDwaterObjects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDtalk1Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDtalk1Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDbackground2Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDbackground2Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GD_95951Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GD_95951Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDballObjects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDballObjects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDnext1Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDnext1Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDcheeeeseeeObjects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDcheeeeseeeObjects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegetable2Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDvegetable2Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhapyObjects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhapyObjects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_477322Code.GDhamster2Objects2.length = 0;


return;

}

gdjs['_51228_47785_50630_45716_32_51109_477322Code'] = gdjs._51228_47785_50630_45716_32_51109_477322Code;
