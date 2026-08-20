const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

console.log("=================================");
console.log("DNS FIX LOADED");
console.log("DNS servers:", dns.getServers());
console.log("=================================");