/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 55.596, "KoPercent": 44.404};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.3124, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.0955, 500, 1500, "Delete a product"], "isController": false}, {"data": [0.254, 500, 1500, "Get single user"], "isController": false}, {"data": [0.284, 500, 1500, "Get all recipes"], "isController": false}, {"data": [0.3425, 500, 1500, "Update a product"], "isController": false}, {"data": [0.3125, 500, 1500, "Get single recipe"], "isController": false}, {"data": [0.66525, 500, 1500, "Get all posts"], "isController": false}, {"data": [0.5518333333333333, 500, 1500, "Get a single product"], "isController": false}, {"data": [0.108, 500, 1500, "Get all products"], "isController": false}, {"data": [0.2355, 500, 1500, "Get all products categories"], "isController": false}, {"data": [0.018, 500, 1500, "Login user"], "isController": false}, {"data": [0.635, 500, 1500, "Get all users"], "isController": false}, {"data": [1.0, 500, 1500, "Debug Sampler"], "isController": false}, {"data": [0.101, 500, 1500, "Add a new product"], "isController": false}, {"data": [0.282, 500, 1500, "Get post comments"], "isController": false}, {"data": [0.19325, 500, 1500, "Get products by category"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 25000, 11101, 44.404, 141522.69380000094, 0, 7366953, 367.0, 41766.9, 87346.2000000001, 7360573.95, 3.3725406927387445, 29.708805683302714, 0.45677295922841127], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Delete a product", 1000, 707, 70.7, 57122.33200000002, 0, 7359972, 1120.0, 15735.899999999998, 35077.79999999999, 175309.5500000006, 0.1355979639694514, 0.18926416870752902, 0.02710237820862072], "isController": false}, {"data": ["Get single user", 1000, 655, 65.5, 781.2480000000002, 87, 34347, 190.5, 1697.7999999999997, 2742.8499999999985, 9202.710000000005, 0.13554839287725726, 0.18783380274306571, 0.016117021604651696], "isController": false}, {"data": ["Get all recipes", 1000, 641, 64.1, 592.8460000000007, 88, 24209, 146.0, 1449.8, 2276.85, 6241.390000000001, 0.1355998394497901, 1.4251667602588058, 0.01615544962194765], "isController": false}, {"data": ["Update a product", 1000, 40, 4.0, 96974.79900000003, 0, 7364107, 1705.5, 27711.199999999997, 50102.39999999997, 7352559.600000001, 0.13559318356795022, 0.2174620702645233, 0.026949145234130105], "isController": false}, {"data": ["Get single recipe", 1000, 641, 64.1, 410.15900000000016, 87, 15190, 145.0, 937.1999999999998, 1275.349999999999, 3953.7600000000048, 0.13561210489921782, 0.15906558275979585, 0.01642177832763966], "isController": false}, {"data": ["Get all posts", 2000, 25, 1.25, 16977.558999999983, 0, 7363833, 261.5, 3607.4000000000005, 7028.849999999992, 40130.66, 0.2701651614189561, 4.103010047045548, 0.031264230105611614], "isController": false}, {"data": ["Get a single product", 3000, 242, 8.066666666666666, 17661.17366666665, 0, 7362369, 606.5, 5302.100000000002, 11383.949999999997, 47171.61999999992, 0.4064734969118176, 1.034119385330778, 0.045615800149853225], "isController": false}, {"data": ["Get all products", 3000, 925, 30.833333333333332, 589823.3026666659, 0, 7366553, 17270.5, 176925.80000000005, 7350457.7, 7363689.76, 0.4065371168387674, 12.732472268663441, 0.04256266282658482], "isController": false}, {"data": ["Get all products categories", 2000, 1263, 63.15, 5129.521499999996, 0, 7359688, 353.0, 2970.6000000000004, 4769.649999999995, 19493.590000000004, 0.27093479276875043, 0.5004639229156648, 0.034798452030994936], "isController": false}, {"data": ["Login user", 3000, 2549, 84.96666666666667, 465418.45766666654, 499, 7366953, 19196.0, 87836.3, 7359531.4, 7364330.91, 0.40716579221026694, 0.7726881463502472, 0.06030082969530698], "isController": false}, {"data": ["Get all users", 1000, 3, 0.3, 16684.35799999999, 88, 7334970, 347.0, 4803.5, 8330.249999999995, 24755.95, 0.13567992671113077, 5.681494773583783, 0.015852291437226256], "isController": false}, {"data": ["Debug Sampler", 1000, 0, 0.0, 0.0650000000000001, 0, 4, 0.0, 0.0, 1.0, 1.0, 0.13564365218905797, 0.04861354574982319, 0.0], "isController": false}, {"data": ["Add a new product", 1000, 715, 71.5, 90933.00900000002, 166, 7360169, 3076.0, 30629.199999999986, 49342.45, 7335998.25, 0.13561874424637477, 0.15738939346313585, 0.05357390694343559], "isController": false}, {"data": ["Get post comments", 2000, 1304, 65.2, 726.047499999999, 0, 54367, 160.0, 1627.3000000000006, 2652.5999999999985, 6708.650000000001, 0.2701392162450919, 0.28684220889798057, 0.03426507549884583], "isController": false}, {"data": ["Get products by category", 2000, 1391, 69.55, 5096.735499999992, 0, 7360215, 276.0, 3057.800000000001, 5922.799999999999, 22908.04, 0.27087890588759367, 2.3415527858591867, 0.03782569971745976], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 508, 4.576164309521665, 2.032], "isController": false}, {"data": ["Non HTTP response code: java.net.SocketException/Non HTTP response message: Permission denied: connect", 80, 0.7206557967750653, 0.32], "isController": false}, {"data": ["Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 1094, 9.854968020899019, 4.376], "isController": false}, {"data": ["Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset by peer", 8, 0.07206557967750653, 0.032], "isController": false}, {"data": ["Non HTTP response code: org.apache.http.NoHttpResponseException/Non HTTP response message: dummyjson.com:443 failed to respond", 327, 2.9456805693180796, 1.308], "isController": false}, {"data": ["429/Too Many Requests", 8593, 77.4074407711017, 34.372], "isController": false}, {"data": ["Non HTTP response code: java.net.SocketException/Non HTTP response message: Software caused connection abort: connect", 378, 3.4050986397621834, 1.512], "isController": false}, {"data": ["Non HTTP response code: javax.net.ssl.SSLHandshakeException/Non HTTP response message: Remote host terminated the handshake", 8, 0.07206557967750653, 0.032], "isController": false}, {"data": ["Non HTTP response code: java.net.SocketException/Non HTTP response message: A connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond", 105, 0.9458607332672733, 0.42], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 25000, 11101, "429/Too Many Requests", 8593, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 1094, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 508, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Software caused connection abort: connect", 378, "Non HTTP response code: org.apache.http.NoHttpResponseException/Non HTTP response message: dummyjson.com:443 failed to respond", 327], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["Delete a product", 1000, 707, "429/Too Many Requests", 677, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Software caused connection abort: connect", 12, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 7, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 6, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Permission denied: connect", 5], "isController": false}, {"data": ["Get single user", 1000, 655, "429/Too Many Requests", 653, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Software caused connection abort: connect", 1, "", "", "", ""], "isController": false}, {"data": ["Get all recipes", 1000, 641, "429/Too Many Requests", 641, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Update a product", 1000, 40, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 14, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 13, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Software caused connection abort: connect", 9, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Permission denied: connect", 3, "Non HTTP response code: org.apache.http.NoHttpResponseException/Non HTTP response message: dummyjson.com:443 failed to respond", 1], "isController": false}, {"data": ["Get single recipe", 1000, 641, "429/Too Many Requests", 641, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Get all posts", 2000, 25, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Permission denied: connect", 12, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 7, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 5, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Software caused connection abort: connect", 1, "", ""], "isController": false}, {"data": ["Get a single product", 3000, 242, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Software caused connection abort: connect", 186, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 30, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Permission denied: connect", 13, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 8, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset by peer", 3], "isController": false}, {"data": ["Get all products", 3000, 925, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 529, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 242, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Software caused connection abort: connect", 110, "Non HTTP response code: org.apache.http.NoHttpResponseException/Non HTTP response message: dummyjson.com:443 failed to respond", 37, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Permission denied: connect", 6], "isController": false}, {"data": ["Get all products categories", 2000, 1263, "429/Too Many Requests", 1226, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Permission denied: connect", 16, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 12, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset by peer", 5, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 2], "isController": false}, {"data": ["Login user", 3000, 2549, "429/Too Many Requests", 1485, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 496, "Non HTTP response code: org.apache.http.NoHttpResponseException/Non HTTP response message: dummyjson.com:443 failed to respond", 277, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 180, "Non HTTP response code: java.net.SocketException/Non HTTP response message: A connection attempt failed because the connected party did not properly respond after a period of time, or established connection failed because connected host has failed to respond", 104], "isController": false}, {"data": ["Get all users", 1000, 3, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 2, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 1, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["Add a new product", 1000, 715, "429/Too Many Requests", 606, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Software caused connection abort: connect", 53, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Connection reset", 32, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 13, "Non HTTP response code: org.apache.http.NoHttpResponseException/Non HTTP response message: dummyjson.com:443 failed to respond", 10], "isController": false}, {"data": ["Get post comments", 2000, 1304, "429/Too Many Requests", 1287, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Permission denied: connect", 13, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Software caused connection abort: connect", 3, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 1, "", ""], "isController": false}, {"data": ["Get products by category", 2000, 1391, "429/Too Many Requests", 1377, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Permission denied: connect", 12, "Non HTTP response code: java.net.SocketException/Non HTTP response message: An established connection was aborted by the software in your host machine", 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Software caused connection abort: connect", 1, "", ""], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
