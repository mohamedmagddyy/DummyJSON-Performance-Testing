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

    var data = {"OkPercent": 91.65207238762405, "KoPercent": 8.34792761237595};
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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.9016345592527729, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.8118811881188119, 500, 1500, "Delete a product"], "isController": false}, {"data": [0.795, 500, 1500, "Get single user"], "isController": false}, {"data": [0.935, 500, 1500, "Get all recipes"], "isController": false}, {"data": [0.9752475247524752, 500, 1500, "Update a product"], "isController": false}, {"data": [0.845, 500, 1500, "Get single recipe"], "isController": false}, {"data": [0.995049504950495, 500, 1500, "Get all posts"], "isController": false}, {"data": [0.9950980392156863, 500, 1500, "Get a single product"], "isController": false}, {"data": [0.9901960784313726, 500, 1500, "Get all products"], "isController": false}, {"data": [0.82, 500, 1500, "Get all carts"], "isController": false}, {"data": [0.8762376237623762, 500, 1500, "Get all products categories"], "isController": false}, {"data": [0.8725490196078431, 500, 1500, "Login user"], "isController": false}, {"data": [0.97, 500, 1500, "Get all users"], "isController": false}, {"data": [1.0, 500, 1500, "Debug Sampler"], "isController": false}, {"data": [0.8762376237623762, 500, 1500, "Add a new product"], "isController": false}, {"data": [0.865, 500, 1500, "Get single cart"], "isController": false}, {"data": [0.8316831683168316, 500, 1500, "Get post comments"], "isController": false}, {"data": [0.8712871287128713, 500, 1500, "Get products by category"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 1713, 143, 8.34792761237595, 146.27495621716307, 0, 2170, 105.0, 214.0, 267.5999999999999, 1090.0199999999993, 19.509139570639487, 227.22364410127554, 2.9755210409429984], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Delete a product", 101, 17, 16.831683168316832, 166.53465346534648, 89, 2170, 100.0, 200.8, 242.49999999999977, 2151.7000000000035, 1.1792039789377824, 2.683662752769962, 0.24298050737878135], "isController": false}, {"data": ["Get single user", 100, 19, 19.0, 164.33999999999997, 89, 1207, 100.0, 243.8, 338.6499999999999, 1204.0999999999985, 1.6498383158450471, 3.5061319850029697, 0.19656276809872633], "isController": false}, {"data": ["Get all recipes", 100, 5, 5.0, 155.22999999999996, 90, 927, 119.5, 176.60000000000002, 406.299999999998, 926.3599999999997, 1.6274452364677927, 43.03810713878853, 0.19389484262604564], "isController": false}, {"data": ["Update a product", 101, 0, 0.0, 141.83168316831683, 83, 1988, 88.0, 121.0, 370.8999999999993, 1968.9600000000037, 1.204244664361512, 1.8598700928520329, 0.24931627816859425], "isController": false}, {"data": ["Get single recipe", 100, 14, 14.0, 132.52999999999994, 89, 2045, 94.0, 118.9, 142.74999999999994, 2034.9299999999948, 1.617390179206832, 2.6713473264540335, 0.19585584201332729], "isController": false}, {"data": ["Get all posts", 101, 0, 0.0, 96.41584158415836, 69, 1327, 75.0, 112.0, 124.29999999999994, 1309.5200000000036, 1.405217391304348, 21.564524456521738, 0.16467391304347825], "isController": false}, {"data": ["Get a single product", 102, 0, 0.0, 138.25490196078434, 60, 1084, 159.0, 198.5, 219.54999999999998, 1061.349999999999, 1.6027403717729138, 4.074675229019029, 0.19564701803868575], "isController": false}, {"data": ["Get all products", 102, 0, 0.0, 185.0588235294118, 150, 850, 162.0, 232.60000000000002, 260.85, 840.0699999999996, 1.6371603293581367, 72.24010706747669, 0.24781235454151487], "isController": false}, {"data": ["Get all carts", 100, 16, 16.0, 152.05999999999997, 88, 1291, 120.0, 184.70000000000007, 248.5499999999999, 1285.4599999999973, 1.6257519102584945, 41.72754239656154, 0.19051780198341733], "isController": false}, {"data": ["Get all products categories", 101, 11, 10.891089108910892, 179.51485148514863, 90, 1309, 148.0, 224.6, 281.39999999999986, 1302.5800000000013, 1.5395168051215609, 4.930222782181236, 0.20146020692020425], "isController": false}, {"data": ["Login user", 102, 9, 8.823529411764707, 304.529411764706, 208, 1832, 224.0, 335.7, 987.3999999999987, 1820.4199999999996, 1.662537488590429, 4.4239306328644545, 0.38153936505737385], "isController": false}, {"data": ["Get all users", 100, 0, 0.0, 159.38999999999996, 96, 1845, 106.0, 149.0, 543.1499999999967, 1837.6499999999962, 1.6525647805393973, 69.39582683496661, 0.1936599352194606], "isController": false}, {"data": ["Debug Sampler", 100, 0, 0.0, 0.23999999999999982, 0, 3, 0.0, 1.0, 1.0, 2.9799999999999898, 1.6281606668946091, 1.0246441196942315, 0.0], "isController": false}, {"data": ["Add a new product", 101, 12, 11.881188118811881, 112.1188118811881, 90, 711, 95.0, 131.6, 155.89999999999998, 706.5000000000009, 1.2256091641588194, 1.4750942907545384, 0.5433853130157266], "isController": false}, {"data": ["Get single cart", 100, 12, 12.0, 132.01999999999995, 88, 2093, 93.5, 133.60000000000002, 198.95, 2078.4299999999926, 1.6292217207839814, 3.037146127950928, 0.19410649407777905], "isController": false}, {"data": ["Get post comments", 101, 16, 15.841584158415841, 116.37623762376235, 89, 782, 94.0, 136.0, 150.7, 778.1400000000008, 1.3715744588391863, 1.8610890437002634, 0.1754650919022787], "isController": false}, {"data": ["Get products by category", 101, 12, 11.881188118811881, 147.08910891089113, 90, 1283, 120.0, 165.8, 206.79999999999998, 1270.9600000000023, 1.5047451617228587, 35.22780337934477, 0.21160478836727703], "isController": false}]}, function(index, item){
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
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["429/Too Many Requests", 143, 100.0, 8.34792761237595], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 1713, 143, "429/Too Many Requests", 143, "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["Delete a product", 101, 17, "429/Too Many Requests", 17, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Get single user", 100, 19, "429/Too Many Requests", 19, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Get all recipes", 100, 5, "429/Too Many Requests", 5, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["Get single recipe", 100, 14, "429/Too Many Requests", 14, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Get all carts", 100, 16, "429/Too Many Requests", 16, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Get all products categories", 101, 11, "429/Too Many Requests", 11, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Login user", 102, 9, "429/Too Many Requests", 9, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Add a new product", 101, 12, "429/Too Many Requests", 12, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Get single cart", 100, 12, "429/Too Many Requests", 12, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Get post comments", 101, 16, "429/Too Many Requests", 16, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Get products by category", 101, 12, "429/Too Many Requests", 12, "", "", "", "", "", "", "", ""], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
