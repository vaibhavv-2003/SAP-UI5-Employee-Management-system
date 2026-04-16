sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";
    return Controller.extend("empmgmt.controller.View1", {
        onEmpSelect: function (oEvent) {
            var oItem = oEvent.getSource();
            var sPath = oItem.getBindingContext().getPath();
            // This turns "/EmployeeSet('1')" into "EmployeeSet('1')"
            var sEntryPath = sPath.substr(1); 

            this.getOwnerComponent().getRouter().navTo("RouteView2", {
                empPath: window.encodeURIComponent(sEntryPath)
            });
        }
    });
});
