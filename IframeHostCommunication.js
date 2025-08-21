/**
 * IframeHostCommunication.js - Simple iframe to host communication
 * Listens to dropdown changes and sends messages to host page
 */

(function($, window) {
    'use strict';
    
    var IframeHostCommunication = {
        
        // Map dropdown field names to message names
        dropdownMap: {
            'categoryDropdown': 'toggleCategoryHeader',
            'statusDropdown': 'toggleStatusHeader',
            'priorityDropdown': 'togglePriorityHeader'
        },
        
        init: function() {
            // Wait for GuideBridge to be ready
            if (window.guideBridge && window.guideBridge.isGuideLoaded()) {
                this._setupListener();
            } else {
                window.guideBridge.on('bridgeInitializeComplete', this._setupListener.bind(this));
            }
        },
        
        _setupListener: function() {
            // Listen to dropdown value changes
            window.guideBridge.on('elementValueChanged', this._handleDropdownChange.bind(this));
        },
        
        _handleDropdownChange: function(event, payload) {
            var fieldName = payload.target.name;
            var newValue = payload.newText;
            
            // Check if this field is in our dropdown map
            if (this.dropdownMap[fieldName]) {
                var messageName = this.dropdownMap[fieldName];
                
                // Send message to host
                this._sendMessage(messageName, {
                    fieldName: fieldName,
                    value: newValue
                });
            }
        },
        
        _sendMessage: function(messageName, data) {
            try {
                if (window.parent && window.parent !== window) {
                    window.parent.postMessage({
                        name: messageName,
                        data: data
                    }, '*');
                }
            } catch (e) {
                console.error('Failed to send message:', e);
            }
        }
    };
    
    // Expose to global scope
    window.IframeHostCommunication = IframeHostCommunication;
    
    // Auto-initialize
    $(document).ready(function() {
        IframeHostCommunication.init();
    });
    
})(jQuery, window); 