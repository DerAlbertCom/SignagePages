var Pages;
(function (Pages) {
    (function (Controllers) {
        Controllers.Login = [
            '$scope', 
            LoginController
        ];
        function LoginController($scope) {
            $scope.userName = "Foo";
            $scope.password = "";
        }
    })(Pages.Controllers || (Pages.Controllers = {}));
    var Controllers = Pages.Controllers;
})(Pages || (Pages = {}));
