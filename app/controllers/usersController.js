/* global angular, $ */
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


