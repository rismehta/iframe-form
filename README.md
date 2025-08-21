# Iframe-Host Communication - Simple Guide

Simple communication between a form inside an iframe and the host page using GuideBridge events.

## What It Does

- **Form side**: Detects dropdown changes and sends messages to host
- **Host side**: Receives messages and shows/hides headers based on dropdown values

## Quick Setup

### 1. Form Side (Iframe)

Include the script in your Adaptive Form:
```html
<script src="IframeHostCommunication.js"></script>
```

### 2. Host Side

Include the script in your host page:
```html
<script src="HostIframeCommunication.js"></script>
```

### 3. Add Headers

Add header elements with these CSS classes:
```html
<div class="category-header" style="display: none;">
    Category Alert: This requires attention!
</div>

<div class="status-header" style="display: none;">
    Status Update: Needs review.
</div>

<div class="priority-header" style="display: none;">
    Priority Warning: High priority detected!
</div>
```

## How It Works

1. User changes dropdown in form
2. GuideBridge triggers `elementValueChanged` event
3. Form sends `postMessage` to host
4. Host receives message and shows/hides header

## Configuration

### Form Side - Map Your Dropdown Fields

Edit `dropdownMap` in `IframeHostCommunication.js`:
```javascript
dropdownMap: {
    'yourFieldName': 'toggleCategoryHeader',
    'anotherField': 'toggleStatusHeader'
}
```

### Host Side - Set Show/Hide Rules

Edit `headerRules` in `HostIframeCommunication.js`:
```javascript
headerRules: {
    'toggleCategoryHeader': {
        selector: '.your-header-class',
        showValues: ['urgent', 'high'],
        hideValues: ['low', 'normal']
    }
}
```

## Files

- `IframeHostCommunication.js` - Form side script
- `HostIframeCommunication.js` - Host side script
- `example-usage.html` - Working demo

## Requirements

- jQuery
- GuideBridge (for form side)
- Same domain for iframe and host 