/**
 * HostIframeCommunication.js - Simple host page communication with iframe
 * Receives messages from iframe and controls header visibility
 */

(function($, window) {
    'use strict';
    
    var HostIframeCommunication = {
        
        // Map message names to header selectors and show/hide rules
        headerRules: {
            'toggleCategoryHeader': {
                selector: '.category-header',
                showValues: ['urgent', 'high'],
                hideValues: ['low', 'normal']
            },
            'toggleStatusHeader': {
                selector: '.status-header',
                showValues: ['active', 'pending'],
                hideValues: ['inactive', 'closed']
            },
            'togglePriorityHeader': {
                selector: '.priority-header',
                showValues: ['high', 'critical'],
                hideValues: ['low', 'medium']
            }
        },
        
        init: function() {
            this._setupListener();
        },
        
        _setupListener: function() {
            var self = this;
            
            // Listen to postMessage from iframe
            window.addEventListener('message', function(event) {
                if (event.data && event.data.name) {
                    self._toggleHeader(event.data.name, event.data.data);
                }
            });
        },
        
        _toggleHeader: function(messageName, data) {
            var rule = this.headerRules[messageName];
            if (!rule) return;
            
            var $header = $(rule.selector);
            if ($header.length === 0) return;
            
            var value = data.value;
            var shouldShow = this._shouldShow(rule, value);
            
            if (shouldShow) {
                $header.slideDown(300);
            } else {
                $header.slideUp(300);
            }
        },
        
        _shouldShow: function(rule, value) {
            if (rule.showValues && rule.showValues.indexOf(value) !== -1) {
                return true;
            }
            if (rule.hideValues && rule.hideValues.indexOf(value) !== -1) {
                return false;
            }
            return true; // Default: show
        }
    };
    
    // Expose to global scope
    window.HostIframeCommunication = HostIframeCommunication;
    
    // Auto-initialize
    $(document).ready(function() {
        HostIframeCommunication.init();
    });
    
})(jQuery, window); 