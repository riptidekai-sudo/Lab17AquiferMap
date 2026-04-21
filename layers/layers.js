var wms_layers = [];


        var lyr_EsriSatellite_0 = new ol.layer.Tile({
            'title': 'Esri Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Result_1 = new ol.format.GeoJSON();
var features_Result_1 = format_Result_1.readFeatures(json_Result_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Result_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Result_1.addFeatures(features_Result_1);
var lyr_Result_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Result_1, 
                style: style_Result_1,
                popuplayertitle: 'Result',
                interactive: true,
    title: 'Result<br />\
    <img src="styles/legend/Result_1_0.png" /> -2.581 - -0.015<br />\
    <img src="styles/legend/Result_1_1.png" /> -0.015 - 0.016<br />\
    <img src="styles/legend/Result_1_2.png" /> 0.016 - 0.078<br />\
    <img src="styles/legend/Result_1_3.png" /> 0.078 - 0.303<br />\
    <img src="styles/legend/Result_1_4.png" /> 0.303 - 2.951<br />' });

lyr_EsriSatellite_0.setVisible(true);lyr_Result_1.setVisible(true);
var layersList = [lyr_EsriSatellite_0,lyr_Result_1];
lyr_Result_1.set('fieldAliases', {'fid': 'fid', 'ogc_fid': 'ogc_fid', 'm_per_year': 'Meters Change per Year', 'aquifer': 'Aquifer Name', 'broader': 'broader', });
lyr_Result_1.set('fieldImages', {'fid': 'Hidden', 'ogc_fid': 'Hidden', 'm_per_year': 'TextEdit', 'aquifer': 'TextEdit', 'broader': 'Hidden', });
lyr_Result_1.set('fieldLabels', {'m_per_year': 'inline label - visible with data', 'aquifer': 'inline label - visible with data', });
lyr_Result_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});