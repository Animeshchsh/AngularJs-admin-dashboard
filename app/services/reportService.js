/* global angular */
(function () {
    'use strict';

    angular.module('adminApp')
        .factory('ReportService', [
            '$http',
            function ($http) {
                return {
                    getReports: function (dateRange) {
                        // dateRange is ignored in this mock; kept to simulate API params
                        return $http.get('data/reports.json');
                    }
                };
            }
        ]);
}());


