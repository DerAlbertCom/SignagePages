/// <reference path="../Scripts/typings/angularjs/angular.d.ts" />
/// <reference path="../Scripts/typings/jquery/jquery.d.ts" />
module Pages.Directives {
    export var btnEdit;
    
    function buttonEditDirective(): ng.IDirectiveLinkFunction {
        return function (scope, element, attrs) {
            element.addClass('btn btn-primary btn-xs');
            element.prepend("<i class='glyphicon glyphicon-pencil'></i>");
        };
    }

    function buttonSubmitDirective(): ng.IDirectiveLinkFunction {
        return function (scope, element, attrs) {
            element.addClass('btn btn-info btn-sm');
            element.prepend("<i class='glyphicon glyphicon-ok'></i>");
        };
    }

    function buttonEjectDirective(): ng.IDirectiveLinkFunction {
        return function (scope, element, attrs) {
            element.addClass('btn btn-warning btn-xs');
            element.prepend("<i class='glyphicon glyphicon-eject'></i>");
        };
    }
    
    btnEdit = buttonEditDirective;
    export var btnEject = [buttonEjectDirective];
    export var btnSubmit = [buttonSubmitDirective];
}

