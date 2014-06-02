/* global angular */
(function () {
    'use strict';

    angular.module('adminApp')
        .directive('sidebarToggle', [
            '$rootScope',
            function ($rootScope) {
                return {
                    restrict: 'A',
                    link: function (scope, element) {
                        element.on('click', function () {
                            scope.$apply(function () {
                                $rootScope.sidebar.isOpen = !$rootScope.sidebar.isOpen;
                            });
                        });
                    }
                };
            }
        ]);
}());


