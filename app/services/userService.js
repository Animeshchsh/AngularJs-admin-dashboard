/* global angular */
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


