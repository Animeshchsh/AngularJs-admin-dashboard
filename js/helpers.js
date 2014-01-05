(function () {
    'use strict';

    // Simple 2014-style global helper namespace
    window.AdminHelpers = {
        formatCurrency: function (amount) {
            return '$' + amount.toFixed(2);
        }
    };
}());


