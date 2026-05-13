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

    var data = {"OkPercent": 100.0, "KoPercent": 0.0};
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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.9892628205128206, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.9833333333333333, 500, 1500, "Delete a product"], "isController": false}, {"data": [0.9928571428571429, 500, 1500, "Get single user"], "isController": false}, {"data": [0.9833333333333333, 500, 1500, "Get all recipes"], "isController": false}, {"data": [1.0, 500, 1500, "Update a product"], "isController": false}, {"data": [0.9976190476190476, 500, 1500, "Get single recipe"], "isController": false}, {"data": [0.9944444444444445, 500, 1500, "Get all posts"], "isController": false}, {"data": [0.9916666666666667, 500, 1500, "Get a single product"], "isController": false}, {"data": [0.98, 500, 1500, "Get all products"], "isController": false}, {"data": [0.9925925925925926, 500, 1500, "Get all products categories"], "isController": false}, {"data": [0.9883333333333333, 500, 1500, "Login user"], "isController": false}, {"data": [0.9857142857142858, 500, 1500, "Get all users"], "isController": false}, {"data": [1.0, 500, 1500, "Debug Sampler"], "isController": false}, {"data": [0.9833333333333333, 500, 1500, "Add a new product"], "isController": false}, {"data": [0.9796296296296296, 500, 1500, "Get post comments"], "isController": false}, {"data": [0.9888888888888889, 500, 1500, "Get products by category"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 3120, 0, 0.0, 143.9461538461539, 0, 8193, 110.0, 213.0, 222.0, 913.0099999999993, 15.578501667698577, 216.25350863464666, 2.077796703049791], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Delete a product", 30, 0, 0.0, 173.93333333333334, 92, 784, 192.5, 219.9, 479.84999999999957, 784.0, 0.17368549031413916, 0.44616591089355395, 0.03578870942996422], "isController": false}, {"data": ["Get single user", 210, 0, 0.0, 147.08571428571432, 90, 1865, 97.0, 204.8, 218.45, 690.9999999999959, 1.1705163649335593, 2.8427588060454387, 0.13945605129091235], "isController": false}, {"data": ["Get all recipes", 210, 0, 0.0, 181.3095238095238, 107, 4962, 117.0, 151.9, 171.79999999999995, 3671.4499999999657, 1.1607725217506661, 32.26280965161624, 0.13829516372420045], "isController": false}, {"data": ["Update a product", 30, 0, 0.0, 92.59999999999998, 84, 177, 87.5, 103.90000000000002, 156.64999999999998, 177.0, 0.17372672785708082, 0.26845642897472277, 0.03596686162666126], "isController": false}, {"data": ["Get single recipe", 210, 0, 0.0, 105.73333333333335, 88, 1337, 93.0, 99.0, 114.79999999999995, 484.079999999999, 1.1605800689716155, 2.0721837626558495, 0.14053899272703158], "isController": false}, {"data": ["Get all posts", 270, 0, 0.0, 88.05925925925924, 69, 1147, 74.0, 96.0, 121.44999999999999, 683.2800000000088, 1.4184769760172318, 21.76735725754551, 0.16622777062701935], "isController": false}, {"data": ["Get a single product", 300, 0, 0.0, 131.92666666666665, 60, 1323, 154.0, 174.90000000000003, 185.84999999999997, 1051.6600000000021, 1.6448721111933549, 4.181771433026291, 0.20079005263590757], "isController": false}, {"data": ["Get all products", 300, 0, 0.0, 192.3633333333335, 146, 1896, 154.5, 177.80000000000007, 218.89999999999998, 1681.6800000000012, 1.648016612007449, 72.71887785003872, 0.24945563951284627], "isController": false}, {"data": ["Get all products categories", 270, 0, 0.0, 156.3777777777778, 90, 1609, 137.0, 204.0, 210.0, 711.2700000000054, 1.4679577445644787, 5.1267978234808, 0.19209603298011732], "isController": false}, {"data": ["Login user", 300, 0, 0.0, 267.82333333333344, 206, 8193, 216.0, 305.9000000000004, 335.95, 917.0, 1.660375687672264, 4.711721378928172, 0.3810432486357247], "isController": false}, {"data": ["Get all users", 210, 0, 0.0, 127.98571428571427, 95, 1920, 100.0, 112.0, 142.6999999999997, 1795.3399999999876, 1.1720254273707005, 49.21568803996886, 0.13734672977000398], "isController": false}, {"data": ["Debug Sampler", 210, 0, 0.0, 0.1571428571428572, 0, 3, 0.0, 1.0, 1.0, 1.0, 1.1616136473009078, 0.7479940557187347, 0.0], "isController": false}, {"data": ["Add a new product", 30, 0, 0.0, 128.63333333333338, 90, 859, 95.0, 121.80000000000003, 537.7999999999996, 859.0, 0.17295552160502722, 0.21670110763598627, 0.07668145196160386], "isController": false}, {"data": ["Get post comments", 270, 0, 0.0, 133.8148148148149, 88, 2976, 93.0, 102.70000000000002, 139.5999999999999, 2068.600000000005, 1.4006256127737056, 2.039270972747457, 0.17918159694663618], "isController": false}, {"data": ["Get products by category", 270, 0, 0.0, 145.99259259259267, 112, 4063, 118.0, 141.8, 156.0, 876.97000000001, 1.4571359184003885, 38.550136058379884, 0.20490973852505465], "isController": false}]}, function(index, item){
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
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": []}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 3120, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
