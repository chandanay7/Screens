sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/m/MessageToast"
], (Controller, MessageToast) => {
	"use strict";

	return Controller.extend("ui5.walkthrough.controller.App", {
		onInit: function(){
			console.log("started");
			var objModel = new sap.ui.model.json.JSONModel()
			objModel.loadData("model/model.json")
            sap.ui.getCore().setModel(objModel)
			objModel.attachRequestCompleted(() => {
                console.log(objModel.getProperty("/loadCycleDetails"));
            });
			
		}
	});
});
