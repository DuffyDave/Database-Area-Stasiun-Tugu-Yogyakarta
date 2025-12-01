var wms_layers = [];


        var lyr_Satelite_0 = new ol.layer.Tile({
            'title': 'Satelite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_PointData_1 = new ol.format.GeoJSON();
var features_PointData_1 = format_PointData_1.readFeatures(json_PointData_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointData_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointData_1.addFeatures(features_PointData_1);
var lyr_PointData_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointData_1, 
                style: style_PointData_1,
                popuplayertitle: 'Point Data',
                interactive: true,
                title: '<img src="styles/legend/PointData_1.png" /> Point Data'
            });
var format_LineData_2 = new ol.format.GeoJSON();
var features_LineData_2 = format_LineData_2.readFeatures(json_LineData_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LineData_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LineData_2.addFeatures(features_LineData_2);
var lyr_LineData_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LineData_2, 
                style: style_LineData_2,
                popuplayertitle: 'Line Data',
                interactive: true,
                title: '<img src="styles/legend/LineData_2.png" /> Line Data'
            });

lyr_Satelite_0.setVisible(true);lyr_PointData_1.setVisible(true);lyr_LineData_2.setVisible(false);
var layersList = [lyr_Satelite_0,lyr_PointData_1,lyr_LineData_2];
lyr_PointData_1.set('fieldAliases', {'Lokasi': 'Lokasi', 'Fungsi': 'Fungsi', 'Gambar': 'Gambar', 'Koordinat': 'Koordinat', 'Nama': 'Nama', });
lyr_LineData_2.set('fieldAliases', {'Nama': 'Nama', 'Lajur': 'Lajur', });
lyr_PointData_1.set('fieldImages', {'Lokasi': 'TextEdit', 'Fungsi': 'TextEdit', 'Gambar': 'ExternalResource', 'Koordinat': 'TextEdit', 'Nama': 'TextEdit', });
lyr_LineData_2.set('fieldImages', {'Nama': 'TextEdit', 'Lajur': 'TextEdit', });
lyr_PointData_1.set('fieldLabels', {'Lokasi': 'header label - visible with data', 'Fungsi': 'header label - visible with data', 'Gambar': 'header label - visible with data', 'Koordinat': 'header label - visible with data', 'Nama': 'header label - always visible', });
lyr_LineData_2.set('fieldLabels', {'Nama': 'header label - always visible', 'Lajur': 'header label - always visible', });
lyr_LineData_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});