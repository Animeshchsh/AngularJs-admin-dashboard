/* global angular */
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

                // Helper to apply theme class to body
                function applyTheme(theme) {
                    var body = document.body;
                    body.classList.remove('theme-default', 'theme-dark', 'theme-corporate');
                    body.classList.add('theme-' + theme);
                }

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
                    applyTheme($scope.settings.theme);
                }

                $scope.saveSettings = function () {
                    try {
                        $window.localStorage.setItem(STORAGE_KEY, JSON.stringify($scope.settings));
                        $scope.statusMessage = 'Settings saved successfully.';
                        $scope.statusType = 'success';
                        applyTheme($scope.settings.theme);
                    } catch (e) {
                        $scope.statusMessage = 'Unable to save settings.';
                        $scope.statusType = 'danger';
                    }
                };

                // Watch for theme changes and apply
                $scope.$watch('settings.theme', function(newVal, oldVal) {
                    if (newVal && newVal !== oldVal) {
                        applyTheme(newVal);
                    }
                });

                loadSettings();
            }
        ]);
}());


