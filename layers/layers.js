var wms_layers = [];

var format_PII_Boun_1820_Pref_0 = new ol.format.GeoJSON();
var features_PII_Boun_1820_Pref_0 = format_PII_Boun_1820_Pref_0.readFeatures(json_PII_Boun_1820_Pref_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PII_Boun_1820_Pref_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PII_Boun_1820_Pref_0.addFeatures(features_PII_Boun_1820_Pref_0);
var lyr_PII_Boun_1820_Pref_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PII_Boun_1820_Pref_0, 
                style: style_PII_Boun_1820_Pref_0,
                popuplayertitle: 'PII_Boun_1820_Pref',
                interactive: true,
    title: 'PII_Boun_1820_Pref<br />\
    <img src="styles/legend/PII_Boun_1820_Pref_0_0.png" /> 0<br />\
    <img src="styles/legend/PII_Boun_1820_Pref_0_1.png" /> 1<br />\
    <img src="styles/legend/PII_Boun_1820_Pref_0_2.png" /> <br />' });
var format_PII_Point_1820_Pref_1 = new ol.format.GeoJSON();
var features_PII_Point_1820_Pref_1 = format_PII_Point_1820_Pref_1.readFeatures(json_PII_Point_1820_Pref_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PII_Point_1820_Pref_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PII_Point_1820_Pref_1.addFeatures(features_PII_Point_1820_Pref_1);
var lyr_PII_Point_1820_Pref_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PII_Point_1820_Pref_1, 
                style: style_PII_Point_1820_Pref_1,
                popuplayertitle: 'PII_Point_1820_Pref',
                interactive: true,
                title: 'PII_Point_1820_Pref'
            });

lyr_PII_Boun_1820_Pref_0.setVisible(true);lyr_PII_Point_1820_Pref_1.setVisible(true);
var layersList = [lyr_PII_Boun_1820_Pref_0,lyr_PII_Point_1820_Pref_1];
lyr_PII_Boun_1820_Pref_0.set('fieldAliases', {'NAME_PY': 'NAME_PY', 'NAME_CH': 'NAME_CH', 'NAME_FT': 'NAME_FT', 'X_COOR': 'X_COOR', 'Y_COOR': 'Y_COOR', 'PRES_LOC': 'PRES_LOC', 'TYPR_PY': 'TYPR_PY', 'TYPE_CH': 'TYPE_CH', 'LEV_RANG': 'LEV_RANG', 'BEG_YR': 'BEG_YR', 'BEG_RULE': 'BEG_RULE', 'END_YR': 'END_YR', 'END_RULE': 'END_RULE', 'DYN_PY': 'DYN_PY', 'DYN_CH': 'DYN_CH', 'LEV1_PY': 'LEV1_PY', 'LEV1_CH': 'LEV1_CH', 'LEV2_PY': 'LEV2_PY', 'LEV2_CH': 'LEV2_CH', 'COUN_PY': 'COUN_PY', 'COUN_CH': 'COUN_CH', 'NOTE_ID': 'NOTE_ID', 'OBJ_TYPE': 'OBJ_TYPE', 'SYS_ID': 'SYS_ID', 'GEO_ID': 'GEO_ID', 'GEO_SRC': 'GEO_SRC', 'COMPILER': 'COMPILER', 'GEOCOMPER': 'GEOCOMPER', 'CHECKER': 'CHECKER', 'ENT_DATE': 'ENT_DATE', '四川。': '四川。', '清代四川物产与饮食习俗整合表_物产': '清代四川物产与饮食习俗整合表_物产', '清代四川物产与饮食习俗整合表_饮食习俗': '清代四川物产与饮食习俗整合表_饮食习俗', });
lyr_PII_Point_1820_Pref_1.set('fieldAliases', {'NAME_PY': 'NAME_PY', 'NAME_CH': 'NAME_CH', 'NAME_FT': 'NAME_FT', 'X_COOR': 'X_COOR', 'Y_COOR': 'Y_COOR', 'PRES_LOC': 'PRES_LOC', 'TYPE_PY': 'TYPE_PY', 'TYPE_CH': 'TYPE_CH', 'LEV_RANG': 'LEV_RANG', 'BEG_YR': 'BEG_YR', 'BEG_RULE': 'BEG_RULE', 'END_YR': 'END_YR', 'END_RULE': 'END_RULE', 'DYN_PY': 'DYN_PY', 'DYN_CH': 'DYN_CH', 'LEV1_PY': 'LEV1_PY', 'LEV1_CH': 'LEV1_CH', 'LEV2_PY': 'LEV2_PY', 'LEV2_CH': 'LEV2_CH', 'NOTE_ID': 'NOTE_ID', 'OBJ_TYPE': 'OBJ_TYPE', 'SYS_ID': 'SYS_ID', 'GEO_ID': 'GEO_ID', 'GEO_SRC': 'GEO_SRC', 'COMPILER': 'COMPILER', 'GEOCOMPLE': 'GEOCOMPLE', 'CHECKER': 'CHECKER', 'ENT_DATE': 'ENT_DATE', });
lyr_PII_Boun_1820_Pref_0.set('fieldImages', {'NAME_PY': 'TextEdit', 'NAME_CH': 'TextEdit', 'NAME_FT': 'TextEdit', 'X_COOR': 'TextEdit', 'Y_COOR': 'TextEdit', 'PRES_LOC': 'TextEdit', 'TYPR_PY': 'TextEdit', 'TYPE_CH': 'TextEdit', 'LEV_RANG': 'TextEdit', 'BEG_YR': 'Range', 'BEG_RULE': 'TextEdit', 'END_YR': 'Range', 'END_RULE': 'TextEdit', 'DYN_PY': 'TextEdit', 'DYN_CH': 'TextEdit', 'LEV1_PY': 'TextEdit', 'LEV1_CH': 'TextEdit', 'LEV2_PY': 'TextEdit', 'LEV2_CH': 'TextEdit', 'COUN_PY': 'TextEdit', 'COUN_CH': 'TextEdit', 'NOTE_ID': 'Range', 'OBJ_TYPE': 'TextEdit', 'SYS_ID': 'Range', 'GEO_ID': 'Range', 'GEO_SRC': 'TextEdit', 'COMPILER': 'TextEdit', 'GEOCOMPER': 'TextEdit', 'CHECKER': 'TextEdit', 'ENT_DATE': 'TextEdit', '四川。': 'Range', '清代四川物产与饮食习俗整合表_物产': 'TextEdit', '清代四川物产与饮食习俗整合表_饮食习俗': 'TextEdit', });
lyr_PII_Point_1820_Pref_1.set('fieldImages', {'NAME_PY': '', 'NAME_CH': '', 'NAME_FT': '', 'X_COOR': '', 'Y_COOR': '', 'PRES_LOC': '', 'TYPE_PY': '', 'TYPE_CH': '', 'LEV_RANG': '', 'BEG_YR': '', 'BEG_RULE': '', 'END_YR': '', 'END_RULE': '', 'DYN_PY': '', 'DYN_CH': '', 'LEV1_PY': '', 'LEV1_CH': '', 'LEV2_PY': '', 'LEV2_CH': '', 'NOTE_ID': '', 'OBJ_TYPE': '', 'SYS_ID': '', 'GEO_ID': '', 'GEO_SRC': '', 'COMPILER': '', 'GEOCOMPLE': '', 'CHECKER': '', 'ENT_DATE': '', });
lyr_PII_Boun_1820_Pref_0.set('fieldLabels', {'NAME_PY': 'no label', 'NAME_CH': 'inline label - always visible', 'NAME_FT': 'no label', 'X_COOR': 'no label', 'Y_COOR': 'no label', 'PRES_LOC': 'no label', 'TYPR_PY': 'no label', 'TYPE_CH': 'no label', 'LEV_RANG': 'no label', 'BEG_YR': 'no label', 'BEG_RULE': 'no label', 'END_YR': 'no label', 'END_RULE': 'no label', 'DYN_PY': 'no label', 'DYN_CH': 'no label', 'LEV1_PY': 'no label', 'LEV1_CH': 'no label', 'LEV2_PY': 'no label', 'LEV2_CH': 'no label', 'COUN_PY': 'no label', 'COUN_CH': 'no label', 'NOTE_ID': 'no label', 'OBJ_TYPE': 'no label', 'SYS_ID': 'no label', 'GEO_ID': 'no label', 'GEO_SRC': 'no label', 'COMPILER': 'no label', 'GEOCOMPER': 'no label', 'CHECKER': 'no label', 'ENT_DATE': 'no label', '四川。': 'no label', '清代四川物产与饮食习俗整合表_物产': 'inline label - visible with data', '清代四川物产与饮食习俗整合表_饮食习俗': 'inline label - visible with data', });
lyr_PII_Point_1820_Pref_1.set('fieldLabels', {'NAME_PY': 'no label', 'NAME_CH': 'no label', 'NAME_FT': 'no label', 'X_COOR': 'no label', 'Y_COOR': 'no label', 'PRES_LOC': 'no label', 'TYPE_PY': 'no label', 'TYPE_CH': 'no label', 'LEV_RANG': 'no label', 'BEG_YR': 'no label', 'BEG_RULE': 'no label', 'END_YR': 'no label', 'END_RULE': 'no label', 'DYN_PY': 'no label', 'DYN_CH': 'no label', 'LEV1_PY': 'no label', 'LEV1_CH': 'no label', 'LEV2_PY': 'no label', 'LEV2_CH': 'no label', 'NOTE_ID': 'no label', 'OBJ_TYPE': 'no label', 'SYS_ID': 'no label', 'GEO_ID': 'no label', 'GEO_SRC': 'no label', 'COMPILER': 'no label', 'GEOCOMPLE': 'no label', 'CHECKER': 'no label', 'ENT_DATE': 'no label', });
lyr_PII_Point_1820_Pref_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});