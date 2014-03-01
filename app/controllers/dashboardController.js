/* global angular, Morris */
(function () {
    'use strict';

    angular.module('adminApp')
        .controller('DashboardController', [
            '$scope',
            '$http',
            '$timeout',
            function ($scope, $http, $timeout) {

                $scope.loading = true;
                $scope.stats = {};
                $scope.activities = [];

                function initCharts() {
                    if (!document.getElementById('dashboard-line-chart')) {
                        return;
                    }

                    // Line chart
                    Morris.Line({
                        element: 'dashboard-line-chart',
                        data: $scope.stats.lineChartData || [],
                        xkey: 'period',
                        ykeys: ['users', 'sales'],
                        labels: ['Users', 'Sales'],
                        hideHover: 'auto',
                        resize: true,
                        lineColors: ['#428bca', '#5cb85c']
                    });

                    // Donut chart
                    Morris.Donut({
                        element: 'dashboard-donut-chart',
                        data: $scope.stats.donutChartData || [],
                        colors: ['#5cb85c', '#f0ad4e', '#d9534f'],
                        resize: true
                    });
                }

                function loadStats() {
                    $http.get('data/stats.json')
                        .success(function (data) {
                            $scope.stats = data.stats;
                            $scope.activities = data.activities;
                            $scope.loading = false;

                            // Delay to ensure DOM is rendered
                            $timeout(function () {
                                initCharts();
                            }, 100);
                        })
                        .error(function () {
                            $scope.loading = false;
                            $scope.error = 'Unable to load dashboard statistics.';
                        });
                }

                loadStats();
            }
        ]);
}());


