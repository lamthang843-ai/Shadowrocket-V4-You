// Author: LamThang843-ai
// Module: 4You Premium Bypass
(function () {
    var body = $response.body;
    if (!body || typeof body !== "string") { $done({}); return; }
    var s = body.trim();
    
    // Chặn lỗi JSON Parse error
    if (!s || (s.charAt(0) !== "{" && s.charAt(0) !== "[")) { $done({}); return; }

    try {
        var obj = JSON.parse(s);
        var modified = false;

        function deepScan(data) {
            if (!data || typeof data !== 'object') return;
            for (var key in data) {
                var k = key.toLowerCase();
                
                // 1. Bật các cờ boolean liên quan đến Premium
                if (k.includes("premium") || k.includes("pro") || k.includes("active") || k.includes("vip") || k.includes("sub")) {
                    if (typeof data[key] === 'boolean' && data[key] === false) {
                        data[key] = true;
                        modified = true;
                    }
                    if (typeof data[key] === 'string' && (data[key] === 'free' || data[key] === 'none' || data[key] === 'expired')) {
                        data[key] = 'premium';
                        modified = true;
                    }
                }
                
                // 2. Đẩy ngày hết hạn lên năm 2099
                if (k.includes("expire") || k.includes("valid_until") || k.includes("end_date")) {
                    if (typeof data[key] === 'string' || data[key] === null) {
                        data[key] = "2099-12-31T23:59:59Z";
                        modified = true;
                    }
                }

                // 3. Đệ quy vào sâu bên trong
                if (typeof data[key] === 'object') {
                    deepScan(data[key]);
                }
            }
        }
        
        deepScan(obj);

        if (modified) {
            $done({ body: JSON.stringify(obj) });
        } else {
            $done({});
        }
    } catch (e) {
        $done({});
    }
})();
