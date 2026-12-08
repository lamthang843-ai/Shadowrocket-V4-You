(function () {
    var body = $response.body;
    if (!body || typeof body !== "string") { $done({}); return; }
    var s = body.trim();
    
    // Kiểm tra chặn lỗi JSON Parse error
    if (!s || (s.charAt(0) !== "{" && s.charAt(0) !== "[")) { $done({}); return; }

    try {
        var obj = JSON.parse(s);
        var modified = false;

        function scanAndInject(data) {
            if (!data || typeof data !== 'object') return;
            for (var key in data) {
                var lowerKey = key.toLowerCase();
                // Quét các key liên quan đến trạng thái Premium
                if (lowerKey.includes("premium") || lowerKey.includes("pro") || lowerKey.includes("active") || lowerKey.includes("sub")) {
                    if (typeof data[key] === 'boolean') {
                        data[key] = true;
                        modified = true;
                    }
                }
                // Kéo dài ngày hết hạn
                if (lowerKey.includes("expire") || lowerKey.includes("valid")) {
                    if (typeof data[key] === 'string') {
                        data[key] = "2099-12-31T23:59:59Z";
                        modified = true;
                    }
                }
                if (typeof data[key] === 'object') {
                    scanAndInject(data[key]);
                }
            }
        }
        
        scanAndInject(obj);

        if (modified) {
            $done({ body: JSON.stringify(obj) });
        } else {
            $done({});
        }
    } catch (e) {
        $done({});
    }
})();
