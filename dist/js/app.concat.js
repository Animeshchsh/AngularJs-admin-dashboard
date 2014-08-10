(function () {
    'use strict';

    // Simple 2014-style global helper namespace
    window.AdminHelpers = {
        formatCurrency: function (amount) {
            return '$' + amount.toFixed(2);
        }
    };
}());


;/* global angular */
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


;/* global angular */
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


;/* global angular */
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


;/* global angular */
(function () {
    'use strict';

    angular.module('adminApp')
        .factory('UserService', [
            '$http',
            function ($http) {

                var usersCache = [];

                return {
                    getUsers: function () {
                        return $http.get('data/users.json');
                    },
                    updateUser: function (user) {
                        // In a real app this would POST/PUT to server.
                        // For this mock, we update in-memory cache only.
                        var i;
                        for (i = 0; i < usersCache.length; i++) {
                            if (usersCache[i].id === user.id) {
                                usersCache[i] = user;
                                break;
                            }
                        }
                        return user;
                    },
                    setCache: function (users) {
                        usersCache = users;
                    },
                    getCache: function () {
                        return usersCache;
                    }
                };
            }
        ]);
}());


;/* global angular */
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


;/* global angular, Morris */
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


;/* global angular, Morris */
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


;/* global angular */
(function () {
    'use strict';

    angular.module('adminApp')
        .controller('SettingsController', [
            '$scope',
            '$window',
            function ($scope, $window) {

                var STORAGE_KEY = 'adminApp.settings';

                $scope.settings = {
                    siteTitle: 'Admin Dashboard 2014',
                    itemsPerPage: 10,
                    enableEmailReports: true,
                    theme: 'default'
                };

                function loadSettings() {
                    var raw = $window.localStorage.getItem(STORAGE_KEY);
                    if (raw) {
                        try {
                            var parsed = JSON.parse(raw);
                            $scope.settings = parsed;
                        } catch (e) {
                            // ignore corrupted data
                        }
                    }
                }

                $scope.saveSettings = function () {
                    try {
                        $window.localStorage.setItem(STORAGE_KEY, JSON.stringify($scope.settings));
                        $scope.statusMessage = 'Settings saved successfully.';
                        $scope.statusType = 'success';
                    } catch (e) {
                        $scope.statusMessage = 'Unable to save settings.';
                        $scope.statusType = 'danger';
                    }
                };

                loadSettings();
            }
        ]);
}());


;/* global angular, $ */
(function () {
    'use strict';

    angular.module('adminApp')
        .controller('UsersController', [
            '$scope',
            'UserService',
            function ($scope, UserService) {

                $scope.users = [];
                $scope.searchText = '';
                $scope.loading = true;
                $scope.error = null;
                $scope.selectedUser = null;

                $scope.loadUsers = function () {
                    $scope.loading = true;
                    UserService.getUsers()
                        .success(function (data) {
                            $scope.users = data;
                            UserService.setCache(data);
                            $scope.loading = false;
                        })
                        .error(function () {
                            $scope.loading = false;
                            $scope.error = 'Unable to load users.';
                        });
                };

                $scope.openEditModal = function (user) {
                    $scope.selectedUser = angular.copy(user);
                    $('#editUserModal').modal('show');
                };

                $scope.saveUser = function () {
                    if (!$scope.selectedUser) {
                        return;
                    }
                    UserService.updateUser($scope.selectedUser);
                    $('#editUserModal').modal('hide');
                    $scope.loadUsers();
                };

                $scope.loadUsers();
            }
        ]);
}());


