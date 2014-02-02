/* global angular */
(function () {
    'use strict';

    angular.module('adminApp')
        .config([
            '$stateProvider',
            '$urlRouterProvider',
            function ($stateProvider, $urlRouterProvider) {

                $urlRouterProvider.otherwise('/dashboard');

                $stateProvider
                    .state('dashboard', {
                        url: '/dashboard',
                        templateUrl: 'app/templates/dashboard.html',
                        controller: 'DashboardController'
                    })
                    .state('users', {
                        url: '/users',
                        templateUrl: 'app/templates/users.html',
                        controller: 'UsersController'
                    })
                    .state('reports', {
                        url: '/reports',
                        templateUrl: 'app/templates/reports.html',
                        controller: 'ReportsController'
                    })
                    .state('settings', {
                        url: '/settings',
                        templateUrl: 'app/templates/settings.html',
                        controller: 'SettingsController'
                    });
            }
        ]);
}());


