(function () {
    'use strict';

    // Simple 2014-style global helper namespace
    window.AdminHelpers = {
        formatCurrency: function (amount) {
            return '$' + amount.toFixed(2);
        }
            // Number formatting helper (2014-style utility)
            formatNumber: function(n) {
                n = n || 0;
                return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            }
    };

        // expose for angular controllers if needed
        if (typeof window !== 'undefined') {
            window.formatNumber = window.AdminHelpers.formatNumber;
        }
}());


