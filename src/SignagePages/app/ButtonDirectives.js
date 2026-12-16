var Pages;
(function (Pages) {
    (function (Directives) {
        Directives.btnEdit;
        function buttonEditDirective() {
            return function (scope, element, attrs) {
                element.addClass('btn btn-primary btn-xs');
                element.prepend("<i class='glyphicon glyphicon-pencil'></i>");
            };
        }
        function buttonSubmitDirective() {
            return function (scope, element, attrs) {
                element.addClass('btn btn-info btn-sm');
                element.prepend("<i class='glyphicon glyphicon-ok'></i>");
            };
        }
        function buttonEjectDirective() {
            return function (scope, element, attrs) {
                element.addClass('btn btn-warning btn-xs');
                element.prepend("<i class='glyphicon glyphicon-eject'></i>");
            };
        }
        Directives.btnEdit = buttonEditDirective;
        Directives.btnEject = [
            buttonEjectDirective
        ];
        Directives.btnSubmit = [
            buttonSubmitDirective
        ];
    })(Pages.Directives || (Pages.Directives = {}));
    var Directives = Pages.Directives;
})(Pages || (Pages = {}));
