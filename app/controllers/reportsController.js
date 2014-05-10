/* global angular, Morris */
(function () {
    'use strict';

    angular.module('adminApp')
        .controller('ReportsController', [
            '$scope',
            '$timeout',
            'ReportService',
            function ($scope, $timeout, ReportService) {

                $scope.dateRange = {
                    from: '2014-01-01',
                    to: '2014-12-31'
                };
                $scope.loading = true;
                $scope.error = null;

                $scope.reloadReports = function () {
                    $scope.loading = true;
                    ReportService.getReports($scope.dateRange)
                        .success(function (data) {
                            $scope.loading = false;
                            $scope.renderCharts(data);
                        })
                        .error(function () {
                            $scope.loading = false;
                            $scope.error = 'Unable to load reports.';
                        });
                };

                $scope.renderCharts = function (data) {
                    $timeout(function () {
                        if (document.getElementById('reports-line-chart')) {
                            Morris.Line({
                                element: 'reports-line-chart',
                                data: data.line || [],
                                xkey: 'period',
                                ykeys: ['revenue', 'expenses'],
                                labels: ['Revenue', 'Expenses'],
                                hideHover: 'auto',
                                resize: true,
                                lineColors: ['#428bca', '#d9534f']
                            });
                        }

                        if (document.getElementById('reports-bar-chart')) {
                            Morris.Bar({
                                element: 'reports-bar-chart',
                                data: data.bar || [],
                                xkey: 'label',
                                ykeys: ['value'],
                                labels: ['Count'],
                                hideHover: 'auto',
                                resize: true,
                                barColors: ['#5bc0de']
                            });
                        }

                        if (document.getElementById('reports-donut-chart')) {
                            Morris.Donut({
                                element: 'reports-donut-chart',
                                data: data.donut || [],
                                resize: true,
                                colors: ['#5cb85c', '#f0ad4e', '#d9534f', '#428bca']
                            });
                        }
                    }, 100);
                };

                $scope.reloadReports();
            }
        ]);
}());


