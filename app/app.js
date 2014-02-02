/* global angular */
(function () {
    'use strict';

    angular.module('adminApp', [
        'ui.router'
    ])

    .run(['$rootScope', function ($rootScope) {
        // Simple global sidebar state for classic layouts
        $rootScope.sidebar = {
            isOpen: true
        };
    }]);
}());


