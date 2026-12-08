// Author: LamThang843-ai
// Module: Blind API Hunter & Premium Bypass
(function () {
    var body = $response.body;
    var url = $request.url;
    if (!body || typeof body !== "string") { $done({}); return; }
    var s = body.trim();
    
    // Chỉ xử lý nếu là JSON
    if (!s || (s.charAt(0) !== "{" && s.charAt(0) !== "[")) { $done({}); return; }

    try {
        var obj = JSON.parse(s);
        var modified = false;
        var foundKeys = [];

        // Danh sách từ khóa phổ biến của hệ thống thanh toán/thuê bao
        var keywords = [
            "premium", "pro", "vip", "subscription", "active", 
            "plan", "tier", "entitlement", "paywall", "expire", 
            "valid_until", "is_sub", "purchased"
        ];

        function hunt(data, path) {
            if (!data || typeof data !== 'object') return;
            for (var key in data) {
                var k = key.toLowerCase();
                var currentPath = path ? path + "." + key : key;

                // Nếu key chứa từ khóa
                if (keywords.some(w => k.includes(w))) {
                    // Bật boolean
                    if (typeof data[key] === 'boolean' && data[key] === false) {
                        data[key] = true;
                        modified = true;
                        foundKeys.push(currentPath + " = true");
                    }
                    // Sửa chuỗi free/expired
                    if (typeof data[key] === 'string' && (data[key].toLowerCase() === 'free' || data[key].toLowerCase() === 'none' || data[key].toLowerCase() === 'expired')) {
                        data[key] = 'premium';
                        modified = true;
                        foundKeys.push(currentPath + " = premium");
                    }
                    // Kéo dài ngày hết hạn
                    if (k.includes("expire") || k.includes("valid")) {
                        if (typeof data[key] === 'string' || data[key] === null) {
                            data[key] = "2099-12-31T23:59:59Z";
                            modified = true;
                            foundKeys.push(currentPath + " = 2099");
                        }
                    }
                }

                // Đệ quy sâu
                if (typeof data[key] === 'object' && data[key] !== null) {
                    hunt(data[key], currentPath);
                }
            }
        }

        hunt(obj, "");

        if (modified) {
            // IN RA LOG ĐỂ NGƯỜI DÙNG TÌM URL
            console.log("========================================");
            console.log("[HUNTER] BẮT ĐƯỢC API PREMIUM: " + url);
            console.log("[HUNTER] CÁC KEY ĐÃ SỬA: " + foundKeys.join(", "));
            console.log("========================================");
            
            $done({ body: JSON.stringify(obj) });
        } else {
            $done({});
        }
    } catch (e) {
        $done({});
    }
})();
