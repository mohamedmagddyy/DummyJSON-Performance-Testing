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

    var data = {"OkPercent": 51.516666666666666, "KoPercent": 48.483333333333334};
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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.5065, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.12083333333333333, 500, 1500, "Delete a product"], "isController": false}, {"data": [0.13083333333333333, 500, 1500, "Get single user"], "isController": false}, {"data": [0.14791666666666667, 500, 1500, "Get all recipes"], "isController": false}, {"data": [0.9720833333333333, 500, 1500, "Update a product"], "isController": false}, {"data": [0.14125, 500, 1500, "Get single recipe"], "isController": false}, {"data": [0.9895833333333334, 500, 1500, "Get all posts"], "isController": false}, {"data": [0.9888888888888889, 500, 1500, "Get a single product"], "isController": false}, {"data": [0.9766666666666667, 500, 1500, "Get all products"], "isController": false}, {"data": [0.120625, 500, 1500, "Get all products categories"], "isController": false}, {"data": [0.1375, 500, 1500, "Login user"], "isController": false}, {"data": [0.9854166666666667, 500, 1500, "Get all users"], "isController": false}, {"data": [1.0, 500, 1500, "Debug Sampler"], "isController": false}, {"data": [0.135, 500, 1500, "Add a new product"], "isController": false}, {"data": [0.12979166666666667, 500, 1500, "Get post comments"], "isController": false}, {"data": [0.12, 500, 1500, "Get products by category"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 30000, 14545, 48.483333333333334, 228.07473333333292, 0, 28342, 171.5, 352.0, 468.0, 1313.0, 181.11895289096037, 1732.2369650481928, 28.073437698098854], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Delete a product", 1200, 1051, 87.58333333333333, 211.97833333333352, 144, 4516, 167.0, 269.0, 357.85000000000014, 616.8900000000001, 9.810493958370804, 10.259790310910905, 2.021498266812734], "isController": false}, {"data": ["Get single user", 1200, 1039, 86.58333333333333, 217.75249999999997, 143, 4379, 167.0, 265.0, 361.60000000000036, 1094.4700000000032, 8.080427185250526, 8.441922403068542, 0.9627071451177385], "isController": false}, {"data": ["Get all recipes", 1200, 1018, 84.83333333333333, 230.90166666666664, 143, 6864, 169.0, 267.9000000000001, 371.1500000000008, 900.98, 8.131017800153133, 40.0025959968289, 0.9687345425963695], "isController": false}, {"data": ["Update a product", 1200, 19, 1.5833333333333333, 203.5491666666669, 148, 3430, 168.0, 245.9000000000001, 298.9000000000001, 633.7000000000003, 9.809932556713672, 15.037090614142652, 2.0309625996321277], "isController": false}, {"data": ["Get single recipe", 1200, 1028, 85.66666666666667, 204.20916666666648, 144, 4384, 165.0, 252.0, 311.40000000000055, 654.4400000000005, 8.124741870180165, 7.859286029844885, 0.9838554608421295], "isController": false}, {"data": ["Get all posts", 2400, 0, 0.0, 138.39250000000013, 63, 8611, 95.0, 166.9000000000001, 224.89999999999964, 722.769999999995, 15.88162892574015, 243.82679868753226, 1.8611283897351738], "isController": false}, {"data": ["Get a single product", 3600, 0, 0.0, 166.23333333333372, 56, 28255, 98.0, 230.0, 298.9499999999998, 600.9699999999993, 24.4085999633871, 62.109623959244416, 2.979565425218152], "isController": false}, {"data": ["Get all products", 3600, 0, 0.0, 284.62694444444355, 141, 21152, 210.0, 346.0, 437.89999999999964, 1404.859999999997, 27.413533147530497, 1210.0917957744132, 4.149509411979714], "isController": false}, {"data": ["Get all products categories", 2400, 2101, 87.54166666666667, 209.06416666666672, 143, 3730, 166.0, 287.9000000000001, 411.0, 637.8899999999976, 16.228606976948615, 18.863781183014734, 2.1236653661241354], "isController": false}, {"data": ["Login user", 3600, 3068, 85.22222222222223, 409.93527777777706, 256, 20900, 319.0, 535.9000000000001, 775.8999999999996, 1507.9399999999987, 29.548886991923304, 33.285830462234884, 6.781238713966775], "isController": false}, {"data": ["Get all users", 1200, 0, 0.0, 217.01833333333326, 95, 21284, 141.0, 223.9000000000001, 313.5500000000004, 1131.0000000000018, 8.119629203599702, 341.34418981324853, 0.9515190472968401], "isController": false}, {"data": ["Debug Sampler", 1200, 0, 0.0, 0.0466666666666666, 0, 4, 0.0, 0.0, 0.0, 1.0, 8.146141783597743, 2.9757283159888397, 0.0], "isController": false}, {"data": ["Add a new product", 1200, 1034, 86.16666666666667, 228.4783333333333, 144, 20278, 167.0, 246.80000000000018, 307.9000000000001, 698.5700000000004, 9.866473722291653, 8.768539463839375, 4.374393622969151], "isController": false}, {"data": ["Get post comments", 2400, 2084, 86.83333333333333, 217.5891666666667, 143, 12568, 164.0, 238.9000000000001, 293.9499999999998, 668.8799999999974, 15.852152259922457, 14.468423720186395, 2.0279608848142985], "isController": false}, {"data": ["Get products by category", 2400, 2103, 87.625, 237.72791666666672, 143, 28342, 168.0, 278.0, 350.89999999999964, 832.9899999999998, 16.28332994097293, 65.15800713667821, 2.2898432729493186], "isController": false}]}, function(index, item){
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
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["502/Bad Gateway", 7, 0.04812650395324854, 0.023333333333333334], "isController": false}, {"data": ["429/Too Many Requests", 14538, 99.95187349604676, 48.46], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 30000, 14545, "429/Too Many Requests", 14538, "502/Bad Gateway", 7, "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["Delete a product", 1200, 1051, "429/Too Many Requests", 1051, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Get single user", 1200, 1039, "429/Too Many Requests", 1039, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Get all recipes", 1200, 1018, "429/Too Many Requests", 1018, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Update a product", 1200, 19, "429/Too Many Requests", 17, "502/Bad Gateway", 2, "", "", "", "", "", ""], "isController": false}, {"data": ["Get single recipe", 1200, 1028, "429/Too Many Requests", 1028, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Get all products categories", 2400, 2101, "429/Too Many Requests", 2101, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Login user", 3600, 3068, "429/Too Many Requests", 3064, "502/Bad Gateway", 4, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Add a new product", 1200, 1034, "429/Too Many Requests", 1033, "502/Bad Gateway", 1, "", "", "", "", "", ""], "isController": false}, {"data": ["Get post comments", 2400, 2084, "429/Too Many Requests", 2084, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Get products by category", 2400, 2103, "429/Too Many Requests", 2103, "", "", "", "", "", "", "", ""], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
