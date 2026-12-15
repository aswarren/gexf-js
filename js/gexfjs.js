/* Copyright (c) 2011 Raphaël Velt
 * Licensed under the MIT License
 * Translations by :
 *    Vicenzo Cosenza (Italian)
 *    Eduardo Ramos Ibáñez (Spanish)
 *    Jaakko Salonen (Finnish)
 *    Zeynep Akata (Turkish)
 *    Σωτήρης Φραγκίσκος (Greek)
 * */

// Namespace
var GexfJS = {
    lensRadius : 200,
    lensGamma : 0.5,
    graphZone : {
        width : 0,
        height : 0
    },
    oldGraphZone : {},
    params : {
        centreX : 400,
        centreY : 350,
        activeNode : -1,
        currentNode : -1,
        activeEdges: {},
        activeEdgeDirs: {},
        referenceEdgeDirs: {},
        pinnedElements: {}, 
        zoomLevel: 0,
        nodeSizeFactor: 10,  // From 1. Let's make nodes 10x bigger.
        edgeWidthFactor: 5,   // From 1. Let's make edges 5x bigger.
        textDisplayThreshold: 12, // Add this: Don't draw labels unless nodes are big enough
        showEdgeArrows: true,
        hideCrossRepliconEdges: false,
        minConservationPct: 0,
        selectTool: "box",
        brushRadius: 22,
        brushEraseMode: false
    },
    oldParams : {},
    minZoom : -3,
    maxZoom : 18,
    overviewWidth : 200,
    overviewHeight : 175,
    baseWidth : 800,
    baseHeight : 700,
    overviewScale : .25,
    totalScroll : 0,
    autoCompletePosition : 0,
    i18n : {
        "el" : {
            "search" : "Αναζήτηση Κόμβων",
            "nodeAttr" : "Χαρακτηριστικά",
            "nodes" : "Κόμβοι",
            "inLinks" : "Εισερχόμενοι δεσμοί από",
            "outLinks" : "Εξερχόμενοι δεσμοί προς",
            "undirLinks" : "Ακατεύθυντοι δεσμοί με",
            "lensOn" : "Ενεργοποίηση φακού",
            "lensOff" : "Απενεργοποίηση φακού",
            "edgeOn" : "Εμφάνιση ακμών",
            "edgeOff" : "Απόκρυψη ακμών",
            "zoomIn" : "Μεγέθυνση",
            "zoomOut" : "Σμίκρυνση",
            "browserErr" : 'Ο περιηγητής σας δεν μπορεί να εμφανίσει σωστά αυτή τη σελίδα.<br />Σας προτείνουμε να χρησιμοποιήσετε την τελευταία έκδοση του <a href="http://www.mozilla.com/" target="_blank">Firefox</a> ή του <a href="http://www.google.com/chrome/" target="_blank">Chrome</a>'
        },
        "en" : {
            "search" : "Search nodes",
            "nodeAttr" : "Attributes",
            "nodes" : "Nodes",
            "inLinks" : "Inbound Links from :",
            "outLinks" : "Outbound Links to :",
            "undirLinks" : "Neighbors :",
            "lensOn" : "Activate lens mode",
            "lensOff" : "Deactivate lens mode",
            "edgeOn" : "Show edges",
            "edgeOff" : "Hide edges",
            "zoomIn" : "Zoom In",
            "zoomOut" : "Zoom Out",
            "browserErr" : 'Your browser cannot properly display this page.<br />We recommend you use the latest <a href="http://www.mozilla.com/" target="_blank">Firefox</a> or <a href="http://www.google.com/chrome/" target="_blank">Chrome</a> version'
        },
        "es" : {
            "search" : "Buscar un nodo",
            "nodeAttr" : "Atributos",
            "nodes" : "Nodos",
            "inLinks" : "Aristas entrantes desde :",
            "outLinks" : "Aristas salientes hacia :",
            "undirLinks" : "Aristas no dirigidas con :",
            "lensOn" : "Activar el modo lupa",
            "lensOff" : "Desactivar el modo lupa",
            "edgeOn" : "Mostrar aristas",
            "edgeOff" : "Ocultar aristas",
            "zoomIn" : "Acercar",
            "zoomOut" : "Alejar",
            "browserErr" : 'Tu navegador no es capaz de mostrar esta p&aacute;gina correctamente.<br />Le recomendamos utilizar la &uacute;ltima versi&oacute;n de <a href="http://www.mozilla.com/" target="_blank">Firefox</a> o <a href="http://www.google.com/chrome/" target="_blank">Chrome</a>',
            "modularity_class" : "Clase de modularidad",
            "degree" : "Grado",
            "indegree" : "Grado de entrada",
            "outdegree" : "Grado de salida",
            "weighted degree" : "Grado ponderado",
            "weighted indegree" : "Grado de entrada ponderado",
            "weighted outdegree" : "Grado de salida ponderado",
            "closnesscentrality" : "Cercan&iacute;a",
            "betweenesscentrality" : "Intermediaci&oacute;n",
            "authority" : "Puntuaci&oacute;n de autoridad (HITS)",
            "hub" : "Puntuaci&oacute; de hub (HITS)",
            "pageranks" : "Puntuaci&oacute; de PageRank"
        },
        "fi" : {
            "search" : "Etsi solmuja",
            "nodeAttr" : "Attribuutit",
            "nodes" : "Solmut",
            "inLinks" : "Lähtevät yhteydet :",
            "outLinks" : "Tulevat yhteydet :",
            "undirLinks" : "Yhteydet :",
            "lensOn" : "Ota linssitila käyttöön",
            "lensOff" : "Poista linssitila käytöstä",
            "edgeOn" : "Näytä kaikki yhteydet",
            "edgeOff" : "Näytä vain valitun solmun yhteydet",
            "zoomIn" : "Suurenna",
            "zoomOut" : "Pienennä",
            "browserErr" : 'Selaimesi ei voi näyttää tätä sivua.<br />Suosittelemme käyttämään uusinta versiota <a href="http://www.mozilla.com/" target="_blank">Firefox</a>- tai <a href="http://www.google.com/chrome/" target="_blank">Chrome</a>-selaimesta'
        },
        "fr" : {
            "search" : "Rechercher un n&oelig;ud",
            "nodeAttr" : "Attributs",
            "nodes" : "N&oelig;uds",
            "inLinks" : "Liens entrants depuis :",
            "outLinks" : "Liens sortants vers :",
            "undirLinks" : "Liens non-dirigés avec :",
            "lensOn" : "Activer le mode loupe",
            "lensOff" : "Désactiver le mode loupe",
            "edgeOn" : "Afficher les sommets",
            "edgeOff" : "Cacher les sommets",
            "zoomIn" : "S'approcher",
            "zoomOut" : "S'éloigner",
            "browserErr" : 'Votre navigateur n\'est malheureusement pas compatible avec les fonctionnalités de ce site<br />Nous vous suggérons d\'utiliser une version récente de <a href="http://www.mozilla.com/" target="_blank">Firefox</a> ou <a href="http://www.google.com/chrome/" target="_blank">Chrome</a>',
            "modularity_class" : "Classe de modularité",
            "degree" : "Degr&eacute;",
            "indegree" : "&frac12; degr&eacute; int&eacute;rieur",
            "outdegree" : "&frac12; degr&eacute; ext&eacute;rieur",
            "weighted degree" : "Degr&eacute; pond&eacute;r&eacute;",
            "weighted indegree" : "&frac12; degr&eacute; int&eacute;rieur pond&eacute;r&eacute;",
            "weighted outdegree" : "&frac12; degr&eacute; ext&eacute;rieur pond&eacute;r&eacute;",
            "closnesscentrality" : "Centralit&eacute; de proximit&eacute;",
            "betweenesscentrality" : "Centralit&eacute; d'interm&eacute;diarit&eacute;",
            "authority" : "Score d'autorit&eacute; (HITS)",
            "hub" : "Score de hub (HITS)",
            "pageranks" : "Score de PageRank"
        },
        "it" : {
            "search" : "Cerca i nodi",
            "nodeAttr" : "Attributi",
            "nodes" : "Nodi",
            "inLinks" : "Link in entrata da :",
            "outLinks" : "Link in uscita verso :",
            "undirLinks" : "Link non direzionati con :",
            "lensOn" : "Attiva la lente d'ingrandimento",
            "lensOff" : "Disattiva la lente d'ingrandimento",
            "edgeOn" : "Mostra gli spigoli",
            "edgeOff" : "Nascondi gli spigoli",
            "zoomIn" : "Zoom in avanti",
            "zoomOut" : "Zoom indietro",
            "browserErr" : 'Il tuo browser non pu&ograve; visualizzare correttamente questa pagina.<br />Ti raccomandiamo l\'uso dell\'ultima versione di  <a href="http://www.mozilla.com/" target="_blank">Firefox</a> o <a href="http://www.google.com/chrome/" target="_blank">Chrome</a>'
        },
        "tr" : {
            "search" : "Düğüm ara",
            "nodeAttr" : "Özellikler",
            "nodes" : "Düğümler",
            "inLinks" : "Gelen bağlantılar",
            "outLinks" : "Giden bağlantılar",
            "undirLinks" : "Yönsüz bağlantılar",
            "lensOn" : "Merceği etkinleştir",
            "lensOff" : "Merceği etkisizleştir",
            "edgeOn" : "Kenar çizgilerini göster",
            "edgeOff" : "Kenar çizgilerini gizle",
            "zoomIn" : "Yaklaştır",
            "zoomOut" : "Uzaklaştır",
            "browserErr" : "Tarayıcınız sayfayı doğru bir biçimde görüntüleyemiyor.<br />En son Firefox veya Chrome sürümünü kullanmanızı tavsiye ederiz."
        }
    },
    lang : "en"
}

function strLang(_str) {
    var _l = GexfJS.i18n[GexfJS.lang];
    return ( _l[_str] ? _l[_str] : ( GexfJS.i18n["en"][_str] ? GexfJS.i18n["en"][_str] : _str.replace("_"," ") ) );
}

function replaceURLWithHyperlinks(text) {
    if (GexfJS.params.replaceUrls) {
        var _urlExp = /(\b(https?:\/\/)?[-A-Z0-9]+\.[-A-Z0-9.:]+(\/[-A-Z0-9+&@#\/%?=~_|!:,.;]*)?)/ig,
            _protocolExp = /^https?:\/\//i;
        return text.replace(_urlExp, function(_found) {
            return '<a href="'
                + ( _protocolExp.test(_found) ? '' : 'http://' )
                + _found + '" target="_blank">'
                + _found.replace(_protocolExp,'')
                + "</a>";
        });
    }
    return text;
}

function makeTextDownload (text) {
    var data = new Blob([text], {type: 'text/plain'});

    // If we are replacing a previously generated file we need to
    // manually revoke the object URL to avoid memory leaks.
    if (GexfJS.textFileUrl !== null) {
      window.URL.revokeObjectURL(GexfJS.textFileUrl);
    }

    // returns a URL you can use as a href
    GexfJS.textFileUrl = window.URL.createObjectURL(data);

    return;
}



function Color(_r, _g, _b) {
    var r, g, b;
    var setColors = function(_r, _g, _b) {
        r = _r;
        g = _g;
        b = _b;
    };

    setColors(_r, _g, _b);
    this.getColors = function() {
        var colors = {
            r: r,
            g: g,
            b: b
        };
        return colors;
    };
}



function displayPath(_eid, _path_str, _path_attr){
	GexfJS.params.activeEdges={};
	GexfJS.params.activeEdgeDirs={};
	GexfJS.params.referenceEdgeDirs={};
	GexfJS.params.activeNodes = {};
	if(typeof _eid !== "undefined"){
		var _e = GexfJS.graph.edgeLookup[_eid];
	}
	else{
		var _e = undefined;
	}
    if(typeof _path_attr == "undefined"){
        _path_attr = GexfJS.params.pathAttr;
    }
    var path_attr_id = GexfJS._edge_attr_value[_path_attr];
	//var _e = (typeof _eid !== undefined ? GexfJS.graph.edgeLookup[_eid] : undefined);
	var _pathList=undefined;
	if (typeof _e !== "undefined"){
		_pathList= _e.path;
	}
	else if (_path_str !== "undefined"){
		_pathList= _path_str.split(/[ ,]+/);
	}
	var _dirLookupSet = {};
    for (var i in _pathList){
        var path_id = _pathList[i];
        if (!path_id) continue;
        
        var lookup_value = path_id.replace(/"/g, '');
        if (!lookup_value) continue;
        _dirLookupSet[lookup_value] = true;
        var _elist = GexfJS.path_highlights[_path_attr] && GexfJS.path_highlights[_path_attr][lookup_value];
        if (!_elist) continue;
        
        for (var edge_id in _elist){
            // 1. Mark the Edge as active
            GexfJS.params.activeEdges[edge_id] = true;
            
            // 2. Mark the connected Nodes as active (CORRECTED LOGIC)
            var edgeObj = GexfJS.graph.edgeLookup[edge_id];
            if (edgeObj) {
                // edgeObj.source and target are array indices. 
                // We must look up the actual node object to get the real string ID.
                var sourceNode = GexfJS.graph.nodeList[edgeObj.source];
                var targetNode = GexfJS.graph.nodeList[edgeObj.target];
                
                if (sourceNode) GexfJS.params.activeNodes[sourceNode.id] = true;
                if (targetNode) GexfJS.params.activeNodes[targetNode.id] = true;
            }
        }
    }
    var _seqAttrKey = (GexfJS._edge_attr_value && typeof GexfJS._edge_attr_value["sequences"] !== "undefined")
        ? String(GexfJS._edge_attr_value["sequences"])
        : "sequences";
    var _genAttrKey = (GexfJS._edge_attr_value && typeof GexfJS._edge_attr_value["genomes"] !== "undefined")
        ? String(GexfJS._edge_attr_value["genomes"])
        : "genomes";
    var _pathAttrStr = String(_path_attr);
    var _isSeqAttr = (_pathAttrStr === "sequences" || _pathAttrStr === _seqAttrKey);
    var _isGenAttr = (_pathAttrStr === "genomes" || _pathAttrStr === _genAttrKey);

    for (var _aeid in GexfJS.params.activeEdges) {
        var _aeObj = GexfJS.graph.edgeLookup[_aeid];
        if (!_aeObj) continue;
        var _gMask = (_aeObj.hasForwardDir ? 1 : 0) | (_aeObj.hasReverseDir ? 2 : 0);
        var _dMask = 0;
        if (_gMask === 3) {
            if (_isSeqAttr && _aeObj._seqFlowMask) {
                for (var _sk in _dirLookupSet) {
                    if ((_aeObj.sequences && _aeObj.sequences[_sk]) || _aeObj._seqFlowMask[_sk]) {
                        _dMask |= (_aeObj._seqFlowMask[_sk] || 1);
                    }
                }
            } else if (_isGenAttr && _aeObj._genomeFlowMask) {
                for (var _gk in _dirLookupSet) {
                    if ((_aeObj.genomes && _aeObj.genomes[_gk]) || _aeObj._genomeFlowMask[_gk]) {
                        _dMask |= (_aeObj._genomeFlowMask[_gk] || _gMask);
                    }
                }
            }
        }
        GexfJS.params.activeEdgeDirs[_aeid] = _dMask || _gMask;
    }
    GexfJS.params.path_active = !jQuery.isEmptyObject(GexfJS.params.activeEdges);		
}

function displayNode(_nodeIndex, _recentre) {
    if (typeof _nodeIndex === "string") {
        var parsedIdx = parseInt(_nodeIndex, 10);
        _nodeIndex = isNaN(parsedIdx) ? -1 : parsedIdx;
    }
    GexfJS.params.currentNode = _nodeIndex;
    if (_nodeIndex != -1 && GexfJS.graph && GexfJS.graph.nodeList[_nodeIndex]) {
        var _d = GexfJS.graph.nodeList[_nodeIndex],
            _b = _d.coords.base,
            _str = '',
            _cG = $("#leftcolumn");
            _cG.animate({
                "left" : "0px"
            }, function() {
                $("#aUnfold").attr("class","leftarrow");
                $("#zonecentre").css({
                    left: _cG.width() + "px"
                });
            });
        _str += '<h3><div class="largepill" style="background: ' + _d.color.base +'"></div>' + _d.label + '</h3>';
        _str += '<h4>' + strLang("nodeAttr") + '</h4>';
        _str += '<ul><li><b>node id</b> : ' + _d.id + '</li>';
        var sort_attr = Object.keys(GexfJS._node_attr_value).sort();
        for (var x in sort_attr) {
            var y = sort_attr[x];
            var i = GexfJS._node_attr_value[y];
            var attr_name=(GexfJS._node_attr[i] || strLang(i));
                _str += '<li><b><div style="display: initial" id="left_title_'+attr_name+'":>'+ attr_name +'</div>'+ '</b> ' + '<div class="attribute_box" id="left_'+attr_name+'">'+replaceURLWithHyperlinks( _d.attributes[i] ) +'</div>'+ '</li>';
        }
        _str += '</ul><h4>' + ( GexfJS.graph.directed ? strLang("inLinks") : strLang("undirLinks") ) + '</h4><ul>';
        for (var i in GexfJS.graph.edgeList) {
            var _e = GexfJS.graph.edgeList[i]
            if ( _e.target == _nodeIndex ) {
                var _n = GexfJS.graph.nodeList[_e.source];
                _str += '<li><div class="smallpill" style="background: ' + _n.color.base +'"></div><a href="#" onmouseover="GexfJS.params.activeNode = ' + _e.source + '" onclick="displayNode(' + _e.source + ', true); return false;">' + _n.label + '</a>' + ( GexfJS.params.showEdgeWeight && _e.weight ? '<a href="#" onclick="displayPath('+_e.id+',undefined,undefined); return false;">'+' [' + _e.weight + ']</a>' : '') + '</li>';
            }
        }
        if (GexfJS.graph.directed) _str += '</ul><h4>' + strLang("outLinks") + '</h4><ul>';
        for (var i in GexfJS.graph.edgeList) {
            var _e = GexfJS.graph.edgeList[i]
            if ( _e.source == _nodeIndex ) {
                var _n = GexfJS.graph.nodeList[_e.target];
                _str += '<li><div class="smallpill" style="background: ' + _n.color.base +'"></div><a href="#" onmouseover="GexfJS.params.activeNode = ' + _e.target + '" onclick="displayNode(' + _e.target + ', true); return false;">' + _n.label + '</a>' + ( GexfJS.params.showEdgeWeight && _e.weight ? '<a href="#" onclick="displayPath('+_e.id+',undefined,undefined); return false;">'+' [' + _e.weight + ']</a>' : '') + '</li>';
            }
        }
        _str += '</ul><p></p>';
        $("#leftcontent").html(_str);
        if (_recentre) {
            GexfJS.params.centreX = _b.x;
            GexfJS.params.centreY = _b.y;
            if (GexfJS.oldParams) delete GexfJS.oldParams.zoomLevel;
        }
        $("#searchinput")
            .val(_d.label)
            .removeClass('grey');
        $("#searchclear").css("display", _d.label ? "inline-flex" : "none");
    }
}

function updateWorkspaceBounds() {
    
    var _elZC = $("#zonecentre");
    var _top = {
        top : $("#titlebar").height() + "px"
    }
    _elZC.css(_top);
    
    $("#leftcolumn").css(_top);
    GexfJS.graphZone.width = _elZC.width();
    GexfJS.graphZone.height = _elZC.height();
    GexfJS.areParamsIdentical = true;
    
    for (var i in GexfJS.graphZone) {
        GexfJS.areParamsIdentical = GexfJS.areParamsIdentical && ( GexfJS.graphZone[i] == GexfJS.oldGraphZone[i] );
    }
    if (!GexfJS.areParamsIdentical) {
    
    $("#carte")
        .attr({
            width : GexfJS.graphZone.width,
            height : GexfJS.graphZone.height
        })
        .css({
            width : GexfJS.graphZone.width + "px",
            height : GexfJS.graphZone.height + "px"
        });
        for (var i in GexfJS.graphZone) {
            GexfJS.oldGraphZone[i] = GexfJS.graphZone[i];
        }
    }
}

function collectNodesAlongBrushSegment(x1, y1, x2, y2, radius) {
    if (!GexfJS.graph || !GexfJS.graph.nodeList) return;
    if (!GexfJS.brushHitMap) GexfJS.brushHitMap = {};
    if (!GexfJS.brushHitList) GexfJS.brushHitList = [];
    var r = Math.max(4, radius || 22);
    var minX = Math.min(x1, x2) - r;
    var maxX = Math.max(x1, x2) + r;
    var minY = Math.min(y1, y2) - r;
    var maxY = Math.max(y1, y2) + r;
    var dx = x2 - x1;
    var dy = y2 - y1;
    var lenSq = dx * dx + dy * dy;
    var nList = GexfJS.graph.nodeList;
    for (var i = 0; i < nList.length; i++) {
        if (GexfJS.brushHitMap[i]) continue;
        var _d = nList[i];
        if (!_d || !_d.visible || _d.filteredOut || !_d.coords || !_d.coords.actual) continue;
        var _c = _d.coords.actual;
        var nr = Math.max(1.5, _c.r || 0);
        if (_c.x + nr < minX || _c.x - nr > maxX || _c.y + nr < minY || _c.y - nr > maxY) continue;
        var px, py;
        if (lenSq < 1e-4) {
            px = x1;
            py = y1;
        } else {
            var t = ((_c.x - x1) * dx + (_c.y - y1) * dy) / lenSq;
            if (t < 0) t = 0;
            else if (t > 1) t = 1;
            px = x1 + t * dx;
            py = y1 + t * dy;
        }
        var ddx = _c.x - px;
        var ddy = _c.y - py;
        var thresh = r + nr * 0.65;
        if (ddx * ddx + ddy * ddy <= thresh * thresh) {
            GexfJS.brushHitMap[i] = true;
            GexfJS.brushHitList.push(i);
        }
    }
}

function computeCollinearStrand(seedIdx) {
    if (!GexfJS.graph || !GexfJS.graph.nodeList || typeof seedIdx !== "number" || seedIdx < 0) return [];
    var nList = GexfJS.graph.nodeList;
    var seedNode = nList[seedIdx];
    if (!seedNode || !seedNode.visible || seedNode.filteredOut) return [];

    var eList = GexfJS.graph.edgeList || [];
    var hideCross = Boolean(GexfJS.params && GexfJS.params.hideCrossRepliconEdges);
    var adjMap = {};
    var visAdj = {};
    for (var ei = 0; ei < eList.length; ei++) {
        var e = eList[ei];
        if (!e || (hideCross && e.isCrossReplicon)) continue;
        var u = e.source;
        var v = e.target;
        if (u === v || u < 0 || v < 0) continue;
        var nu = nList[u];
        var nv = nList[v];
        if (!nu || !nv || nu.filteredOut || nv.filteredOut || !nu.visible || !nv.visible) continue;
        if (!adjMap[u]) { adjMap[u] = {}; visAdj[u] = []; }
        if (!adjMap[v]) { adjMap[v] = {}; visAdj[v] = []; }
        if (!adjMap[u][v]) {
            adjMap[u][v] = true;
            visAdj[u].push(v);
        }
        if (!adjMap[v][u]) {
            adjMap[v][u] = true;
            visAdj[v].push(u);
        }
    }

    var seedNbrs = visAdj[seedIdx] || [];
    if (seedNbrs.length === 0 || seedNbrs.length >= 3) {
        return [seedIdx];
    }

    var strandSet = {};
    strandSet[seedIdx] = true;
    var strandList = [seedIdx];

    for (var bi = 0; bi < seedNbrs.length; bi++) {
        var prev = seedIdx;
        var cur = seedNbrs[bi];
        while (typeof cur === "number" && !strandSet[cur]) {
            var curNbrs = visAdj[cur] || [];
            if (curNbrs.length >= 3) {
                break;
            }
            strandSet[cur] = true;
            strandList.push(cur);
            if (curNbrs.length !== 2) {
                break;
            }
            var nxt = (curNbrs[0] === prev) ? curNbrs[1] : curNbrs[0];
            prev = cur;
            cur = nxt;
        }
    }
    return strandList;
}

function finalizeBoxSelection() {
    if (GexfJS.boxSelecting && GexfJS.mouseHasMoved && GexfJS.selectionBox && GexfJS.graph) {
        var sb = GexfJS.selectionBox;
        var rx1 = Math.min(sb.x1, sb.x2),
            rx2 = Math.max(sb.x1, sb.x2),
            ry1 = Math.min(sb.y1, sb.y2),
            ry2 = Math.max(sb.y1, sb.y2);
        var boxedIndices = [];
        for (var i = 0; i < GexfJS.graph.nodeList.length; i++) {
            var _d = GexfJS.graph.nodeList[i];
            if (_d && _d.visible && !_d.filteredOut && _d.coords && _d.coords.actual) {
                var _c = _d.coords.actual;
                if (_c.x + _c.r >= rx1 && _c.x - _c.r <= rx2 && _c.y + _c.r >= ry1 && _c.y - _c.r <= ry2) {
                    boxedIndices.push(i);
                }
            }
        }
        var boxMode = GexfJS.boxSelectSubtract ? "subtract" : (GexfJS.boxSelectAdditive ? "add" : "replace");
        if (window.onModifyNodeSelection) {
            window.onModifyNodeSelection(boxedIndices, boxMode);
        } else if (window.onBoxSelectNodes) {
            window.onBoxSelectNodes(boxedIndices, Boolean(GexfJS.boxSelectAdditive));
        }
        GexfJS.suppressNextClick = true;
    }
    GexfJS.boxSelecting = false;
    GexfJS.boxSelectAdditive = false;
    GexfJS.boxSelectSubtract = false;
    GexfJS.selectionBox = null;
    if (GexfJS.oldParams) delete GexfJS.oldParams.zoomLevel;
}

function finalizeBrushSelection() {
    if (GexfJS.brushSelecting) {
        var hitList = Array.isArray(GexfJS.brushHitList) ? GexfJS.brushHitList.slice() : [];
        var brushMode = GexfJS.brushIsErase ? "subtract" : "add";
        if (hitList.length > 0) {
            if (window.onModifyNodeSelection) {
                window.onModifyNodeSelection(hitList, brushMode);
            } else if (window.onBoxSelectNodes) {
                window.onBoxSelectNodes(hitList, true);
            }
        }
        GexfJS.suppressNextClick = true;
    }
    GexfJS.brushSelecting = false;
    GexfJS.brushIsErase = false;
    GexfJS.brushHitMap = null;
    GexfJS.brushHitList = null;
    GexfJS.brushLastPt = null;
    if (GexfJS.oldParams) delete GexfJS.oldParams.zoomLevel;
}

function getActiveSelectCursor() {
    if (GexfJS.spacePanActive) return GexfJS.dragOn ? "grabbing" : "grab";
    if (GexfJS.params && GexfJS.params.boxSelectMode) {
        var tool = GexfJS.params.selectTool || "box";
        if (tool === "strand") {
            return (GexfJS.params.activeNode != -1) ? "pointer" : "default";
        }
        return "crosshair";
    }
    return (GexfJS.params && GexfJS.params.activeNode != -1) ? "pointer" : "default";
}

function startMove(evt) {
    evt.preventDefault();
    GexfJS.suppressNextClick = false;
    var isCarte = (this && this.id === "carte");
    var isPanOverride = Boolean(GexfJS.spacePanActive || (evt && (evt.button === 1 || evt.button === 2)));
    var selActive = Boolean(isCarte && !isPanOverride && GexfJS.params && GexfJS.params.boxSelectMode);
    var curTool = (GexfJS.params && GexfJS.params.selectTool) ? GexfJS.params.selectTool : "box";

    if (selActive && curTool === "brush") {
        var bOff = $(this).offset();
        var bmx = evt.pageX - bOff.left;
        var bmy = evt.pageY - bOff.top;
        GexfJS.mousePosition = { x: bmx, y: bmy };
        GexfJS.brushSelecting = true;
        GexfJS.brushIsErase = Boolean(GexfJS.params.brushEraseMode) !== Boolean(evt.altKey);
        GexfJS.brushHitMap = {};
        GexfJS.brushHitList = [];
        GexfJS.brushLastPt = { x: bmx, y: bmy };
        GexfJS.boxSelecting = false;
        GexfJS.selectionBox = null;
        GexfJS.dragOn = false;
        collectNodesAlongBrushSegment(bmx, bmy, bmx, bmy, GexfJS.params.brushRadius || 22);
        if (GexfJS.oldParams) delete GexfJS.oldParams.zoomLevel;
    } else if ((selActive && curTool === "box") || (isCarte && !isPanOverride && evt.shiftKey && (!selActive || curTool !== "strand"))) {
        var off = $(this).offset();
        var mx = evt.pageX - off.left;
        var my = evt.pageY - off.top;
        GexfJS.boxSelecting = true;
        GexfJS.boxSelectSubtract = Boolean(evt.altKey);
        GexfJS.boxSelectAdditive = !GexfJS.boxSelectSubtract && Boolean(evt.shiftKey || evt.metaKey || evt.ctrlKey);
        GexfJS.selectionBox = { x1: mx, y1: my, x2: mx, y2: my };
        GexfJS.brushSelecting = false;
        GexfJS.dragOn = false;
    } else {
        GexfJS.boxSelecting = false;
        GexfJS.brushSelecting = false;
        GexfJS.selectionBox = null;
        GexfJS.dragOn = true;
    }
    GexfJS.dragStartMouse = {
        x : evt.pageX,
        y : evt.pageY
    };
    GexfJS.lastMouse = {
        x : evt.pageX,
        y : evt.pageY
    };
    GexfJS.mouseHasMoved = false;
}

function endMove(evt) {
    if (GexfJS.brushSelecting) {
        finalizeBrushSelection();
    } else if (GexfJS.boxSelecting && GexfJS.mouseHasMoved) {
        finalizeBoxSelection();
    } else if (GexfJS.boxSelecting) {
        GexfJS.boxSelecting = false;
        GexfJS.boxSelectAdditive = false;
        GexfJS.boxSelectSubtract = false;
        GexfJS.selectionBox = null;
        if (GexfJS.oldParams) delete GexfJS.oldParams.zoomLevel;
    } else if (GexfJS.dragOn && GexfJS.mouseHasMoved) {
        GexfJS.suppressNextClick = true;
    }
    GexfJS.dragOn = false;
    var nextCur = getActiveSelectCursor();
    document.body.style.cursor = nextCur;
    var carteEl = document.getElementById("carte");
    if (carteEl) carteEl.style.cursor = nextCur;
    GexfJS.mouseHasMoved = false;
}

function onGraphClick(evt) {
    if (GexfJS.suppressNextClick) {
        GexfJS.suppressNextClick = false;
        return;
    }
    if (GexfJS.brushSelecting) {
        finalizeBrushSelection();
        endMove();
        return;
    }
    if (GexfJS.boxSelecting && GexfJS.mouseHasMoved) {
        finalizeBoxSelection();
        endMove();
        return;
    }
    if (!GexfJS.mouseHasMoved) {
        GexfJS.boxSelecting = false;
        GexfJS.selectionBox = null;

        if (!GexfJS.spacePanActive && GexfJS.params && GexfJS.params.boxSelectMode && GexfJS.params.selectTool === "strand") {
            if (GexfJS.params.activeNode != -1) {
                var strandNodes = computeCollinearStrand(GexfJS.params.activeNode);
                var sMode = (evt && evt.altKey) ? "subtract" : "toggle";
                if (window.onModifyNodeSelection) {
                    window.onModifyNodeSelection(strandNodes, sMode);
                } else if (window.onBoxSelectNodes) {
                    window.onBoxSelectNodes(strandNodes, true);
                }
                endMove();
                return;
            }
        }

        var isAdditive = Boolean(evt && (evt.shiftKey || evt.metaKey || evt.ctrlKey));
        if (isAdditive && GexfJS.params.activeNode != -1 && window.onAdditiveNodeClick) {
            window.onAdditiveNodeClick(GexfJS.params.activeNode);
            endMove();
            return;
        }

        if (evt && evt.altKey && GexfJS.params.activeNode != -1 && window.onModifyNodeSelection) {
            window.onModifyNodeSelection([GexfJS.params.activeNode], "subtract");
            endMove();
            return;
        }

        // Only switch focus on single-click when an actual node was clicked;
        // single-clicking empty background preserves the active view (require double-click on empty space to exit).
        if (GexfJS.params.activeNode != -1) {
            displayNode(GexfJS.params.activeNode);
            GexfJS.params.activeEdges = {};
            GexfJS.params.activeEdgeDirs = {};
            GexfJS.params.referenceEdgeDirs = {};
            GexfJS.params.path_active = false;
            GexfJS.params.activeNodes = {};
            GexfJS.params.anchorNodes = {};
            GexfJS.params.dashedEdges = {};
            GexfJS.params.referenceEdges = {};
            GexfJS.params.locusContigFilter = {};
            GexfJS.params.focusedLocusNodes = {};
            GexfJS.params.focusLocusActive = false;
            GexfJS.params.specialtyLocusVisitActive = false;
            GexfJS.params.forceFadeEmptyHighlight = false;
        }
    }
    endMove();
}

function onGraphDblClick(evt) {
    if (!GexfJS.graph) return;
    if (GexfJS.params && GexfJS.params.boxSelectMode && GexfJS.params.selectTool === "brush" && !GexfJS.spacePanActive) {
        return;
    }
    var off = $(this).offset();
    if (off && evt && typeof evt.pageX === "number") {
        GexfJS.mousePosition = {
            x : evt.pageX - off.left,
            y : evt.pageY - off.top
        };
    }
    var hitNode = GexfJS.mousePosition ? getNodeFromPos(GexfJS.mousePosition) : GexfJS.params.activeNode;
    if (hitNode == -1) {
        displayNode(-1);
        GexfJS.params.activeEdges = {};
        GexfJS.params.activeEdgeDirs = {};
        GexfJS.params.referenceEdgeDirs = {};
        GexfJS.params.path_active = false;
        GexfJS.params.activeNodes = {};
        GexfJS.params.anchorNodes = {};
        GexfJS.params.dashedEdges = {};
        GexfJS.params.referenceEdges = {};
        GexfJS.params.locusContigFilter = {};
        GexfJS.params.focusedLocusNodes = {};
        GexfJS.params.focusLocusActive = false;
        GexfJS.params.specialtyLocusVisitActive = false;
        GexfJS.params.forceFadeEmptyHighlight = false;
        if (GexfJS.oldParams) delete GexfJS.oldParams.zoomLevel;
    }
}

function changeGraphPosition(evt, echelle) {
    document.body.style.cursor = "move";
    var _coord = {
        x : evt.pageX,
        y : evt.pageY
    };
    GexfJS.params.centreX += ( GexfJS.lastMouse.x - _coord.x ) / echelle;
    GexfJS.params.centreY += ( GexfJS.lastMouse.y - _coord.y ) / echelle;
    GexfJS.lastMouse = _coord;
}

function onGraphMove(evt) {
    evt.preventDefault();
    if (!GexfJS.graph) {
        return;
    }
    GexfJS.mousePosition = {
        x : evt.pageX - $(this).offset().left,
        y : evt.pageY - $(this).offset().top
    };
    var prevAlt = Boolean(GexfJS.altKeyHeld);
    GexfJS.altKeyHeld = Boolean(evt.altKey);
    if (prevAlt !== GexfJS.altKeyHeld && GexfJS.params && GexfJS.params.boxSelectMode) {
        if (GexfJS.oldParams) delete GexfJS.oldParams.zoomLevel;
    }
    if (GexfJS.brushSelecting) {
        document.body.style.cursor = "crosshair";
        var lastPt = GexfJS.brushLastPt || GexfJS.mousePosition;
        if (Math.abs(GexfJS.mousePosition.x - lastPt.x) > 1 || Math.abs(GexfJS.mousePosition.y - lastPt.y) > 1) {
            GexfJS.mouseHasMoved = true;
        }
        collectNodesAlongBrushSegment(lastPt.x, lastPt.y, GexfJS.mousePosition.x, GexfJS.mousePosition.y, GexfJS.params.brushRadius || 22);
        GexfJS.brushLastPt = { x: GexfJS.mousePosition.x, y: GexfJS.mousePosition.y };
        if (GexfJS.oldParams) delete GexfJS.oldParams.zoomLevel;
    } else if (GexfJS.boxSelecting && GexfJS.selectionBox) {
        document.body.style.cursor = "crosshair";
        GexfJS.selectionBox.x2 = GexfJS.mousePosition.x;
        GexfJS.selectionBox.y2 = GexfJS.mousePosition.y;
        GexfJS.boxSelectSubtract = Boolean(evt.altKey);
        if (Math.abs(GexfJS.selectionBox.x2 - GexfJS.selectionBox.x1) > 4 ||
            Math.abs(GexfJS.selectionBox.y2 - GexfJS.selectionBox.y1) > 4) {
            GexfJS.mouseHasMoved = true;
        }
        if (GexfJS.oldParams) delete GexfJS.oldParams.zoomLevel;
    } else if (GexfJS.dragOn) {
        changeGraphPosition(evt,GexfJS.echelleGenerale);
        var ds = GexfJS.dragStartMouse;
        if (!ds || Math.abs(evt.pageX - ds.x) > 2 || Math.abs(evt.pageY - ds.y) > 2) {
            GexfJS.mouseHasMoved = true;
        }
    } else {
        GexfJS.params.activeNode = getNodeFromPos(GexfJS.mousePosition);
        var curStyle = getActiveSelectCursor();
        document.body.style.cursor = curStyle;
        var carteNode = document.getElementById("carte");
        if (carteNode) carteNode.style.cursor = curStyle;
    }
}

function onOverviewMove(evt) {
    if (GexfJS.dragOn) {
        changeGraphPosition(evt,-GexfJS.overviewScale);
    }
}

//divide color value into steps
function Interpolate(start, end, steps, count) {
    var s = start,
        e = end,
        final = s + (((e - s) / steps) * count);
    return Math.floor(final);
}


function onGraphScroll(evt, delta) {
    GexfJS.totalScroll += delta;
    if (Math.abs(GexfJS.totalScroll) >= 1) {
        if (GexfJS.totalScroll < 0) {
            if (GexfJS.params.zoomLevel > GexfJS.minZoom) {
                GexfJS.params.zoomLevel--;
                var _el = $(this),
                    _off = $(this).offset(),
                    _deltaX = evt.pageX - _el.width() / 2 - _off.left,
                    _deltaY = evt.pageY - _el.height() / 2 - _off.top;
                GexfJS.params.centreX -= ( Math.SQRT2 - 1 ) * _deltaX / GexfJS.echelleGenerale;
                GexfJS.params.centreY -= ( Math.SQRT2 - 1 ) * _deltaY / GexfJS.echelleGenerale;
                $("#zoomSlider").slider("value",GexfJS.params.zoomLevel);
            }
        } else {
            if (GexfJS.params.zoomLevel < GexfJS.maxZoom) {
                GexfJS.params.zoomLevel++;
                GexfJS.echelleGenerale = Math.pow( Math.SQRT2, GexfJS.params.zoomLevel );
                var _el = $(this),
                    _off = $(this).offset(),
                    _deltaX = evt.pageX - _el.width() / 2 - _off.left,
                    _deltaY = evt.pageY - _el.height() / 2 - _off.top;
                GexfJS.params.centreX += ( Math.SQRT2 - 1 ) * _deltaX / GexfJS.echelleGenerale;
                GexfJS.params.centreY += ( Math.SQRT2 - 1 ) * _deltaY / GexfJS.echelleGenerale;
                $("#zoomSlider").slider("value",GexfJS.params.zoomLevel);
            }
        }
        GexfJS.totalScroll = 0;
    }
}

function initializeMap(data) {
    clearInterval(GexfJS.timeRefresh);
    GexfJS.oldParams = {};
    GexfJS.ctxGraphe.clearRect(0, 0, GexfJS.graphZone.width, GexfJS.graphZone.height);
    $("#zoomSlider").slider({
        orientation: "vertical",
        value: GexfJS.params.zoomLevel,
        min: GexfJS.minZoom,
        max: GexfJS.maxZoom,
        range: "min",
        step: 1,
        slide: function( event, ui ) {
            GexfJS.params.zoomLevel = ui.value;
        }
    });
    $("#overviewzone").css({
        width : GexfJS.overviewWidth + "px",
        height : GexfJS.overviewHeight + "px"
    });
    $("#overview").attr({
        width : GexfJS.overviewWidth,
        height : GexfJS.overviewHeight
    });
    GexfJS.timeRefresh = setInterval(traceMap,60);
    GexfJS.graph = null;
    if (typeof data === "undefined"){
        loadGraph();
    }
    else {
        createGraph(data);
    }
}

//given xml data structure
function createGraph(data){

        var _s = new Date();
        var _m = $(data).find("meta");
        if (_m.length > 0){
            var _org_map_xml =  _m.children().filter("org_map");
            if (_org_map_xml.length > 0){
                _org_map= $.parseJSON(_org_map_xml.contents()[0].data.replace("<![CDATA[", "").replace("]]>", ""));
            }
            var _contig_map_xml =  _m.children().filter("contig_map");
            if (_contig_map_xml.length > 0){
                _contig_map= $.parseJSON(_contig_map_xml.contents()[0].data.replace("<![CDATA[", "").replace("]]>", ""));
            }
            var _edge_map_xml =  _m.children().filter("edge_map");
            if (_edge_map_xml.length > 0){
                _edge_map= $.parseJSON(_edge_map_xml.contents()[0].data.replace("<![CDATA[", "").replace("]]>", ""));
            }
        }
        var _g = $(data).find("graph"),
            _nodes = _g.children().filter("nodes").children(),
            _edges = _g.children().filter("edges").children();
        _node_attr=_g.children().filter("attributes").filter(".node").children();
        _edge_attr=_g.children().filter("attributes").filter(".edge").children();
        GexfJS._node_attr={};
        GexfJS._edge_attr={};
        GexfJS._node_attr_value={};
        GexfJS._edge_attr_value={};
        $(_node_attr).each(function() {
            var n_attr =$(this);
            _id=n_attr.attr("id");
            _value=n_attr.attr("title");
            GexfJS._node_attr[_id]=_value;
            GexfJS._node_attr_value[_value]=_id;
        });
        GexfJS.path_highlights={};
        $(_edge_attr).each(function() {
            var n_attr =$(this);
            _id=n_attr.attr("id");
            _value=n_attr.attr("title");
            GexfJS._edge_attr[_id]=_value;
            GexfJS._edge_attr_value[_value]=_id;
            GexfJS.path_highlights[_id]={};
        });
        GexfJS._start_color = new Color(229, 227, 0);//yellow
        GexfJS._end_color = new Color(255, 0, 40); //red
        if (GexfJS.params.colorNodeAttr in GexfJS._node_attr_value){
            GexfJS.params.colorNodeAttr = GexfJS._node_attr_value[GexfJS.params.colorNodeAttr];
        }
        else if ("weight" in GexfJS._node_attr_value){
            GexfJS.params.colorNodeAttr = GexfJS._node_attr_value["weight"];
        }
        else if ("diversity" in GexfJS._node_attr_value){
            GexfJS.params.colorNodeAttr = GexfJS._node_attr_value["diversity"];
        }
        else{
            GexfJS.params.colorNodeAttr = null;
        } 
        if (GexfJS.params.pathAttr in GexfJS._edge_attr_value){
            GexfJS.params.pathAttr = GexfJS._edge_attr_value[GexfJS.params.pathAttr];
        }
        else if("replicons" in GexfJS._edge_attr_value){
            GexfJS.params.pathAttr = GexfJS._edge_attr_value["replicons"];
        }
        else if("sequences" in GexfJS._edge_attr_value){
            GexfJS.params.pathAttr = GexfJS._edge_attr_value["sequences"];
        }
        GexfJS.graph = {
            directed : ( _g.attr("defaultedgetype") == "directed" ),
            source : data,
            nodeList : [],
            nodeIndexById : [],
            nodeIndexByLabel : [],
            edgeList : [],
    edgeLookup : {}
        }
        var _xmin = 1e9, _xmax = -1e9, _ymin = 1e9, _ymax = -1e9; _marge = 30;
        $(_nodes).each(function() {
            var _n = $(this),
            _pos = _n.find("viz\\:position,position"),
            _x = parseFloat(_pos.attr("x") || 0),
            _y = parseFloat(_pos.attr("y") || 0);
            if (isNaN(_x)) _x = 0;
            if (isNaN(_y)) _y = 0;
            _xmin = Math.min(_x, _xmin);
            _xmax = Math.max(_x, _xmax);
            _ymin = Math.min(_y, _ymin);
            _ymax = Math.max(_y, _ymax);
        });
        if (_xmin > _xmax) { _xmin = -1; _xmax = 1; _ymin = -1; _ymax = 1; }
        var _spanX = Math.max(1e-6, _xmax - _xmin);
        var _spanY = Math.max(1e-6, _ymax - _ymin);
        var _echelle = Math.min( ( GexfJS.baseWidth - _marge ) / _spanX , ( GexfJS.baseHeight - _marge ) / _spanY );
        var _deltax = ( GexfJS.baseWidth - _echelle * ( _xmin + _xmax ) ) / 2;
        var _deltay = ( GexfJS.baseHeight + _echelle * ( _ymin + _ymax ) ) / 2;
        
        GexfJS.ctxMini.clearRect(0, 0, GexfJS.overviewWidth, GexfJS.overviewHeight);
        
        $(_nodes).each( function() {
            var _n = $(this),
                _id = _n.attr("id"),
                _label = _n.attr("label") || _id,
                _d = {
                    id: _id,
                    label: _label
                },
                _pos = _n.find("viz\\:position,position"),
                _x = parseFloat(_pos.attr("x") || 0),
                _y = parseFloat(_pos.attr("y") || 0),
                _size = parseFloat(_n.find("viz\\:size,size").attr("value") || 10),
                _col = _n.find("viz\\:color,color"),
                _r = _col.attr("r") || "153",
                _g = _col.attr("g") || "153",
                _b = _col.attr("b") || "153",
                _attr = _n.find("attvalue");
                if (isNaN(_x)) _x = 0;
                if (isNaN(_y)) _y = 0;
                if (isNaN(_size) || _size <= 0) _size = 10;
                _self=this;
                if(GexfJS.params.colorNodeAttr != null){
                    $(_attr).each( function(i,_f) {
                        if(_f.getAttribute("for")==GexfJS.params.colorNodeAttr){
                            var weight = parseFloat(_f.getAttribute("value"));
                            var weight2 = weight *100;
                            _r = String(Interpolate(GexfJS._start_color.getColors().r, GexfJS._end_color.getColors().r, 100, weight2));
                            _g = String(Interpolate(GexfJS._start_color.getColors().g, GexfJS._end_color.getColors().g, 100, weight2));
                            _b = String(Interpolate(GexfJS._start_color.getColors().b, GexfJS._end_color.getColors().b, 100, weight2));
                        }
                    });
                }
                
            _d.coords = {
                base : {
                    x : _deltax + _echelle * _x,
                    y : _deltay - _echelle * _y,
                    r : _echelle * _size
                }
            }
            _d.color = {
                rgb : {
                    r : _r,
                    g : _g,
                    b : _b
                },
                base : "rgba(" + _r + "," + _g + "," + _b + ",.78)",
                gris : "rgba(" + _r + "," + _g + "," + _b + ",.22)"
            }
            _d.attributes = [];
            $(_attr).each(function() {
                var _a = $(this),
                    _for = _a.attr("for");
                _d.attributes[ _for ? _for : 'attribute_' + _a.attr("id") ] = _a.attr("value");
            });
            _d.genomes = {};
            _d.sequences = {};
            _d.blocks = {};
            _d.nativeBlock = "";
            _d.effLayoutBlock = "";
            _d.genomeConservationPct = 100.0;
            _d.featureIds = [];
            _d.featureIdsLower = [];
            _d.featureMap = null;
            var blockAttrId = GexfJS._node_attr_value["block"] || GexfJS._node_attr_value["block_id"] || GexfJS._node_attr_value["block_name"];
            var nodeBlockRaw = "";
            if (typeof blockAttrId !== "undefined" && _d.attributes[blockAttrId]) {
                nodeBlockRaw = String(_d.attributes[blockAttrId]).replace(/"/g, '');
                var bParts = nodeBlockRaw.split(",");
                _d.nativeBlock = $.trim(bParts[0] || "");
                for (var bIdx = 0; bIdx < bParts.length; bIdx++) {
                    var bTrim = $.trim(bParts[bIdx]);
                    if (bTrim) _d.blocks[bTrim] = true;
                }
            }
            var featAttrId = GexfJS._node_attr_value["features"];
            if (typeof featAttrId !== "undefined" && _d.attributes[featAttrId]) {
                try {
                    var rawFeatJson = String(_d.attributes[featAttrId]).replace(/""/g, '"');
                    var fMap = JSON.parse(rawFeatJson);
                    _d.featureMap = fMap;
                    for (var gid in fMap) {
                        if (gid === "info") continue;
                        _d.genomes[gid] = true;
                        var cMap = fMap[gid];
                        if (cMap && typeof cMap === "object") {
                            for (var sid in cMap) {
                                _d.sequences[sid] = true;
                                var fArr = cMap[sid];
                                if ($.isArray(fArr)) {
                                    for (var fIdx = 0; fIdx < fArr.length; fIdx++) {
                                        var fClean = String(fArr[fIdx]).replace(/"/g, '');
                                        if (fClean) {
                                            _d.featureIds.push(fClean);
                                            _d.featureIdsLower.push(fClean.toLowerCase());
                                        }
                                    }
                                }
                            }
                        }
                    }
                } catch (e) {}
            }
            var famAttrId = GexfJS._node_attr_value["family"] || GexfJS._node_attr_value["pgfam_id"] || GexfJS._node_attr_value["figfam_id"];
            var funcAttrId = GexfJS._node_attr_value["function"] || GexfJS._node_attr_value["product"];
            var famStr = (typeof famAttrId !== "undefined" && _d.attributes[famAttrId]) ? String(_d.attributes[famAttrId]).replace(/"/g, '') : "";
            var funcStr = (typeof funcAttrId !== "undefined" && _d.attributes[funcAttrId]) ? String(_d.attributes[funcAttrId]).replace(/"/g, '') : "";
            _d.searchMeta = {
                label: String(_label || ""),
                labelLower: String(_label || "").toLowerCase(),
                id: String(_id || ""),
                idLower: String(_id || "").toLowerCase(),
                family: famStr,
                familyLower: famStr.toLowerCase(),
                func: funcStr,
                funcLower: funcStr.toLowerCase(),
                block: nodeBlockRaw,
                blockLower: nodeBlockRaw.toLowerCase(),
                genomeCount: Object.keys(_d.genomes).length,
                featureCount: _d.featureIds.length
            };
            GexfJS.graph.nodeIndexById.push(_id);
            GexfJS.graph.nodeIndexByLabel.push(_label.toLowerCase());
            GexfJS.graph.nodeList.push(_d);
            GexfJS.ctxMini.fillStyle = _d.color.base;
            GexfJS.ctxMini.beginPath();
            GexfJS.ctxMini.arc( _d.coords.base.x * GexfJS.overviewScale , _d.coords.base.y * GexfJS.overviewScale , _d.coords.base.r * GexfJS.overviewScale + 1 , 0 , Math.PI*2 , true );
            GexfJS.ctxMini.closePath();
            GexfJS.ctxMini.fill();
        });
        //used in combination with pathAttr, path_highlights links the replicon id to edges
        var counter =0;
        $(_edges).each(function() {
            var pathList=[];
            var _edgeGenomes = {};
            var _edgeSequences = {};
            var _edgeBlocks = {};
            var _edgeAttrs = {};
            var _e = $(this),
                _sid = _e.attr("source"),
                _six = GexfJS.graph.nodeIndexById.indexOf(_sid);
                _tid = _e.attr("target"),
                _tix = GexfJS.graph.nodeIndexById.indexOf(_tid);
                _w = _e.find('attvalue[for="weight"]').attr('value') || _e.attr('weight');
                _col = _e.find("viz\\:color,color");
                _eid = _e.attr("id");
                //for some reason layout sometimes leaves off edge id
                //if(typeof _eid === "undefined"){
                    _eid = String(counter);
                    _e.attr("id", String(counter));
                //}
                counter+=1;

            $.each( GexfJS._edge_attr_value, function(k, cur_attr){
                _pattr=_e.find('attvalue[for="'+cur_attr+'"]').attr('value');
                if (typeof _pattr !== "undefined" && _pattr !== null) {
                    _edgeAttrs[cur_attr] = _pattr;
                }
                var isBlockAttr = (k === "block" || k === "block_id" || k === "block_name");
                _p = ( _pattr ? (isBlockAttr ? _pattr.split(",") : _pattr.split(/[ ,]+/)) : _e.attr("path"));
                
                var clean_p = []; // Create a new array for the cleaned path IDs

                if (_p) { // Ensure _p is not null or undefined
                    $(_p).each(function(i, _path) {
                        var clean_path = $.trim(String(_path)).replace(/"/g, '');
                        if (!clean_path) return;
                        clean_p.push(clean_path); // Add the cleaned ID to our new array

                        if (!(clean_path in GexfJS.path_highlights[cur_attr])){
                            GexfJS.path_highlights[cur_attr][clean_path]={}
                        }
                        GexfJS.path_highlights[cur_attr][clean_path][_eid] = true;
                        if (k === "genomes") {
                            _edgeGenomes[clean_path] = true;
                        } else if (k === "sequences") {
                            _edgeSequences[clean_path] = true;
                        } else if (isBlockAttr) {
                            _edgeBlocks[clean_path] = true;
                            if (GexfJS.graph.nodeList[_six] && GexfJS.graph.nodeList[_six].blocks) {
                                GexfJS.graph.nodeList[_six].blocks[clean_path] = true;
                            }
                            if (GexfJS.graph.nodeList[_tix] && GexfJS.graph.nodeList[_tix].blocks) {
                                GexfJS.graph.nodeList[_tix].blocks[clean_path] = true;
                            }
                        }
                    });
                }

                // If this is the main path attribute, store the CLEAN array.
                if(cur_attr == GexfJS.params.pathAttr){
                    pathList = clean_p;
                }
            });

            if (_col.length) {
                var _r = _col.attr("r"),
                    _g = _col.attr("g"),
                    _b = _col.attr("b");
            } else {
                var _scol = GexfJS.graph.nodeList[_six].color.rgb;
                if (GexfJS.graph.directed) {
                    var _r = _scol.r,
                        _g = _scol.g,
                        _b = _scol.b;
                } else {
                    var _tcol = GexfJS.graph.nodeList[_tix].color.rgb,
                        _r = Math.floor( .5 * _scol.r + .5 * _tcol.r ),
                        _g = Math.floor( .5 * _scol.g + .5 * _tcol.g ),
                        _b = Math.floor( .5 * _scol.b + .5 * _tcol.b );
                }
            }
            var _minEW = (typeof GexfJS.params.minEdgeWidth === "number" && !isNaN(GexfJS.params.minEdgeWidth)) ? GexfJS.params.minEdgeWidth : 1;
            var _maxEW = (typeof GexfJS.params.maxEdgeWidth === "number" && !isNaN(GexfJS.params.maxEdgeWidth)) ? GexfJS.params.maxEdgeWidth : 1;
            var _hasFwdDir = Boolean(GexfJS.graph.directed);
            var _hasRevDir = false;
            var _ftAttrId = GexfJS._edge_attr_value && GexfJS._edge_attr_value["flow_targets"];
            if (typeof _ftAttrId !== "undefined" && _edgeAttrs[_ftAttrId]) {
                var _ftParts = String(_edgeAttrs[_ftAttrId]).split(",");
                var _ftSet = {};
                for (var _fti = 0; _fti < _ftParts.length; _fti++) {
                    var _ftClean = $.trim(_ftParts[_fti]).replace(/"/g, '');
                    if (_ftClean) _ftSet[_ftClean] = true;
                }
                _hasFwdDir = Boolean(_ftSet[String(_tid)]);
                _hasRevDir = Boolean(_ftSet[String(_sid)]);
            }
            GexfJS.graph.edgeList.push({
                source : _six,
                target : _tix,
                width : Math.max( _minEW, Math.min( _maxEW, ( _w || 1 ) ) ) * _echelle,
                weight : parseFloat(_w || 0),
                rgb : { r : _r, g : _g, b : _b },
                color : "rgba(" + _r + "," + _g + "," + _b + ",.7)",
                path : pathList,
                genomes : _edgeGenomes,
                sequences : _edgeSequences,
                blocks : _edgeBlocks,
                attributes : _edgeAttrs,
                hasForwardDir : _hasFwdDir,
                hasReverseDir : _hasRevDir,
                isCrossReplicon : false,
                id : _eid
            });
            GexfJS.graph.edgeLookup[_eid]=GexfJS.graph.edgeList[GexfJS.graph.edgeList.length-1];
        });

        // Precompute effective home replicon block per node and flag cross-replicon edges (Cmd/Ctrl+Click on #edgesButton)
        (function() {
            var nList = GexfJS.graph.nodeList;
            var eList = GexfJS.graph.edgeList;
            var majorBlocks = {};
            for (var ni = 0; ni < nList.length; ni++) {
                var nb = nList[ni].nativeBlock || "";
                if (nb.indexOf("Block_") === 0) {
                    majorBlocks[nb] = true;
                    nList[ni].effLayoutBlock = nb;
                } else {
                    nList[ni].effLayoutBlock = "";
                }
            }
            var crossCount = 0;
            if (Object.keys(majorBlocks).length >= 2) {
                var nonMajorAdj = {};
                var majorTouch = {};
                for (var ei = 0; ei < eList.length; ei++) {
                    var eo = eList[ei];
                    var sIdx = eo.source;
                    var tIdx = eo.target;
                    if (sIdx < 0 || tIdx < 0 || !nList[sIdx] || !nList[tIdx]) continue;
                    var sMaj = (nList[sIdx].effLayoutBlock.indexOf("Block_") === 0);
                    var tMaj = (nList[tIdx].effLayoutBlock.indexOf("Block_") === 0);
                    if (!sMaj && !tMaj) {
                        if (!nonMajorAdj[sIdx]) nonMajorAdj[sIdx] = [];
                        if (!nonMajorAdj[tIdx]) nonMajorAdj[tIdx] = [];
                        nonMajorAdj[sIdx].push(tIdx);
                        nonMajorAdj[tIdx].push(sIdx);
                    } else if (!sMaj && tMaj) {
                        if (!majorTouch[sIdx]) majorTouch[sIdx] = [];
                        majorTouch[sIdx].push(tIdx);
                    } else if (sMaj && !tMaj) {
                        if (!majorTouch[tIdx]) majorTouch[tIdx] = [];
                        majorTouch[tIdx].push(sIdx);
                    }
                }
                var visitedNonMaj = {};
                for (var idx0 = 0; idx0 < nList.length; idx0++) {
                    if (nList[idx0].effLayoutBlock || visitedNonMaj[idx0]) continue;
                    var comp = [idx0];
                    visitedNonMaj[idx0] = true;
                    for (var qi = 0; qi < comp.length; qi++) {
                        var cur = comp[qi];
                        var nbrs = nonMajorAdj[cur];
                        if (nbrs) {
                            for (var k = 0; k < nbrs.length; k++) {
                                var nxt = nbrs[k];
                                if (!visitedNonMaj[nxt]) {
                                    visitedNonMaj[nxt] = true;
                                    comp.push(nxt);
                                }
                            }
                        }
                    }
                    var distSumByBlock = {};
                    var cntByBlock = {};
                    for (var ci = 0; ci < comp.length; ci++) {
                        var uIdx = comp[ci];
                        var touches = majorTouch[uIdx];
                        if (!touches) continue;
                        var ux = nList[uIdx].coords.base.x;
                        var uy = nList[uIdx].coords.base.y;
                        for (var ti = 0; ti < touches.length; ti++) {
                            var vIdx = touches[ti];
                            var bName = nList[vIdx].effLayoutBlock;
                            var dx = ux - nList[vIdx].coords.base.x;
                            var dy = uy - nList[vIdx].coords.base.y;
                            var d = Math.sqrt(dx * dx + dy * dy);
                            distSumByBlock[bName] = (distSumByBlock[bName] || 0) + d;
                            cntByBlock[bName] = (cntByBlock[bName] || 0) + 1;
                        }
                    }
                    var bestBlock = "";
                    var bestMeanDist = Infinity;
                    var bestCnt = -1;
                    for (var candB in cntByBlock) {
                        var cCnt = cntByBlock[candB];
                        var meanD = distSumByBlock[candB] / cCnt;
                        if (meanD < bestMeanDist - 1e-6 || (Math.abs(meanD - bestMeanDist) <= 1e-6 && (cCnt > bestCnt || (cCnt === bestCnt && candB < bestBlock)))) {
                            bestMeanDist = meanD;
                            bestCnt = cCnt;
                            bestBlock = candB;
                        }
                    }
                    if (bestBlock) {
                        for (var cj = 0; cj < comp.length; cj++) {
                            nList[comp[cj]].effLayoutBlock = bestBlock;
                        }
                    }
                }
                for (var ej = 0; ej < eList.length; ej++) {
                    var edgeObj = eList[ej];
                    var ebS = (nList[edgeObj.source] && nList[edgeObj.source].effLayoutBlock) || "";
                    var ebT = (nList[edgeObj.target] && nList[edgeObj.target].effLayoutBlock) || "";
                    if (ebS && ebT && ebS !== ebT) {
                        edgeObj.isCrossReplicon = true;
                        crossCount++;
                    }
                }
            }
            GexfJS.hasCrossRepliconEdges = (crossCount > 0);

            // 4-stop Core Conservation Heatmap (Grey -> Yellow -> Orange -> Red) across Nodes, Edges, and Overview Minimap
            var conservationRampRgb = function(tVal, isSingleton) {
                if (isSingleton) {
                    return { r: 124, g: 131, b: 142, tier: 0, score: 0 };
                }
                var t = Math.max(0, Math.min(1, isNaN(tVal) ? 0 : tVal));
                var cr, cg, cb;
                if (t <= 0.5) {
                    var u1 = t * 2.0;
                    cr = Math.round(230 + (255 - 230) * u1);
                    cg = Math.round(192 + (124 - 192) * u1);
                    cb = 0;
                } else {
                    var u2 = (t - 0.5) * 2.0;
                    cr = Math.round(255 + (238 - 255) * u2);
                    cg = Math.round(124 + (14 - 124) * u2);
                    cb = Math.round(38 * u2);
                }
                return { r: cr, g: cg, b: cb, tier: (t >= 0.65 ? 2 : 1), score: t };
            };

            var allGenMap = {};
            for (var gni = 0; gni < nList.length; gni++) {
                var ngObj = nList[gni].genomes || {};
                for (var gk in ngObj) { allGenMap[gk] = true; }
            }
            for (var gei = 0; gei < eList.length; gei++) {
                var egObj = eList[gei].genomes || {};
                for (var egk in egObj) { allGenMap[egk] = true; }
            }
            var totalGenCount = Object.keys(allGenMap).length;
            if (totalGenCount >= 1) {
                for (var pni = 0; pni < nList.length; pni++) {
                    var pNode = nList[pni];
                    var pgc = (pNode.searchMeta && typeof pNode.searchMeta.genomeCount === "number") ? pNode.searchMeta.genomeCount : Object.keys(pNode.genomes || {}).length;
                    pNode.genomeConservationPct = (pgc / totalGenCount) * 100.0;
                }
            }

            if (GexfJS.params.colorNodeAttr != null && totalGenCount >= 1) {
                var cAttrKey = GexfJS.params.colorNodeAttr;
                var minSharedDiv = Infinity;
                var maxSharedDiv = -Infinity;
                for (var sni = 0; sni < nList.length; sni++) {
                    var sn = nList[sni];
                    var sgc = (sn.searchMeta && typeof sn.searchMeta.genomeCount === "number") ? sn.searchMeta.genomeCount : Object.keys(sn.genomes || {}).length;
                    if (totalGenCount >= 2 && sgc <= 1) continue;
                    var rawDv = parseFloat(sn.attributes && sn.attributes[cAttrKey]);
                    if (!isNaN(rawDv)) {
                        if (rawDv < minSharedDiv) minSharedDiv = rawDv;
                        if (rawDv > maxSharedDiv) maxSharedDiv = rawDv;
                    }
                }
                var hasDivSpread = (maxSharedDiv > minSharedDiv + 1e-6);

                for (var cni = 0; cni < nList.length; cni++) {
                    var cn = nList[cni];
                    var ngc = (cn.searchMeta && typeof cn.searchMeta.genomeCount === "number") ? cn.searchMeta.genomeCount : Object.keys(cn.genomes || {}).length;
                    var isNodeSing = (totalGenCount >= 2 && ngc <= 1);
                    var nScore = 1.0;
                    if (!isNodeSing && totalGenCount >= 2) {
                        var ndv = parseFloat(cn.attributes && cn.attributes[cAttrKey]);
                        if (hasDivSpread && !isNaN(ndv)) {
                            nScore = (ndv - minSharedDiv) / (maxSharedDiv - minSharedDiv);
                        } else {
                            nScore = (totalGenCount === 2) ? 1.0 : ((ngc - 2) / Math.max(1, totalGenCount - 2));
                        }
                    }
                    var nc = conservationRampRgb(nScore, isNodeSing);
                    cn.conservationTier = nc.tier;
                    cn.conservationScore = nc.score;
                    var nBaseAlpha = isNodeSing ? ".74" : ".92";
                    cn.color = {
                        rgb: { r: String(nc.r), g: String(nc.g), b: String(nc.b) },
                        base: "rgba(" + nc.r + "," + nc.g + "," + nc.b + "," + nBaseAlpha + ")",
                        gris: "rgba(" + nc.r + "," + nc.g + "," + nc.b + ",.25)"
                    };
                }

                for (var cei = 0; cei < eList.length; cei++) {
                    var ce = eList[cei];
                    var egc = ce.genomes ? Object.keys(ce.genomes).length : 0;
                    var isEdgeSing = false;
                    var eScore = 1.0;
                    if (totalGenCount >= 2) {
                        if (egc > 0) {
                            isEdgeSing = (egc <= 1);
                            if (!isEdgeSing) {
                                eScore = (totalGenCount === 2) ? 1.0 : ((egc - 2) / Math.max(1, totalGenCount - 2));
                            }
                        } else {
                            var ewFrac = (typeof ce.weight === "number" && !isNaN(ce.weight)) ? ce.weight : 0;
                            isEdgeSing = (ewFrac <= (1.0 / totalGenCount) + 1e-4);
                            if (!isEdgeSing) {
                                var twoFrac = Math.min(0.999, 2.0 / totalGenCount);
                                eScore = (totalGenCount === 2) ? 1.0 : ((ewFrac - twoFrac) / Math.max(1e-6, 1.0 - twoFrac));
                            }
                        }
                    }
                    var ec = conservationRampRgb(eScore, isEdgeSing);
                    ce.rgb = { r: ec.r, g: ec.g, b: ec.b };
                    ce.isSingletonConservation = isEdgeSing;
                    ce.conservationTier = ec.tier;
                    ce.conservationScore = ec.score;
                    var eAlpha = isEdgeSing ? 0.26 : (0.64 + 0.26 * ec.score);
                    ce.color = "rgba(" + ec.r + "," + ec.g + "," + ec.b + "," + eAlpha.toFixed(2) + ")";
                }

                // Re-render Overview Minimap layered by conservation tier (grey singletons -> yellow/orange -> red core)
                GexfJS.ctxMini.clearRect(0, 0, GexfJS.overviewWidth, GexfJS.overviewHeight);
                for (var tierPass = 0; tierPass <= 2; tierPass++) {
                    for (var mni = 0; mni < nList.length; mni++) {
                        var mn = nList[mni];
                        if ((mn.conservationTier || 0) !== tierPass) continue;
                        GexfJS.ctxMini.fillStyle = (tierPass === 0) ? "rgba(153,158,166,0.52)" : mn.color.base;
                        GexfJS.ctxMini.beginPath();
                        GexfJS.ctxMini.arc(
                            mn.coords.base.x * GexfJS.overviewScale,
                            mn.coords.base.y * GexfJS.overviewScale,
                            mn.coords.base.r * GexfJS.overviewScale + (tierPass === 2 ? 1.25 : 0.9),
                            0,
                            Math.PI * 2,
                            true
                        );
                        GexfJS.ctxMini.closePath();
                        GexfJS.ctxMini.fill();
                    }
                }
            }
        })();
        
        GexfJS.imageMini = GexfJS.ctxMini.getImageData(0, 0, GexfJS.overviewWidth, GexfJS.overviewHeight);
        var xmlString = (new XMLSerializer()).serializeToString(data);
        GexfJS.textFileUrl = null;
        makeTextDownload(xmlString);
        var downloadLink='<a href='+GexfJS.textFileUrl+' download="pg_graph.gexf">Save Gexf</a>';
        $("#maintitle").html("<h1>"+downloadLink+"</h1>");
    
    //changeNiveau(0);
    }

function loadGraph() {
    
    $.ajax({
        url: ( document.location.hash.length > 1 ? document.location.hash.substr(1) : GexfJS.params.graphFile ),
        dataType: "xml",
	accepts: "application/xml",
        success: function(data) {
            createGraph(data);
        }
    });
}

function getNodeFromPos( _coords ) {
    var _specMap = (GexfJS.params && GexfJS.params.specialtyNodeMarkers) ? GexfJS.params.specialtyNodeMarkers : null;
    if (_specMap && !jQuery.isEmptyObject(_specMap)) {
        for (var s = GexfJS.graph.nodeList.length - 1; s >= 0; s--) {
            var _sd = GexfJS.graph.nodeList[s];
            if (_sd.visible && _sd.withinFrame && _specMap[_sd.id]) {
                var _sc = _sd.coords.actual;
                var _sr = Math.sqrt( Math.pow( _sc.x - _coords.x , 2) + Math.pow( _sc.y - _coords.y , 2 ) );
                if ( _sr < Math.max(_sc.r, 6.8) ) {
                    return s;
                }
            }
        }
    }
    var bestIdx = -1;
    var bestDist = Infinity;
    for (var i = GexfJS.graph.nodeList.length - 1; i >= 0; i--) {
        var _d = GexfJS.graph.nodeList[i];
        if (_d.visible && _d.withinFrame) {
            var _c = _d.coords.actual;
            var _r = Math.sqrt( Math.pow( _c.x - _coords.x , 2) + Math.pow( _c.y - _coords.y , 2 ) );
            if ( _c.r >= 2.6 ) {
                if ( _r < _c.r ) {
                    return i;
                }
            } else if ( _r < 2.6 && _r < bestDist ) {
                bestDist = _r;
                bestIdx = i;
            }
        }
    }
    return bestIdx;
}

function calcCoord(x, y, coord) {
    var _r = Math.sqrt( Math.pow( coord.x - x , 2 ) + Math.pow( coord.y - y , 2 ) );
    if ( _r < GexfJS.lensRadius ) {
        var _cos = ( coord.x - x ) / _r;
        var _sin = ( coord.y - y ) / _r;
        var _newr = GexfJS.lensRadius * Math.pow( _r / GexfJS.lensRadius, GexfJS.lensGamma );
        var _coeff = ( GexfJS.lensGamma * Math.pow( ( _r + 1 ) / GexfJS.lensRadius, GexfJS.lensGamma - 1 ) );
        return {
            "x" : x + _newr * _cos,
            "y" : y + _newr * _sin,
            "r" : _coeff * coord.r
        }
    }
    else {
        return coord;
    }
}

function traceArc(contexte, source, target) {
    contexte.beginPath();
    contexte.moveTo(source.x, source.y);
    if (GexfJS.params.curvedEdges) {
        if ( ( source.x == target.x ) && ( source.y == target.y ) ) {
            var x3 = source.x + 2.8 * source.r;
            var y3 = source.y - source.r;
            var x4 = source.x;
            var y4 = source.y + 2.8 * source.r;
            contexte.bezierCurveTo(x3,y3,x4,y4,source.x + 1,source.y);
        } else {
            var x3 = .3 * target.y - .3 * source.y + .8 * source.x + .2 * target.x;
            var y3 = .8 * source.y + .2 * target.y - .3 * target.x + .3 * source.x;
            var x4 = .3 * target.y - .3 * source.y + .2 * source.x + .8 * target.x;
            var y4 = .2 * source.y + .8 * target.y - .3 * target.x + .3 * source.x;
            contexte.bezierCurveTo(x3,y3,x4,y4,target.x,target.y);
        }
    } else {
        contexte.lineTo(target.x,target.y);
    }
    contexte.stroke();
}

function hexToRgbaStr(hex, alpha) {
    if (!hex || typeof hex !== "string") return null;
    var h = hex.replace("#", "").trim();
    if (h.length === 3) {
        h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    }
    if (h.length !== 6) return hex;
    var r = parseInt(h.substring(0, 2), 16),
        g = parseInt(h.substring(2, 4), 16),
        b = parseInt(h.substring(4, 6), 16);
    if (isNaN(r) || isNaN(g) || isNaN(b)) return hex;
    return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
}

function maskColorStr(colStr, alpha) {
    if (!colStr || typeof colStr !== "string") return "rgba(180,180,180," + alpha + ")";
    var s = colStr.trim();
    if (s.charAt(0) === "#") {
        var fromHex = hexToRgbaStr(s, alpha);
        if (fromHex && fromHex.indexOf("rgba(") === 0) return fromHex;
    }
    var m = s.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (m) {
        return "rgba(" + m[1] + "," + m[2] + "," + m[3] + "," + alpha + ")";
    }
    return s;
}

function isLightHexColor(hex) {
    if (!hex || typeof hex !== "string") return false;
    var h = hex.replace("#", "").trim();
    if (h.length === 3) {
        h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    }
    if (h.length !== 6) return false;
    var r = parseInt(h.substring(0, 2), 16),
        g = parseInt(h.substring(2, 4), 16),
        b = parseInt(h.substring(4, 6), 16);
    if (isNaN(r) || isNaN(g) || isNaN(b)) return false;
    return (0.299 * r + 0.587 * g + 0.114 * b) > 150;
}

function traceMap() {
    updateWorkspaceBounds();
    if (!GexfJS.graph) {
        return;
    }
    var _identical = GexfJS.areParamsIdentical;
    var _trackMouseForTool = Boolean(GexfJS.params.useLens || (GexfJS.params.boxSelectMode && (GexfJS.params.selectTool === "brush" || GexfJS.params.selectTool === "strand")));
    GexfJS.params.mousePosition = ( _trackMouseForTool ? ( GexfJS.mousePosition ? ( GexfJS.mousePosition.x + "," + GexfJS.mousePosition.y ) : "out" ) : null );
    for (var i in GexfJS.params) {
        _identical = _identical && ( GexfJS.params[i] == GexfJS.oldParams[i] );
    }
    if (_identical) {
        return;
    } else {
        for (var i in GexfJS.params) {
            GexfJS.oldParams[i] = GexfJS.params[i];
        }
    }
    
    GexfJS.echelleGenerale = Math.pow( Math.SQRT2, GexfJS.params.zoomLevel );
    GexfJS.decalageX = ( GexfJS.graphZone.width / 2 ) - ( GexfJS.params.centreX * GexfJS.echelleGenerale );
    GexfJS.decalageY = ( GexfJS.graphZone.height / 2 ) - ( GexfJS.params.centreY * GexfJS.echelleGenerale );
    
    var _sizeFactor = GexfJS.echelleGenerale * Math.pow(GexfJS.echelleGenerale, -.15),
        _edgeSizeFactor = _sizeFactor * GexfJS.params.edgeWidthFactor,
        _nodeSizeFactor = _sizeFactor * GexfJS.params.nodeSizeFactor,
        _textSizeFactor = 1;

    // Smooth bird's-eye semantic zoom factor: 0.0 when screen node radius >= 2.4px, smoothly ramping to 1.0 when <= 0.75px
    var getBirdseyeFactor = function(screenR) {
        if (screenR >= 2.4) return 0;
        if (screenR <= 0.75) return 1;
        var u = (2.4 - screenR) / 1.65;
        return u * u * (3 - 2 * u);
    };
    
    GexfJS.ctxGraphe.clearRect(0, 0, GexfJS.graphZone.width, GexfJS.graphZone.height);
    
    if (GexfJS.params.useLens && GexfJS.mousePosition) {
        GexfJS.ctxGraphe.fillStyle = "rgba(220,220,250,0.4)";
        GexfJS.ctxGraphe.beginPath();
        GexfJS.ctxGraphe.arc( GexfJS.mousePosition.x , GexfJS.mousePosition.y , GexfJS.lensRadius , 0 , Math.PI*2 , true );
        GexfJS.ctxGraphe.closePath();
        GexfJS.ctxGraphe.fill();
    }
    
    var _centralNode = ( ( GexfJS.params.activeNode != -1 ) ? GexfJS.params.activeNode : GexfJS.params.currentNode );
    var _hasGenomeFilter = GexfJS.params.activeGenomeFilter && !jQuery.isEmptyObject(GexfJS.params.activeGenomeFilter);
    var _hasContigFilter = GexfJS.params.activeContigFilter && !jQuery.isEmptyObject(GexfJS.params.activeContigFilter);
    var _hasBlockFilter = GexfJS.params.activeBlockFilter && !jQuery.isEmptyObject(GexfJS.params.activeBlockFilter);
    var _hasPinFilter = Boolean(GexfJS.params.activePinFilter && !jQuery.isEmptyObject(GexfJS.params.activePinFilter) && GexfJS.params.userPins);
    var _pinAllowedNodes = {};
    var _pinAllowedEdges = {};
    var _pinInducedNodeSets = [];
    if (_hasPinFilter) {
        var _anyValidPinFilter = false;
        for (var _fpName in GexfJS.params.activePinFilter) {
            var _fpObj = GexfJS.params.userPins[_fpName];
            if (!_fpObj || !_fpObj.elements) continue;
            _anyValidPinFilter = true;
            var _fpHasExplicitEdges = false;
            var _fpNodesThisPin = {};
            for (var _elK in _fpObj.elements) {
                if (_elK.indexOf("n_") === 0) {
                    var _pnid = _elK.substring(2);
                    _pinAllowedNodes[_pnid] = true;
                    _fpNodesThisPin[_pnid] = true;
                } else if (_elK.indexOf("e_") === 0) {
                    var _peid = _elK.substring(2);
                    _pinAllowedEdges[_peid] = true;
                    _fpHasExplicitEdges = true;
                    if (GexfJS.graph.edgeLookup && GexfJS.graph.edgeLookup[_peid]) {
                        var _peObj = GexfJS.graph.edgeLookup[_peid];
                        var _peS = GexfJS.graph.nodeList[_peObj.source];
                        var _peT = GexfJS.graph.nodeList[_peObj.target];
                        if (_peS) _pinAllowedNodes[_peS.id] = true;
                        if (_peT) _pinAllowedNodes[_peT.id] = true;
                    }
                }
            }
            if (!_fpHasExplicitEdges) {
                _pinInducedNodeSets.push(_fpNodesThisPin);
            }
        }
        if (!_anyValidPinFilter) _hasPinFilter = false;
    }
    var _isSubgraphLocusFilter = Boolean(GexfJS.params.focusLocusActive && GexfJS.params.locusFilterMode === 'subgraph');
    var _hasFocusedLocusNodeSet = Boolean(GexfJS.params.focusedLocusNodes && !jQuery.isEmptyObject(GexfJS.params.focusedLocusNodes));
    var _hasLocusFilter = Boolean(GexfJS.params.focusLocusActive && (_isSubgraphLocusFilter || (GexfJS.params.locusContigFilter && !jQuery.isEmptyObject(GexfJS.params.locusContigFilter))));
    var _minConsPct = (typeof GexfJS.params.minConservationPct === "number" && GexfJS.params.minConservationPct > 0) ? GexfJS.params.minConservationPct : 0;
    var _hasConservationFilter = (_minConsPct > 0);
    var _genomeGroupList = (Array.isArray(GexfJS.params.activeGenomeGroupFilter) && GexfJS.params.activeGenomeGroupFilter.length > 0)
        ? GexfJS.params.activeGenomeGroupFilter
        : null;
    var _hasGenomeGroupFilter = Boolean(_genomeGroupList);
    var _filterActive = Boolean(_hasGenomeFilter || _hasGenomeGroupFilter || _hasContigFilter || _hasBlockFilter || _hasPinFilter || _hasLocusFilter || _hasConservationFilter);
    
    for (var i in GexfJS.graph.nodeList) {
        var _d = GexfJS.graph.nodeList[i];
        _d.coords.actual = {
            x : GexfJS.echelleGenerale * _d.coords.base.x + GexfJS.decalageX,
            y : GexfJS.echelleGenerale * _d.coords.base.y + GexfJS.decalageY,
            r : _nodeSizeFactor * _d.coords.base.r 
        }
        _d.withinFrame = ( ( _d.coords.actual.x + _d.coords.actual.r > 0 ) && ( _d.coords.actual.x - _d.coords.actual.r < GexfJS.graphZone.width ) && ( _d.coords.actual.y + _d.coords.actual.r > 0) && (_d.coords.actual.y - _d.coords.actual.r < GexfJS.graphZone.height) );
        var _passesManual = true;
        if (_hasGenomeGroupFilter) {
            for (var _ggi = 0; _ggi < _genomeGroupList.length; _ggi++) {
                var _gGrp = _genomeGroupList[_ggi];
                var _grpHit = false;
                if (_d.genomes && _gGrp) {
                    for (var _ggid in _gGrp) {
                        if (_d.genomes[_ggid]) { _grpHit = true; break; }
                    }
                }
                if (!_grpHit) { _passesManual = false; break; }
            }
            if (!_passesManual && _hasContigFilter && _d.sequences) {
                for (var _fc0 in GexfJS.params.activeContigFilter) {
                    if (_d.sequences[_fc0]) { _passesManual = true; break; }
                }
            }
        } else if (_hasGenomeFilter || _hasContigFilter) {
            _passesManual = false;
            if (_hasGenomeFilter && _d.genomes) {
                for (var _fg in GexfJS.params.activeGenomeFilter) {
                    if (_d.genomes[_fg]) { _passesManual = true; break; }
                }
            }
            if (!_passesManual && _hasContigFilter && _d.sequences) {
                for (var _fc in GexfJS.params.activeContigFilter) {
                    if (_d.sequences[_fc]) { _passesManual = true; break; }
                }
            }
        }
        var _passesBlock = true;
        if (_hasBlockFilter) {
            _passesBlock = false;
            if (_d.blocks) {
                for (var _fb in GexfJS.params.activeBlockFilter) {
                    if (_d.blocks[_fb]) { _passesBlock = true; break; }
                }
            }
        }
        var _passesLocus = true;
        if (_hasLocusFilter) {
            var _inFocusedSet = _hasFocusedLocusNodeSet
                ? Boolean(GexfJS.params.focusedLocusNodes[_d.id])
                : Boolean((GexfJS.params.activeNodes && GexfJS.params.activeNodes[_d.id]) || (GexfJS.params.anchorNodes && GexfJS.params.anchorNodes[_d.id]));
            if (_inFocusedSet ||
                (GexfJS.params.locusSpotlightActive && GexfJS.params.locusNodeSpotlight && GexfJS.params.locusNodeSpotlight[_d.id])) {
                _passesLocus = true;
            } else if (_isSubgraphLocusFilter) {
                _passesLocus = false;
            } else {
                _passesLocus = false;
                if (_d.sequences) {
                    for (var _lc in GexfJS.params.locusContigFilter) {
                        if (_d.sequences[_lc]) { _passesLocus = true; break; }
                    }
                }
            }
        }
        var _passesPin = !_hasPinFilter || Boolean(_pinAllowedNodes[_d.id]);
        var _passesConservation = !_hasConservationFilter || (((typeof _d.genomeConservationPct === "number") ? _d.genomeConservationPct : 100.0) + 1e-6 >= _minConsPct);
        var _passesFilter = _passesManual && _passesBlock && _passesPin && _passesLocus && _passesConservation;
        _d.filteredOut = !_passesFilter;
        _d.visible = _passesFilter && ( GexfJS.params.currentNode == -1 || GexfJS.params.path_active || GexfJS.params.locusSpotlightActive || i == _centralNode || GexfJS.params.showEdges );
    }
    if (_centralNode != -1 && GexfJS.graph.nodeList[_centralNode] && GexfJS.graph.nodeList[_centralNode].filteredOut) {
        _centralNode = -1;
    }
    
    var _tagsMisEnValeur = [];
    
    if ( _centralNode != -1 ) {
        _tagsMisEnValeur = [ _centralNode ];
    }
    
    var hasActiveNodes = (GexfJS.params.activeNodes && !jQuery.isEmptyObject(GexfJS.params.activeNodes)) ||
                         (GexfJS.params.anchorNodes && !jQuery.isEmptyObject(GexfJS.params.anchorNodes));
    var hasSpecialtyMarkers = Boolean(GexfJS.params.specialtyNodeMarkers && !jQuery.isEmptyObject(GexfJS.params.specialtyNodeMarkers));
    var specFadeOnly = Boolean(hasSpecialtyMarkers && GexfJS.params.specialtyFadeActive !== false && !hasActiveNodes && !GexfJS.params.locusSpotlightActive);
    var _suppressSpecVisitFade = Boolean(GexfJS.params.specialtyLocusVisitActive && !GexfJS.params.activePhenomenon && GexfJS.params.specialtyFadeActive === false);
    var _forceEmptyFade = Boolean(GexfJS.params.forceFadeEmptyHighlight);
    var _isExplicitEdgeFade = Boolean((!_suppressSpecVisitFade && (GexfJS.params.path_active || hasActiveNodes || _forceEmptyFade)) || specFadeOnly);

    var _egoNeighborMode = ( _centralNode != -1 ) && ( !GexfJS.params.path_active && !GexfJS.params.locusSpotlightActive && !hasActiveNodes );
    var _displayEdges = ( GexfJS.params.showEdges && ( GexfJS.params.currentNode == -1 || GexfJS.params.path_active || GexfJS.params.locusSpotlightActive || hasActiveNodes ) );
    var _deferredMidHeatmapEdges = [];
    var _deferredCoreHeatmapEdges = [];
    var _deferredActiveEdges = [];

    var getNodeOuterClearance = function(nodeObj, nodeIdx, coordObj) {
        var r = (coordObj && typeof coordObj.r === "number" && !isNaN(coordObj.r)) ? Math.max(0, coordObj.r) : 2;
        if (!nodeObj) return r + 0.5;
        if (nodeIdx == _centralNode) {
            return r + 2.6;
        }
        var hasSpec = Boolean(hasSpecialtyMarkers && GexfJS.params.specialtyNodeMarkers && GexfJS.params.specialtyNodeMarkers[nodeObj.id] && GexfJS.params.specialtyNodeMarkers[nodeObj.id].colors && GexfJS.params.specialtyNodeMarkers[nodeObj.id].colors.length > 0);
        if (hasSpec) {
            return r + 3.6;
        }
        var isFoc = Boolean(GexfJS.params.activeNodes && GexfJS.params.activeNodes[nodeObj.id]);
        var isAnc = Boolean(GexfJS.params.anchorNodes && GexfJS.params.anchorNodes[nodeObj.id]);
        if (isAnc && !isFoc) {
            return r + 1.6 + Math.max(1.2, r * 0.15) + 0.4;
        }
        if (isFoc && !GexfJS.params.specialtyLocusVisitActive) {
            return r + 1.0 + Math.max(0.9, r * 0.11) + 0.4;
        }
        if (GexfJS.params.locusSpotlightActive && GexfJS.params.locusNodeSpotlight) {
            var spN = GexfJS.params.locusNodeSpotlight[nodeObj.id];
            if (spN && (spN.hasEvent || spN.hasRef) && spN.inLocus === false) {
                return r + 1.4;
            }
        }
        return r + 0.5;
    };

    var INACTIVE_ARROW_GREY = "rgba(148, 163, 184, 0.56)";
    var drawEdgeWithOutwardArrows = function(ctx, sc, tc, clrS, clrT, strokeCol, lw, dashed, arrowAtS, arrowAtT, isForeground, boostBgArrowAlpha, inactiveAtS, inactiveAtT) {
        var dx = tc.x - sc.x;
        var dy = tc.y - sc.y;
        var len = Math.sqrt(dx * dx + dy * dy);
        if (len < 0.5) return;

        var rS = (sc && typeof sc.r === "number") ? Math.max(0, sc.r) : 0;
        var rT = (tc && typeof tc.r === "number") ? Math.max(0, tc.r) : 0;
        var effClrS = (typeof clrS === "number") ? clrS : (rS + 0.5);
        var effClrT = (typeof clrT === "number") ? clrT : (rT + 0.5);

        var showArrows = (GexfJS.params.showEdgeArrows !== false) && (arrowAtS || arrowAtT);
        var visibleSpan = len - effClrS - effClrT;
        var minSpan = (arrowAtS && arrowAtT) ? 4.8 : 3.4;
        var willDrawArrows = Boolean(showArrows && visibleSpan >= minSpan);
        var headLen = 0;
        var headW = 0;
        if (willDrawArrows) {
            var avgR = 0.5 * (rS + rT);
            var desiredHead = isForeground
                ? Math.min(10.0, Math.max(5.6, lw * 2.35))
                : Math.min(8.4, Math.max(4.5, lw * 2.25 + Math.min(2.2, avgR * 0.14)));
            var maxHead = (arrowAtS && arrowAtT) ? (visibleSpan * 0.42) : (visibleSpan * 0.64);
            headLen = Math.min(desiredHead, maxHead);
            if (headLen < 2.5) {
                willDrawArrows = false;
                headLen = 0;
            } else {
                headW = headLen * 0.58;
            }
        }

        var trimS = (willDrawArrows && arrowAtS) ? (effClrS + headLen - 0.15) : rS;
        var trimT = (willDrawArrows && arrowAtT) ? (effClrT + headLen - 0.15) : rT;

        if (!GexfJS.params.curvedEdges) {
            var ux = dx / len;
            var uy = dy / len;
            if (len > trimS + trimT + 0.25) {
                ctx.lineWidth = lw;
                ctx.strokeStyle = strokeCol;
                if (dashed && ctx.setLineDash) ctx.setLineDash([7, 4]);
                ctx.beginPath();
                ctx.moveTo(sc.x + ux * trimS, sc.y + uy * trimS);
                ctx.lineTo(tc.x - ux * trimT, tc.y - uy * trimT);
                ctx.stroke();
                if (dashed && ctx.setLineDash) ctx.setLineDash([]);
            }

            if (willDrawArrows) {
                var arrowFill = (boostBgArrowAlpha && strokeCol === "rgba(110,118,129,0.22)")
                    ? "rgba(110,118,129,0.48)"
                    : strokeCol;
                if (arrowAtT) {
                    ctx.fillStyle = inactiveAtT ? INACTIVE_ARROW_GREY : arrowFill;
                    var tipTX = tc.x - ux * effClrT;
                    var tipTY = tc.y - uy * effClrT;
                    ctx.beginPath();
                    ctx.moveTo(tipTX, tipTY);
                    ctx.lineTo(tipTX - ux * headLen - uy * headW, tipTY - uy * headLen + ux * headW);
                    ctx.lineTo(tipTX - ux * headLen + uy * headW, tipTY - uy * headLen - ux * headW);
                    ctx.closePath();
                    ctx.fill();
                }
                if (arrowAtS) {
                    ctx.fillStyle = inactiveAtS ? INACTIVE_ARROW_GREY : arrowFill;
                    var sx = -ux;
                    var sy = -uy;
                    var tipSX = sc.x - sx * effClrS;
                    var tipSY = sc.y - sy * effClrS;
                    ctx.beginPath();
                    ctx.moveTo(tipSX, tipSY);
                    ctx.lineTo(tipSX - sx * headLen - sy * headW, tipSY - sy * headLen + sx * headW);
                    ctx.lineTo(tipSX - sx * headLen + sy * headW, tipSY - sy * headLen - sx * headW);
                    ctx.closePath();
                    ctx.fill();
                }
            }
        } else {
            var x3 = 0.3 * tc.y - 0.3 * sc.y + 0.8 * sc.x + 0.2 * tc.x;
            var y3 = 0.8 * sc.y + 0.2 * tc.y - 0.3 * tc.x + 0.3 * sc.x;
            var x4 = 0.3 * tc.y - 0.3 * sc.y + 0.2 * sc.x + 0.8 * tc.x;
            var y4 = 0.2 * sc.y + 0.8 * tc.y - 0.3 * tc.x + 0.3 * sc.x;
            var dtx = tc.x - x4, dty = tc.y - y4;
            var dtLen = Math.sqrt(dtx * dtx + dty * dty) || 1;
            var tux = dtx / dtLen, tuy = dty / dtLen;
            var dsx = sc.x - x3, dsy = sc.y - y3;
            var dsLen = Math.sqrt(dsx * dsx + dsy * dsy) || 1;
            var sux = dsx / dsLen, suy = dsy / dsLen;

            if (len > trimS + trimT + 0.25) {
                ctx.lineWidth = lw;
                ctx.strokeStyle = strokeCol;
                if (dashed && ctx.setLineDash) ctx.setLineDash([7, 4]);
                ctx.beginPath();
                ctx.moveTo(sc.x - sux * trimS, sc.y - suy * trimS);
                ctx.bezierCurveTo(x3, y3, x4, y4, tc.x - tux * trimT, tc.y - tuy * trimT);
                ctx.stroke();
                if (dashed && ctx.setLineDash) ctx.setLineDash([]);
            }

            if (willDrawArrows) {
                var cArrowFill = (boostBgArrowAlpha && strokeCol === "rgba(110,118,129,0.22)")
                    ? "rgba(110,118,129,0.48)"
                    : strokeCol;
                if (arrowAtT) {
                    ctx.fillStyle = inactiveAtT ? INACTIVE_ARROW_GREY : cArrowFill;
                    var cTipTX = tc.x - tux * effClrT;
                    var cTipTY = tc.y - tuy * effClrT;
                    ctx.beginPath();
                    ctx.moveTo(cTipTX, cTipTY);
                    ctx.lineTo(cTipTX - tux * headLen - tuy * headW, cTipTY - tuy * headLen + tux * headW);
                    ctx.lineTo(cTipTX - tux * headLen + tuy * headW, cTipTY - tuy * headLen - tux * headW);
                    ctx.closePath();
                    ctx.fill();
                }
                if (arrowAtS) {
                    ctx.fillStyle = inactiveAtS ? INACTIVE_ARROW_GREY : cArrowFill;
                    var cTipSX = sc.x - sux * effClrS;
                    var cTipSY = sc.y - suy * effClrS;
                    ctx.beginPath();
                    ctx.moveTo(cTipSX, cTipSY);
                    ctx.lineTo(cTipSX - sux * headLen - suy * headW, cTipSY - suy * headLen + sux * headW);
                    ctx.lineTo(cTipSX - sux * headLen + suy * headW, cTipSY - suy * headLen - sux * headW);
                    ctx.closePath();
                    ctx.fill();
                }
            }
        }
    };
    
    for (var i in GexfJS.graph.edgeList) {
        var _d = GexfJS.graph.edgeList[i],
            _six = _d.source,
            _tix = _d.target,
            _ds = GexfJS.graph.nodeList[_six],
            _dt = GexfJS.graph.nodeList[_tix];
        var _eid = _d.id;
        var active_edge = (_eid in GexfJS.params.activeEdges);
        var ref_edge = Boolean(GexfJS.params.referenceEdges && GexfJS.params.referenceEdges[_eid]);
        var _spotEdge = (GexfJS.params.locusSpotlightActive && GexfJS.params.locusEdgeSpotlight) ? GexfJS.params.locusEdgeSpotlight[_eid] : null;

        if (_filterActive) {
            if (_ds.filteredOut || _dt.filteredOut) continue;
            if (_hasGenomeGroupFilter) {
                var _edgePassesGrp = true;
                for (var _eggi = 0; _eggi < _genomeGroupList.length; _eggi++) {
                    var _egGrp = _genomeGroupList[_eggi];
                    var _egHit = false;
                    if (_d.genomes && _egGrp) {
                        for (var _eggid in _egGrp) {
                            if (_d.genomes[_eggid]) { _egHit = true; break; }
                        }
                    }
                    if (!_egHit) { _edgePassesGrp = false; break; }
                }
                if (!_edgePassesGrp && _hasContigFilter && _d.sequences) {
                    for (var _efc0 in GexfJS.params.activeContigFilter) {
                        if (_d.sequences[_efc0]) { _edgePassesGrp = true; break; }
                    }
                }
                if (!_edgePassesGrp) continue;
            } else if (_hasGenomeFilter || _hasContigFilter) {
                var _edgePassesManual = false;
                if (_hasGenomeFilter && _d.genomes) {
                    for (var _efg in GexfJS.params.activeGenomeFilter) {
                        if (_d.genomes[_efg]) { _edgePassesManual = true; break; }
                    }
                }
                if (!_edgePassesManual && _hasContigFilter && _d.sequences) {
                    for (var _efc in GexfJS.params.activeContigFilter) {
                        if (_d.sequences[_efc]) { _edgePassesManual = true; break; }
                    }
                }
                if (!_edgePassesManual) continue;
            }
            if (_hasBlockFilter) {
                var _edgePassesBlock = false;
                if (_d.blocks && !jQuery.isEmptyObject(_d.blocks)) {
                    for (var _efb in GexfJS.params.activeBlockFilter) {
                        if (_d.blocks[_efb]) { _edgePassesBlock = true; break; }
                    }
                } else {
                    for (var _efb2 in GexfJS.params.activeBlockFilter) {
                        if (_ds.blocks && _dt.blocks && _ds.blocks[_efb2] && _dt.blocks[_efb2]) { _edgePassesBlock = true; break; }
                    }
                }
                if (!_edgePassesBlock) continue;
            }
            if (_hasPinFilter) {
                var _edgePassesPin = Boolean(_pinAllowedEdges[_eid]);
                if (!_edgePassesPin && _pinInducedNodeSets.length > 0) {
                    for (var _pis = 0; _pis < _pinInducedNodeSets.length; _pis++) {
                        if (_pinInducedNodeSets[_pis][_ds.id] && _pinInducedNodeSets[_pis][_dt.id]) {
                            _edgePassesPin = true;
                            break;
                        }
                    }
                }
                if (!_edgePassesPin) continue;
            }
            if (_hasLocusFilter && !active_edge && !ref_edge && !_spotEdge) {
                if (_isSubgraphLocusFilter) continue;
                var _edgePassesLocus = false;
                if (_d.sequences) {
                    for (var _elc in GexfJS.params.locusContigFilter) {
                        if (_d.sequences[_elc]) { _edgePassesLocus = true; break; }
                    }
                }
                if (!_edgePassesLocus) continue;
            }
        }

        var _isLinked = false;
        if (_egoNeighborMode) {
            if (_six == _centralNode) {
                _tagsMisEnValeur.push(_tix);
                _coulTag = _dt.color.base;
                _isLinked = true;
                if (!_dt.filteredOut) _dt.visible = true;
            }
            if (_tix == _centralNode) {
                _tagsMisEnValeur.push(_six);
                _coulTag = _ds.color.base;
                _isLinked = true;
                if (!_ds.filteredOut) _ds.visible = true;
            }
        }

        var _edgeDisplayAllowed = _displayEdges && !(GexfJS.params.hideCrossRepliconEdges && _d.isCrossReplicon);
        if (  (( _isLinked || _edgeDisplayAllowed ) && ( _ds.withinFrame || _dt.withinFrame ) &&  _ds.visible && _dt.visible) || active_edge || ref_edge || _spotEdge) {
            var _coords = ( ( GexfJS.params.useLens && GexfJS.mousePosition ) ? calcCoord( GexfJS.mousePosition.x , GexfJS.mousePosition.y , _ds.coords.actual ) : _ds.coords.actual );
            _coordt = ( (GexfJS.params.useLens && GexfJS.mousePosition) ? calcCoord( GexfJS.mousePosition.x , GexfJS.mousePosition.y , _dt.coords.actual ) : _dt.coords.actual );
            var _color;
            var _baseEdgeW = (typeof GexfJS.params.defaultEdgeWidth === "number" && !isNaN(GexfJS.params.defaultEdgeWidth) && GexfJS.params.defaultEdgeWidth > 0)
                ? GexfJS.params.defaultEdgeWidth
                : 1.0;
            var _lineW = _baseEdgeW;
            var _isDashed = Boolean(GexfJS.params.dashedEdges && GexfJS.params.dashedEdges[_eid]);
            var _hlOverride = GexfJS.params.highlightColorOverride || null;
            var _edgeOverride = GexfJS.params.edgeColorOverride || null;

            var _clrS = getNodeOuterClearance(_ds, _six, _coords);
            var _clrT = getNodeOuterClearance(_dt, _tix, _coordt);
            var _arrowAtS = Boolean(_d.hasReverseDir);
            var _arrowAtT = Boolean(_d.hasForwardDir);
            var _inactiveArrowAtS = false;
            var _inactiveArrowAtT = false;
            var _edgeBirdT = getBirdseyeFactor(0.5 * ((_coords.r || 0) + (_coordt.r || 0)));

            if (!GexfJS.params.locusSpotlightActive) {
                if (active_edge) {
                    var _aDirMask = (GexfJS.params.activeEdgeDirs && typeof GexfJS.params.activeEdgeDirs[_eid] === "number")
                        ? GexfJS.params.activeEdgeDirs[_eid]
                        : 0;
                    if (_aDirMask > 0) {
                        var _actAtT = Boolean(_aDirMask & 1);
                        var _actAtS = Boolean(_aDirMask & 2);
                        // On globally double-headed edges, keep both arrowheads drawn with the active direction colored and inactive direction grey
                        _inactiveArrowAtT = Boolean(_arrowAtT && !_actAtT);
                        _inactiveArrowAtS = Boolean(_arrowAtS && !_actAtS);
                    }
                } else if (ref_edge) {
                    var _rDirMask = (GexfJS.params.referenceEdgeDirs && typeof GexfJS.params.referenceEdgeDirs[_eid] === "number")
                        ? GexfJS.params.referenceEdgeDirs[_eid]
                        : 0;
                    if (_rDirMask > 0) {
                        var _refAtT = Boolean(_rDirMask & 1);
                        var _refAtS = Boolean(_rDirMask & 2);
                        _inactiveArrowAtT = Boolean(_arrowAtT && !_refAtT);
                        _inactiveArrowAtS = Boolean(_arrowAtS && !_refAtS);
                    }
                } else if (_isExplicitEdgeFade || GexfJS.params.path_active || (_egoNeighborMode && !_isLinked)) {
                    // Suppress arrowheads on non-highlighted background edges while a path, selection, or annotation highlight is active
                    _arrowAtS = false;
                    _arrowAtT = false;
                } else if (_arrowAtS && _arrowAtT && (_hasContigFilter || _hasGenomeFilter || _hasGenomeGroupFilter)) {
                    var _fltDirMask = 0;
                    if (_hasContigFilter && _d._seqFlowMask) {
                        for (var _fcs in GexfJS.params.activeContigFilter) {
                            if ((_d.sequences && _d.sequences[_fcs]) || _d._seqFlowMask[_fcs]) {
                                _fltDirMask |= (_d._seqFlowMask[_fcs] || 3);
                            }
                        }
                    }
                    if (_fltDirMask === 0 && _hasGenomeFilter && _d._genomeFlowMask) {
                        for (var _fcg in GexfJS.params.activeGenomeFilter) {
                            if ((_d.genomes && _d.genomes[_fcg]) || _d._genomeFlowMask[_fcg]) {
                                _fltDirMask |= (_d._genomeFlowMask[_fcg] || 3);
                            }
                        }
                    }
                    if (_fltDirMask > 0) {
                        _arrowAtT = Boolean(_fltDirMask & 1);
                        _arrowAtS = Boolean(_fltDirMask & 2);
                    }
                }
            }

            if (GexfJS.params.locusSpotlightActive) {
                if (_spotEdge && (_spotEdge.hasEvent || _spotEdge.hasRef)) {
                    var _isInLocEdge = (_spotEdge.inLocus !== false);
                    _deferredActiveEdges.push({
                        coords: _coords,
                        coordt: _coordt,
                        clrS: _clrS,
                        clrT: _clrT,
                        arrowAtS: _arrowAtS,
                        arrowAtT: _arrowAtT,
                        lineWidth: (_isInLocEdge ? Math.max(2.8, _baseEdgeW * 1.8) : Math.max(2.0, _baseEdgeW * 1.4)) + 0.35 * _edgeBirdT,
                        dashed: _isInLocEdge ? _isDashed : false,
                        spotEdge: _spotEdge
                    });
                } else {
                    // Non-spotlighted edges go to soft masked tint (or faded edgeColorOverride) at default edge width with arrowheads off
                    var _spotBgLW = (active_edge || ref_edge) ? Math.max(1.6, _baseEdgeW * 1.3) : _baseEdgeW;
                    var _spotPinE = (GexfJS.params.pinnedElements && GexfJS.params.pinnedElements['e_' + _d.id]) ? GexfJS.params.pinnedElements['e_' + _d.id] : null;
                    var _spotBgCol = _edgeOverride
                        ? hexToRgbaStr(_edgeOverride, (active_edge || ref_edge) ? 0.42 : 0.20)
                        : ((active_edge || ref_edge)
                            ? "rgba(155,168,180,0.42)"
                            : (_spotPinE ? maskColorStr(_spotPinE, 0.18) : "rgba(180,190,200,0.22)"));
                    drawEdgeWithOutwardArrows(GexfJS.ctxGraphe, _coords, _coordt, _clrS, _clrT, _spotBgCol, _spotBgLW, false, false, false, false, false);
                }
            } else {
                var _deferConservedTier = 0;
                if (ref_edge && !active_edge) {
                    _color = "#0288d1";
                    _lineW = Math.max(2.2, _baseEdgeW * 1.6) + 0.35 * _edgeBirdT;
                }
                else if (GexfJS.params.pinnedElements && GexfJS.params.pinnedElements['e_' + _d.id]) {
                    var _pinECol = GexfJS.params.pinnedElements['e_' + _d.id];
                    if (active_edge) {
                        _color = _hlOverride || _pinECol;
                        _lineW = Math.max(2.8, _baseEdgeW * 1.8) + 0.4 * _edgeBirdT;
                    } else if (_isExplicitEdgeFade) {
                        // Mask non-selected pinned edges so active path / selection edges pop while keeping block hue recognizable
                        _color = maskColorStr(_pinECol, 0.18);
                        _lineW = _baseEdgeW;
                    } else if (_egoNeighborMode && !_isLinked) {
                        _color = maskColorStr(_pinECol, 0.28);
                        _lineW = _baseEdgeW;
                    } else {
                        var _pinBgAlpha = (0.72 + 0.18 * _edgeBirdT).toFixed(2);
                        _color = (_egoNeighborMode && _isLinked) ? _pinECol : maskColorStr(_pinECol, _pinBgAlpha);
                        _lineW = (_egoNeighborMode && _isLinked)
                            ? Math.max(2.0, _baseEdgeW * 1.6)
                            : Math.max(1.2, _baseEdgeW * (1.15 + 0.38 * _edgeBirdT));
                    }
                }
                else if (GexfJS.params.path_active && active_edge) {
                    // 2. It's a highlighted edge! Make it visible with a minimum readable stroke width.
                    _lineW = Math.max(2.8, _baseEdgeW * 1.8) + 0.4 * _edgeBirdT;
                    _color = _hlOverride || "#d500f9";
                }
                else {
                    // 3. Not highlighted (either neighbor hover or background)
                    var _useHeatmapEdges = Boolean(GexfJS.params.heatmapEdges && !GexfJS.params.muteDefaultColors);
                    var isNeighborHover = Boolean(_isLinked && !_isExplicitEdgeFade);
                    var _shouldFadeBgEdge = Boolean(_isExplicitEdgeFade || (_egoNeighborMode && !_isLinked));
                    var baseEdgeColor = _edgeOverride
                        ? hexToRgbaStr(_edgeOverride, 0.85)
                        : (GexfJS.params.muteDefaultColors ? "rgba(180,180,180,0.5)" : _d.color);
                    var _hmSing = Boolean(_d.isSingletonConservation);
                    var _hmScore = (typeof _d.conservationScore === "number") ? _d.conservationScore : 0.5;
                    var _hmAlpha = _hmSing
                        ? (0.30 + 0.22 * _edgeBirdT)
                        : Math.min(0.96, (0.68 + 0.24 * _hmScore) + (0.18 * (1.0 - 0.5 * _hmScore)) * _edgeBirdT);
                    var _mutedEdgeAlpha = (0.24 + 0.22 * _edgeBirdT).toFixed(2);
                    var bgEdgeColor = _edgeOverride
                        ? hexToRgbaStr(_edgeOverride, _shouldFadeBgEdge ? 0.20 : (0.55 + 0.20 * _edgeBirdT).toFixed(2))
                        : (_useHeatmapEdges
                            ? (_shouldFadeBgEdge
                                ? maskColorStr("rgb(" + _d.rgb.r + "," + _d.rgb.g + "," + _d.rgb.b + ")", _hmSing ? 0.12 : 0.22)
                                : "rgba(" + _d.rgb.r + "," + _d.rgb.g + "," + _d.rgb.b + "," + _hmAlpha.toFixed(2) + ")")
                            : (_shouldFadeBgEdge ? "rgba(110,118,129,0.20)" : ("rgba(110,118,129," + _mutedEdgeAlpha + ")")));
                    _color = isNeighborHover ? baseEdgeColor : bgEdgeColor;
                    var _hmWidthMult = (!_edgeOverride && _useHeatmapEdges && !_shouldFadeBgEdge)
                        ? (_hmSing
                            ? (1.0 + 0.18 * _edgeBirdT)
                            : ((1.08 + 0.38 * _hmScore) + (0.48 + 0.52 * _hmScore) * _edgeBirdT))
                        : 1.0;
                    _lineW = isNeighborHover ? Math.max(1.6, _baseEdgeW * 1.5) : (_baseEdgeW * _hmWidthMult);
                    _deferConservedTier = (!_edgeOverride && _useHeatmapEdges && !_shouldFadeBgEdge && !isNeighborHover && !(active_edge || ref_edge))
                        ? (_d.conservationTier || 0)
                        : 0;
                }

                if (active_edge || ref_edge) {
                    _deferredActiveEdges.push({
                        coords: _coords,
                        coordt: _coordt,
                        clrS: _clrS,
                        clrT: _clrT,
                        arrowAtS: _arrowAtS,
                        arrowAtT: _arrowAtT,
                        inactiveAtS: _inactiveArrowAtS,
                        inactiveAtT: _inactiveArrowAtT,
                        color: _color,
                        lineWidth: _lineW,
                        dashed: _isDashed,
                        spotEdge: null
                    });
                } else if (_deferConservedTier >= 1) {
                    var _hmBucket = (_deferConservedTier >= 2) ? _deferredCoreHeatmapEdges : _deferredMidHeatmapEdges;
                    _hmBucket.push({
                        coords: _coords,
                        coordt: _coordt,
                        clrS: _clrS,
                        clrT: _clrT,
                        arrowAtS: _arrowAtS,
                        arrowAtT: _arrowAtT,
                        color: _color,
                        lineWidth: _lineW
                    });
                } else {
                    drawEdgeWithOutwardArrows(
                        GexfJS.ctxGraphe,
                        _coords,
                        _coordt,
                        _clrS,
                        _clrT,
                        _color,
                        _lineW,
                        false,
                        _arrowAtS,
                        _arrowAtT,
                        Boolean(_isLinked && !_isExplicitEdgeFade),
                        !_isExplicitEdgeFade && !(_egoNeighborMode && !_isLinked)
                    );
                }
            }
        }
    }

    // Pass 1b: Layer shared accessory (Yellow -> Orange) and Core (Orange -> Red) conservation edges over 1-genome Grey edges
    for (var hm1 = 0; hm1 < _deferredMidHeatmapEdges.length; hm1++) {
        var _hme1 = _deferredMidHeatmapEdges[hm1];
        drawEdgeWithOutwardArrows(GexfJS.ctxGraphe, _hme1.coords, _hme1.coordt, _hme1.clrS, _hme1.clrT, _hme1.color, _hme1.lineWidth, false, _hme1.arrowAtS, _hme1.arrowAtT, false, true);
    }
    for (var hm2 = 0; hm2 < _deferredCoreHeatmapEdges.length; hm2++) {
        var _hme2 = _deferredCoreHeatmapEdges[hm2];
        drawEdgeWithOutwardArrows(GexfJS.ctxGraphe, _hme2.coords, _hme2.coordt, _hme2.clrS, _hme2.clrT, _hme2.color, _hme2.lineWidth, false, _hme2.arrowAtS, _hme2.arrowAtT, false, true);
    }

    // Helper to draw a spotlighted edge track with optional perpendicular offset, outward end arrowhead(s), and extra middle chevron
    var drawSpotlightTrack = function(ctx, c1, c2, clrS, clrT, color, lw, dashed, dir, offsetPx, fallbackAtS, fallbackAtT) {
        var dx = c2.x - c1.x;
        var dy = c2.y - c1.y;
        var len = Math.sqrt(dx * dx + dy * dy);
        if (len < 1e-3) return;
        var nx = -dy / len;
        var ny = dx / len;
        var ox = nx * (offsetPx || 0);
        var oy = ny * (offsetPx || 0);
        var sc = { x: c1.x + ox, y: c1.y + oy, r: c1.r };
        var tc = { x: c2.x + ox, y: c2.y + oy, r: c2.r };

        var isSingleCenteredTrack = (!offsetPx);
        var trackAtS = isSingleCenteredTrack
            ? Boolean(fallbackAtS || dir === -1)
            : ((dir === -1) ? true : ((dir === 1) ? false : Boolean(fallbackAtS)));
        var trackAtT = isSingleCenteredTrack
            ? Boolean(fallbackAtT || dir === 1)
            : ((dir === 1) ? true : ((dir === -1) ? false : Boolean(fallbackAtT)));
        var inactTrackAtS = Boolean(isSingleCenteredTrack && dir === 1 && fallbackAtS);
        var inactTrackAtT = Boolean(isSingleCenteredTrack && dir === -1 && fallbackAtT);

        ctx.save();
        drawEdgeWithOutwardArrows(ctx, sc, tc, clrS, clrT, color, lw, dashed, trackAtS, trackAtT, true, false, inactTrackAtS, inactTrackAtT);

        // Extra directional chevron in the middle of the track for Inversion / Spotlight card views
        var effSpan = len - (clrS || 0) - (clrT || 0);
        var midHeadLen = Math.min(9, Math.max(6, lw * 2.3));
        if ((dir === 1 || dir === -1) && effSpan > midHeadLen * 2.5) {
            var ux = (dx / len) * dir;
            var uy = (dy / len) * dir;
            var midT = 0.5;
            if (typeof clrS === "number" && typeof clrT === "number" && len > 1) {
                // Center the middle chevron halfway along the exposed visible span between the two node perimeters
                midT = (clrS + effSpan * 0.5) / len;
            }
            var mx = sc.x + dx * midT;
            var my = sc.y + dy * midT;
            var headW = midHeadLen * 0.62;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(mx + ux * (midHeadLen * 0.55), my + uy * (midHeadLen * 0.55));
            ctx.lineTo(mx - ux * (midHeadLen * 0.45) - uy * headW, my - uy * (midHeadLen * 0.45) + ux * headW);
            ctx.lineTo(mx - ux * (midHeadLen * 0.45) + uy * headW, my - uy * (midHeadLen * 0.45) - ux * headW);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    };

    // Pass 2: Draw active / spotlighted edges on top of faded background edges
    var _specEvOverride = (GexfJS.params.specialtyLocusVisitActive && GexfJS.params.specialtyLocusColor) ? GexfJS.params.specialtyLocusColor : null;
    var _spotEvBase = GexfJS.params.highlightColorOverride || _specEvOverride || "#d500f9";
    var _spotEvFaded = hexToRgbaStr(_spotEvBase, 0.45) || "rgba(213, 0, 249, 0.45)";
    for (var aeIdx = 0; aeIdx < _deferredActiveEdges.length; aeIdx++) {
        var _ae = _deferredActiveEdges[aeIdx];
        if (_ae.spotEdge) {
            var se = _ae.spotEdge;
            var isInLoc = (se.inLocus !== false);
            var evCol = isInLoc ? _spotEvBase : _spotEvFaded;
            var rfCol = isInLoc ? "#0288d1" : "rgba(2, 136, 209, 0.45)";
            var offAmt = isInLoc ? 2.4 : 1.8;
            if (se.hasEvent && se.hasRef) {
                drawSpotlightTrack(GexfJS.ctxGraphe, _ae.coords, _ae.coordt, _ae.clrS, _ae.clrT, evCol, _ae.lineWidth, _ae.dashed, se.eventDir, offAmt, _ae.arrowAtS, _ae.arrowAtT);
                drawSpotlightTrack(GexfJS.ctxGraphe, _ae.coords, _ae.coordt, _ae.clrS, _ae.clrT, rfCol, _ae.lineWidth, false, se.refDir, -offAmt, _ae.arrowAtS, _ae.arrowAtT);
            } else if (se.hasEvent) {
                drawSpotlightTrack(GexfJS.ctxGraphe, _ae.coords, _ae.coordt, _ae.clrS, _ae.clrT, evCol, _ae.lineWidth, _ae.dashed, se.eventDir, 0, _ae.arrowAtS, _ae.arrowAtT);
            } else if (se.hasRef) {
                drawSpotlightTrack(GexfJS.ctxGraphe, _ae.coords, _ae.coordt, _ae.clrS, _ae.clrT, rfCol, _ae.lineWidth, false, se.refDir, 0, _ae.arrowAtS, _ae.arrowAtT);
            }
        } else {
            drawEdgeWithOutwardArrows(GexfJS.ctxGraphe, _ae.coords, _ae.coordt, _ae.clrS, _ae.clrT, _ae.color, _ae.lineWidth, _ae.dashed, _ae.arrowAtS, _ae.arrowAtT, true, false, _ae.inactiveAtS, _ae.inactiveAtT);
        }
    }

    GexfJS.ctxGraphe.lineWidth = 4;
    GexfJS.ctxGraphe.strokeStyle = "rgba(0,100,0,0.8)";
    
    if (_centralNode != -1) {
        var _dnc = GexfJS.graph.nodeList[_centralNode];
        _dnc.coords.real = ( (GexfJS.params.useLens && GexfJS.mousePosition ) ? calcCoord( GexfJS.mousePosition.x , GexfJS.mousePosition.y , _dnc.coords.actual ) : _dnc.coords.actual );
    }
    
    var isFadeMode = (_tagsMisEnValeur.length > 0 || (!_suppressSpecVisitFade && (hasActiveNodes || GexfJS.params.path_active || _forceEmptyFade)) || specFadeOnly);

    var drawSpecialtyMarker = function(ctx, x, y, r, specObj, hasInnerRing, preserveInnerFill) {
        if (!specObj || !specObj.colors || !specObj.colors.length) return;
        var cols = specObj.colors;
        var primaryCol = specObj.primaryColor || cols[0];
        // Semantic zoom factor: 0 when zoomed in (r >= 4.8px), smoothly ramping to 1 when zoomed out (r <= 1.5px)
        var zoomT = (r < 4.8) ? Math.max(0, Math.min(1, (4.8 - r) / 3.3)) : 0;
        var baseRingR = r + (hasInnerRing ? 3.8 : 2.2);
        var minZoomR = hasInnerRing ? 6.8 : 5.8;
        var ringR = (zoomT > 0) ? Math.max(baseRingR, baseRingR * (1 - zoomT) + minZoomR * zoomT) : baseRingR;
        var ringW = Math.max(1.9, Math.min(3.5, r * 0.22)) + (0.75 * zoomT);

        ctx.save();

        // 1. Zoomed-out high-visibility beacon underlay (fades away cleanly as you zoom in)
        if (zoomT > 0.02) {
            var glowCol = hexToRgbaStr(primaryCol, (0.24 * zoomT).toFixed(3));
            if (glowCol) {
                ctx.lineWidth = 3.2 * zoomT;
                ctx.strokeStyle = glowCol;
                ctx.beginPath();
                ctx.arc(x, y, ringR + 2.4 * zoomT, 0, Math.PI * 2, true);
                ctx.closePath();
                ctx.stroke();
            }
            ctx.lineWidth = ringW + 2.2 * zoomT;
            ctx.strokeStyle = "rgba(255, 255, 255, " + (0.92 * zoomT).toFixed(3) + ")";
            ctx.beginPath();
            ctx.arc(x, y, ringR, 0, Math.PI * 2, true);
            ctx.closePath();
            ctx.stroke();

            // When deeply zoomed out (node body < 2.6px), draw a crisp center beacon core so the ring doesn't look hollow
            if (r < 2.6 && !preserveInnerFill) {
                var coreR = Math.max(r, 2.3 * zoomT);
                ctx.fillStyle = primaryCol;
                ctx.beginPath();
                ctx.arc(x, y, coreR, 0, Math.PI * 2, true);
                ctx.closePath();
                ctx.fill();
            }
        }

        // 2. Dotted outer circle (preserves dotted-circle aesthetic for both single AND multiple stacked categories)
        ctx.lineWidth = ringW;
        if (cols.length === 1) {
            ctx.strokeStyle = cols[0];
            if (ctx.setLineDash) {
                ctx.setLineDash(zoomT > 0.5 ? [3.6, 2.2] : [4.2, 2.5]);
            }
            ctx.beginPath();
            ctx.arc(x, y, ringR, 0, Math.PI * 2, true);
            ctx.closePath();
            ctx.stroke();
            if (ctx.setLineDash) {
                ctx.setLineDash([]);
            }
        } else {
            var circ = 2 * Math.PI * ringR;
            var rawDashes = Math.max(cols.length * 3, Math.round(circ / 6.6));
            // Align dash count to a multiple of cols.length so every stacked category gets equal dashes
            var numDashes = Math.max(cols.length * 2, Math.round(rawDashes / cols.length) * cols.length);
            var stepAngle = (Math.PI * 2) / numDashes;
            var dashSpan = stepAngle * 0.64;
            for (var di = 0; di < numDashes; di++) {
                ctx.strokeStyle = cols[di % cols.length];
                ctx.beginPath();
                ctx.arc(x, y, ringR, di * stepAngle, di * stepAngle + dashSpan, false);
                ctx.stroke();
            }
        }

        // 3. Top-right rotated diamond pip badge(s) at -45 deg on the outer perimeter (up to 3 stacked category pips)
        var pipCount = Math.min(cols.length, 3);
        var basePipAngle = -Math.PI / 4;
        var pipSpread = 0.44;
        var dSize = Math.max(3.2 * (1 - zoomT) + 4.4 * zoomT, Math.min(6.6, r * 0.42));
        for (var pi = 0; pi < pipCount; pi++) {
            var pAngle = basePipAngle + (pi - (pipCount - 1) * 0.5) * pipSpread;
            var px = x + Math.cos(pAngle) * ringR;
            var py = y + Math.sin(pAngle) * ringR;
            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(Math.PI / 4);
            ctx.fillStyle = cols[pi];
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.rect(-dSize * 0.5, -dSize * 0.5, dSize, dSize);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
        ctx.restore();
    };

    var drawSingleNodeBody = function(_d, idxNum) {
        // 2. Is this node a focal active node, a flanking conserved anchor node, or a marked specialty gene node?
        var isFocalNode = Boolean(GexfJS.params.activeNodes && GexfJS.params.activeNodes[_d.id]);
        var isAnchorNode = Boolean(GexfJS.params.anchorNodes && GexfJS.params.anchorNodes[_d.id]);
        var isNodeActive = isFocalNode || isAnchorNode;
        var spotNode = (GexfJS.params.locusSpotlightActive && GexfJS.params.locusNodeSpotlight) ? GexfJS.params.locusNodeSpotlight[_d.id] : null;
        var isNodeSpotlighted = Boolean(spotNode && (spotNode.hasEvent || spotNode.hasRef));
        var isSpotInLocus = Boolean(spotNode && spotNode.inLocus !== false);
        var specMarker = (hasSpecialtyMarkers && GexfJS.params.specialtyNodeMarkers) ? GexfJS.params.specialtyNodeMarkers[_d.id] : null;
        var isSpecMarked = Boolean(specMarker && specMarker.colors && specMarker.colors.length > 0);

        // 3. Should it be grey?
        var shouldBeGrey = GexfJS.params.locusSpotlightActive
            ? (!isNodeSpotlighted && !isSpecMarked)
            : (specFadeOnly
                ? (!_d.isTag && !isSpecMarked)
                : (isFadeMode && !_d.isTag && !isNodeActive && !isSpecMarked));

        // 4. Set the Color
        var _color;
        var isSpecVisitBody = Boolean(GexfJS.params.specialtyLocusVisitActive);
        var _specEvBodyCol = (isSpecVisitBody && GexfJS.params.specialtyLocusColor) ? GexfJS.params.specialtyLocusColor : null;
        var _nodeHlCol = GexfJS.params.highlightColorOverride || _specEvBodyCol || "#d500f9";
        var _nodeHlSoft = hexToRgbaStr(_nodeHlCol, 0.55) || "#e580ff";
        if (isSpecVisitBody && isSpecMarked) {
            // Preserve clean inner fill during Specialty Locus card browsing so dashed category rings & pips stand out without purple interference
            if (GexfJS.params.locusSpotlightActive && !isNodeSpotlighted) {
                _color = "#cfd8dc";
            } else if (GexfJS.params.pinnedElements && GexfJS.params.pinnedElements['n_' + _d.id]) {
                _color = GexfJS.params.pinnedElements['n_' + _d.id];
            } else {
                _color = GexfJS.params.muteDefaultColors ? "rgba(180,180,180,0.85)" : _d.color.base;
            }
        }
        else if (GexfJS.params.locusSpotlightActive) {
            if (isNodeSpotlighted) {
                if (spotNode.hasEvent && !spotNode.hasRef) {
                    _color = isSpotInLocus ? _nodeHlCol : _nodeHlSoft;
                } else if (spotNode.hasRef && !spotNode.hasEvent) {
                    _color = isSpotInLocus ? "#0288d1" : "#64b5f6";
                } else {
                    // Shared by both spotlighted Event and Reference contigs: fill Blue, draw Highlight half-disc below
                    _color = isSpotInLocus ? "#0288d1" : "#64b5f6";
                }
            } else if (isNodeActive || isSpecMarked) {
                // Unvisited locus node or specialty-marked node: visible muted slate grey (or pinned/base color if specialty-marked)
                var _specSpotPin = (GexfJS.params.pinnedElements && GexfJS.params.pinnedElements['n_' + _d.id]) ? GexfJS.params.pinnedElements['n_' + _d.id] : null;
                _color = isSpecMarked ? (_specSpotPin || (GexfJS.params.muteDefaultColors ? "#cfd8dc" : _d.color.base)) : "#cfd8dc";
            } else {
                var _spotPinN = (GexfJS.params.pinnedElements && GexfJS.params.pinnedElements['n_' + _d.id]) ? GexfJS.params.pinnedElements['n_' + _d.id] : null;
                _color = _spotPinN
                    ? maskColorStr(_spotPinN, 0.20)
                    : (GexfJS.params.muteDefaultColors ? "rgba(195,203,210,0.22)" : maskColorStr(_d.color.base, 0.20));
            }
        }
        else if (isAnchorNode && !isFocalNode) {
            // Flanking conserved anchor node: preserve pinned block/user color if active, otherwise native conservation fill (or soft emerald tint if muted)
            var _ancPinCol = (GexfJS.params.pinnedElements && GexfJS.params.pinnedElements['n_' + _d.id]) ? GexfJS.params.pinnedElements['n_' + _d.id] : null;
            _color = _ancPinCol || (GexfJS.params.muteDefaultColors ? "#81c784" : _d.color.base);
        }
        else if (GexfJS.params.pinnedElements && GexfJS.params.pinnedElements['n_' + _d.id]) {
            var _pinNodeCol = GexfJS.params.pinnedElements['n_' + _d.id];
            if (shouldBeGrey) {
                // Masked look for non-selected pinned nodes so their color stays recognizable while clearly receding behind the selection
                _color = maskColorStr(_pinNodeCol, _isExplicitEdgeFade ? 0.22 : 0.30);
            } else {
                _color = (isFocalNode && GexfJS.params.highlightColorOverride)
                    ? GexfJS.params.highlightColorOverride
                    : _pinNodeCol;
            }
        }
        else if (isFadeMode && !shouldBeGrey) {
            // 2. Node is actively highlighted (e.g. focal phenomenon node or specialty-marked node)
            if (isFocalNode && GexfJS.params.highlightColorOverride) {
                _color = GexfJS.params.highlightColorOverride;
            } else if (isSpecMarked && !isNodeActive && GexfJS.params.muteDefaultColors) {
                _color = specMarker.primaryColor || "#d32f2f";
            } else {
                _color = GexfJS.params.muteDefaultColors ? "#d500f9" : _d.color.base;
            }
        }
        else {
            // 3. Background / Default State (It is not highlighted)
            var baseNodeColor = GexfJS.params.muteDefaultColors ? "rgba(180,180,180,0.8)" : _d.color.base;
            var grisNodeColor = GexfJS.params.muteDefaultColors ? "rgba(100,100,100,0.22)" : _d.color.gris;
            _color = ( shouldBeGrey ? grisNodeColor : baseNodeColor );
        }

        // Perceptual Bird's-Eye Ribbon Floor: prevent nodes from vanishing below 1px when zoomed out,
        // matching the Overview Minimap's tier hierarchy while blending smoothly to exact geometric radius when zoomed in
        var _rawNodeR = _d.coords.real.r;
        var _nodeBirdT = getBirdseyeFactor(_rawNodeR);
        var _drawR = _rawNodeR;
        if (_nodeBirdT > 0) {
            var _isPinnedNode = Boolean(GexfJS.params.pinnedElements && GexfJS.params.pinnedElements['n_' + _d.id]);
            var _targetFloorR;
            if (shouldBeGrey) {
                _targetFloorR = 0.80;
            } else if (isNodeActive || isNodeSpotlighted || _d.isTag) {
                _targetFloorR = 1.85;
            } else if (_isPinnedNode) {
                _targetFloorR = 1.22;
            } else if (!GexfJS.params.muteDefaultColors) {
                var _nTier = _d.conservationTier || 0;
                var _nScore = (typeof _d.conservationScore === "number") ? _d.conservationScore : 0;
                _targetFloorR = (_nTier === 0) ? 0.96 : ((_nTier === 1) ? (1.30 + 0.28 * _nScore) : (1.50 + 0.35 * _nScore));
                if (_nTier === 0) {
                    _color = maskColorStr(_color, (0.74 - 0.14 * _nodeBirdT).toFixed(2));
                }
            } else {
                _targetFloorR = 1.00;
            }
            _drawR = Math.max(_rawNodeR, _targetFloorR * _nodeBirdT);
        }

        GexfJS.ctxGraphe.fillStyle = _color;
        GexfJS.ctxGraphe.beginPath();
        GexfJS.ctxGraphe.arc( _d.coords.real.x , _d.coords.real.y , _drawR , 0 , Math.PI*2 , true );
        GexfJS.ctxGraphe.closePath();
        GexfJS.ctxGraphe.fill();

        // If shared by both Event and Reference spotlighted contigs, fill left half in Highlight color and right half in Ocean Blue
        if (GexfJS.params.locusSpotlightActive && !(isSpecVisitBody && isSpecMarked) && spotNode && spotNode.hasEvent && spotNode.hasRef) {
            GexfJS.ctxGraphe.save();
            GexfJS.ctxGraphe.fillStyle = isSpotInLocus ? _nodeHlCol : _nodeHlSoft;
            GexfJS.ctxGraphe.beginPath();
            GexfJS.ctxGraphe.arc( _d.coords.real.x , _d.coords.real.y , _drawR , Math.PI * 0.5 , Math.PI * 1.5 , false );
            GexfJS.ctxGraphe.closePath();
            GexfJS.ctxGraphe.fill();
            GexfJS.ctxGraphe.restore();
        }

        // 5. Draw role halo ring for focal vs. flanking anchor nodes (skip solid inner rings on specialty-marked nodes so dashed class rings stay crisp)
        var hasInnerRoleRing = false;
        if (isAnchorNode && !isFocalNode && !isSpecMarked) {
            hasInnerRoleRing = true;
            GexfJS.ctxGraphe.save();
            GexfJS.ctxGraphe.lineWidth = Math.max(2.4, _drawR * 0.30);
            GexfJS.ctxGraphe.strokeStyle = (GexfJS.params.locusSpotlightActive && !isNodeSpotlighted) ? "#90a4ae" : "#2e7d32";
            GexfJS.ctxGraphe.beginPath();
            GexfJS.ctxGraphe.arc( _d.coords.real.x , _d.coords.real.y , _drawR + 1.6 , 0 , Math.PI*2 , true );
            GexfJS.ctxGraphe.closePath();
            GexfJS.ctxGraphe.stroke();
            GexfJS.ctxGraphe.restore();
        } else if (isFocalNode && !isSpecMarked && !isSpecVisitBody) {
            hasInnerRoleRing = true;
            GexfJS.ctxGraphe.save();
            GexfJS.ctxGraphe.lineWidth = Math.max(1.8, _drawR * 0.22);
            var ringCol = GexfJS.params.highlightColorOverride || "#6a1b9a";
            if (GexfJS.params.locusSpotlightActive) {
                if (!isNodeSpotlighted) ringCol = "#90a4ae";
                else if (spotNode.hasRef && !spotNode.hasEvent) ringCol = "#01579b";
            }
            GexfJS.ctxGraphe.strokeStyle = ringCol;
            GexfJS.ctxGraphe.beginPath();
            GexfJS.ctxGraphe.arc( _d.coords.real.x , _d.coords.real.y , _drawR + 1.0 , 0 , Math.PI*2 , true );
            GexfJS.ctxGraphe.closePath();
            GexfJS.ctxGraphe.stroke();
            GexfJS.ctxGraphe.restore();
        } else if (GexfJS.params.locusSpotlightActive && isNodeSpotlighted && !isSpotInLocus && !isSpecMarked) {
            hasInnerRoleRing = true;
            GexfJS.ctxGraphe.save();
            GexfJS.ctxGraphe.lineWidth = Math.max(1.2, _drawR * 0.16);
            GexfJS.ctxGraphe.strokeStyle = (spotNode.hasRef && !spotNode.hasEvent) ? "rgba(2, 119, 189, 0.65)" : (hexToRgbaStr(_nodeHlCol, 0.65) || "rgba(142, 36, 170, 0.65)");
            GexfJS.ctxGraphe.beginPath();
            GexfJS.ctxGraphe.arc( _d.coords.real.x , _d.coords.real.y , _drawR + 0.6 , 0 , Math.PI*2 , true );
            GexfJS.ctxGraphe.closePath();
            GexfJS.ctxGraphe.stroke();
            GexfJS.ctxGraphe.restore();
        }

        return hasInnerRoleRing;
    };

    // Pass 1: Draw unmarked / non-active background nodes first (layered grey -> yellow/orange -> red in conservation heatmap mode)
    // so conserved nodes, foreground highlights, and specialty beacons are never occluded when zoomed out
    var _foregroundNodes = [];
    var _deferredMidHeatmapNodes = [];
    var _deferredCoreHeatmapNodes = [];
    var _deferredSpecMarkers = [];
    var _layerConservationNodes = Boolean(!GexfJS.params.muteDefaultColors);
    for (var i in GexfJS.graph.nodeList) {
        var _d = GexfJS.graph.nodeList[i];
        if (_d.visible && _d.withinFrame) {
            if (i != _centralNode) {
                var _iNum = parseInt(i, 10);
                _d.coords.real = ( ( GexfJS.params.useLens && GexfJS.mousePosition ) ? calcCoord( GexfJS.mousePosition.x , GexfJS.mousePosition.y , _d.coords.actual ) : _d.coords.actual );
                _d.isTag = ( _tagsMisEnValeur.indexOf(_iNum) != -1 );

                var _isFgActive = Boolean((GexfJS.params.activeNodes && GexfJS.params.activeNodes[_d.id]) || (GexfJS.params.anchorNodes && GexfJS.params.anchorNodes[_d.id]));
                var _spotCheck = (GexfJS.params.locusSpotlightActive && GexfJS.params.locusNodeSpotlight) ? GexfJS.params.locusNodeSpotlight[_d.id] : null;
                var _isFgSpot = Boolean(_spotCheck && (_spotCheck.hasEvent || _spotCheck.hasRef));
                var _specCheck = (hasSpecialtyMarkers && GexfJS.params.specialtyNodeMarkers) ? GexfJS.params.specialtyNodeMarkers[_d.id] : null;
                var _isFgSpec = Boolean(_specCheck && _specCheck.colors && _specCheck.colors.length > 0);

                if (_isFgActive || _isFgSpot || _isFgSpec || _d.isTag) {
                    _foregroundNodes.push({ node: _d, idx: _iNum, spec: _isFgSpec ? _specCheck : null, isActive: _isFgActive || _isFgSpot });
                } else if (_layerConservationNodes && (_d.conservationTier || 0) >= 2) {
                    _deferredCoreHeatmapNodes.push({ node: _d, idx: _iNum });
                } else if (_layerConservationNodes && (_d.conservationTier || 0) === 1) {
                    _deferredMidHeatmapNodes.push({ node: _d, idx: _iNum });
                } else {
                    drawSingleNodeBody(_d, _iNum);
                }
            }
        }
    }
    for (var hmn1 = 0; hmn1 < _deferredMidHeatmapNodes.length; hmn1++) {
        drawSingleNodeBody(_deferredMidHeatmapNodes[hmn1].node, _deferredMidHeatmapNodes[hmn1].idx);
    }
    for (var hmn2 = 0; hmn2 < _deferredCoreHeatmapNodes.length; hmn2++) {
        drawSingleNodeBody(_deferredCoreHeatmapNodes[hmn2].node, _deferredCoreHeatmapNodes[hmn2].idx);
    }

    // Pass 2: Draw foreground active/anchor/spotlighted/specialty node bodies
    for (var fgIdx = 0; fgIdx < _foregroundNodes.length; fgIdx++) {
        var fgItem = _foregroundNodes[fgIdx];
        var fgHasRing = drawSingleNodeBody(fgItem.node, fgItem.idx);
        if (fgItem.spec) {
            _deferredSpecMarkers.push({
                x: fgItem.node.coords.real.x,
                y: fgItem.node.coords.real.y,
                r: fgItem.node.coords.real.r,
                spec: fgItem.spec,
                hasRing: fgHasRing,
                preserveFill: fgItem.isActive
            });
        }
    }

    // Pass 3: Draw Specialty Gene dotted rings / zoomed-out beacons & diamond pips on top of all node circles
    for (var smIdx = 0; smIdx < _deferredSpecMarkers.length; smIdx++) {
        var sm = _deferredSpecMarkers[smIdx];
        drawSpecialtyMarker(GexfJS.ctxGraphe, sm.x, sm.y, sm.r, sm.spec, sm.hasRing, sm.preserveFill);
    }
    
    var _thresh = (typeof GexfJS.params.textDisplayThreshold === "number" && !isNaN(GexfJS.params.textDisplayThreshold))
        ? GexfJS.params.textDisplayThreshold
        : 12;
    var _lblOverride = GexfJS.params.labelColorOverride || null;
    var _lblBaseCol = _lblOverride || "rgb(0,0,0)";
    var _lblDimCol = _lblOverride ? hexToRgbaStr(_lblOverride, 0.7) : "rgba(60,60,60,0.7)";
    var _lblHaloCol = (_lblOverride && isLightHexColor(_lblOverride)) ? "rgba(15,23,42,0.88)" : "rgba(255,255,255,0.88)";
    var _lblLayoutMode = GexfJS.params.labelLayoutMode || "stagger";
    var _showLeaders = (GexfJS.params.showLabelLeaders !== false);

    if (_centralNode != -1) {
        var isDncActive = Boolean(GexfJS.params.activeNodes && GexfJS.params.activeNodes[_dnc.id]);
        var isDncAnchor = Boolean(GexfJS.params.anchorNodes && GexfJS.params.anchorNodes[_dnc.id]);
        var dncSpot = (GexfJS.params.locusSpotlightActive && GexfJS.params.locusNodeSpotlight) ? GexfJS.params.locusNodeSpotlight[_dnc.id] : null;
        var isDncSpot = Boolean(dncSpot && (dncSpot.hasEvent || dncSpot.hasRef));
        var centralSpec = (hasSpecialtyMarkers && GexfJS.params.specialtyNodeMarkers) ? GexfJS.params.specialtyNodeMarkers[_dnc.id] : null;
        var isDncSpec = Boolean(centralSpec && centralSpec.colors && centralSpec.colors.length > 0);
        var dncPinned = (GexfJS.params.pinnedElements && GexfJS.params.pinnedElements['n_' + _dnc.id]) ? GexfJS.params.pinnedElements['n_' + _dnc.id] : null;
        var defaultDncBase;
        if (dncPinned) {
            defaultDncBase = (isDncActive && GexfJS.params.highlightColorOverride) ? GexfJS.params.highlightColorOverride : dncPinned;
        } else if (isDncActive) {
            defaultDncBase = GexfJS.params.highlightColorOverride || (GexfJS.params.muteDefaultColors ? "#d500f9" : _dnc.color.base);
        } else {
            defaultDncBase = GexfJS.params.muteDefaultColors ? "rgba(180,180,180,0.8)" : _dnc.color.base;
        }
        var dncIsHovered = (GexfJS.params.activeNode != -1 && GexfJS.params.activeNode == _centralNode);
        var dncShouldMask = !dncIsHovered && (
            GexfJS.params.locusSpotlightActive
                ? (!isDncSpot && !isDncSpec)
                : (_isExplicitEdgeFade && !isDncActive && !isDncAnchor && !isDncSpec)
        );
        if (dncShouldMask) {
            defaultDncBase = maskColorStr(defaultDncBase, 0.26);
        }
        var _dncDrawR = Math.max(_dnc.coords.real.r, 2.5 * getBirdseyeFactor(_dnc.coords.real.r));
        GexfJS.ctxGraphe.fillStyle = defaultDncBase;
        GexfJS.ctxGraphe.beginPath();
        GexfJS.ctxGraphe.arc( _dnc.coords.real.x , _dnc.coords.real.y , _dncDrawR , 0 , Math.PI*2 , true );
        GexfJS.ctxGraphe.closePath();
        GexfJS.ctxGraphe.fill();
        GexfJS.ctxGraphe.stroke();
        if (isDncSpec) {
            drawSpecialtyMarker(GexfJS.ctxGraphe, _dnc.coords.real.x, _dnc.coords.real.y, _dnc.coords.real.r, centralSpec, true);
        }
    }

    if (GexfJS.params.showNodeLabels !== false) {
        if (_lblLayoutMode === "standard") {
            for (var i in GexfJS.graph.nodeList) {
                var _d = GexfJS.graph.nodeList[i];
                if (_d.visible && _d.withinFrame) {
                    if (i != _centralNode) {
                        var isFocalLbl = Boolean(GexfJS.params.activeNodes && GexfJS.params.activeNodes[_d.id]);
                        var isAnchorLbl = Boolean(GexfJS.params.anchorNodes && GexfJS.params.anchorNodes[_d.id]);
                        var isActiveLbl = isFocalLbl || isAnchorLbl;
                        var spotNodeLbl = (GexfJS.params.locusSpotlightActive && GexfJS.params.locusNodeSpotlight) ? GexfJS.params.locusNodeSpotlight[_d.id] : null;
                        var isSpotLbl = Boolean(spotNodeLbl && (spotNodeLbl.hasEvent || spotNodeLbl.hasRef));
                        var specLblObj = (hasSpecialtyMarkers && GexfJS.params.specialtyNodeMarkers) ? GexfJS.params.specialtyNodeMarkers[_d.id] : null;
                        var isSpecLbl = Boolean(specLblObj && specLblObj.colors && specLblObj.colors.length > 0);
                        var shouldBeGreyLbl = GexfJS.params.locusSpotlightActive
                            ? (!isSpotLbl && !isSpecLbl)
                            : (specFadeOnly
                                ? (!_d.isTag && !isSpecLbl)
                                : (isFadeMode && !_d.isTag && !isActiveLbl && !isSpecLbl));

                        // Suppress background node labels when focused on a single phenomenon locus to avoid clutter,
                        // EXCEPT when visiting a Specialty Gene locus where surrounding neighborhood gene labels provide essential genomic context.
                        var isSpecVisitStd = Boolean(GexfJS.params.specialtyLocusVisitActive);
                        var inFocusedStd = _hasFocusedLocusNodeSet ? Boolean(GexfJS.params.focusedLocusNodes[_d.id]) : isActiveLbl;
                        if (GexfJS.params.focusLocusActive && !isSpecVisitStd && !inFocusedStd && !isSpecLbl) {
                            continue;
                        }

                        var _fs = _d.coords.real.r * _textSizeFactor;
                        if (_d.isTag) {
                            if (_centralNode != -1) {
                                var _dist = Math.sqrt( Math.pow( _d.coords.real.x - _dnc.coords.real.x, 2 ) + Math.pow( _d.coords.real.y - _dnc.coords.real.y, 2 ) );
                                if (_dist > 80) {
                                    _fs = Math.max(_thresh + 2, _fs);
                                }
                            } else {
                                _fs = Math.max(_thresh + 2, _fs);
                            }
                        }

                        var _effThreshStd = isSpecVisitStd ? ((inFocusedStd || isSpecLbl) ? 2.5 : Math.min(_thresh, 6.0)) : _thresh;
                        if (_fs > _effThreshStd) {
                            var finalFs = Math.max(isSpecVisitStd ? 10 : 9, Math.floor(_fs * (GexfJS.params.labelSizeFactor || 1.0)));
                            GexfJS.ctxGraphe.font = (((isActiveLbl || isSpecLbl) && !shouldBeGreyLbl) ? "bold " : "") + finalFs + "px Arial";
                            GexfJS.ctxGraphe.textAlign = "center";
                            GexfJS.ctxGraphe.textBaseline = "middle";

                            var lblText = _d.label;
                            if (isSpotLbl && spotNodeLbl.featTag) {
                                lblText = lblText + " [" + spotNodeLbl.featTag + "]";
                            }
                            if (isSpecLbl && specLblObj.labelTag) {
                                lblText = lblText + " [" + specLblObj.labelTag + "]";
                            }

                            var hasCenterBadgeStd = Boolean(GexfJS.params.cnvNodeBadges && GexfJS.params.cnvNodeBadges[_d.id]);
                            var stdLblY = hasCenterBadgeStd ? (_d.coords.real.y + _d.coords.real.r + finalFs * 0.65 + 2) : _d.coords.real.y;

                            if (((isActiveLbl || isSpecLbl) && isFadeMode && !shouldBeGreyLbl) || (isSpecVisitStd && shouldBeGreyLbl)) {
                                GexfJS.ctxGraphe.fillStyle = _lblHaloCol;
                                GexfJS.ctxGraphe.fillText(lblText, _d.coords.real.x - 1, stdLblY);
                                GexfJS.ctxGraphe.fillText(lblText, _d.coords.real.x + 1, stdLblY);
                                GexfJS.ctxGraphe.fillText(lblText, _d.coords.real.x, stdLblY - 1);
                                GexfJS.ctxGraphe.fillText(lblText, _d.coords.real.x, stdLblY + 1);
                                if (shouldBeGreyLbl && isSpecVisitStd) {
                                    GexfJS.ctxGraphe.fillStyle = _lblOverride ? hexToRgbaStr(_lblOverride, 0.82) : "rgba(51, 65, 85, 0.86)";
                                } else if (_lblOverride) {
                                    GexfJS.ctxGraphe.fillStyle = _lblOverride;
                                } else if (isSpecLbl && (!isActiveLbl || isSpecVisitStd)) {
                                    GexfJS.ctxGraphe.fillStyle = specLblObj.primaryColor || "#b71c1c";
                                } else if (GexfJS.params.locusSpotlightActive && spotNodeLbl) {
                                    GexfJS.ctxGraphe.fillStyle = (spotNodeLbl.hasRef && !spotNodeLbl.hasEvent) ? "#01579b" : (GexfJS.params.highlightColorOverride || "#38006b");
                                } else {
                                    GexfJS.ctxGraphe.fillStyle = (isAnchorLbl && !isFocalLbl) ? "#1b5e20" : (GexfJS.params.highlightColorOverride || "#38006b");
                                }
                            } else if (shouldBeGreyLbl) {
                                GexfJS.ctxGraphe.fillStyle = isActiveLbl ? "rgba(110,120,130,0.65)" : "rgba(130,130,130,0.32)";
                            } else {
                                GexfJS.ctxGraphe.fillStyle = ( ( i != GexfJS.params.activeNode ) && _tagsMisEnValeur.length && ( ( !_d.isTag ) || ( _centralNode != -1 ) ) ? _lblDimCol : _lblBaseCol );
                            }
                            GexfJS.ctxGraphe.fillText(lblText, _d.coords.real.x, stdLblY);
                        }
                    }
                }
            }
            if (_centralNode != -1) {
                var _fsC = Math.max(_thresh + 2, _dnc.coords.real.r * _textSizeFactor) + 2;
                var finalFsC = _fsC * (GexfJS.params.labelSizeFactor || 1.0);
                GexfJS.ctxGraphe.font = "bold " + Math.floor( finalFsC ) + "px Arial";
                GexfJS.ctxGraphe.textAlign = "center";
                GexfJS.ctxGraphe.textBaseline = "middle";
                GexfJS.ctxGraphe.fillStyle = _lblHaloCol;
                GexfJS.ctxGraphe.fillText(_dnc.label, _dnc.coords.real.x - 2, _dnc.coords.real.y);
                GexfJS.ctxGraphe.fillText(_dnc.label, _dnc.coords.real.x + 2, _dnc.coords.real.y);
                GexfJS.ctxGraphe.fillText(_dnc.label, _dnc.coords.real.x, _dnc.coords.real.y - 2);
                GexfJS.ctxGraphe.fillText(_dnc.label, _dnc.coords.real.x, _dnc.coords.real.y + 2);
                GexfJS.ctxGraphe.fillStyle = _lblBaseCol;
                GexfJS.ctxGraphe.fillText(_dnc.label, _dnc.coords.real.x, _dnc.coords.real.y);
            }
        } else {
            // Non-overlapping label layouts: "stagger" (Vertical Stagger), "vertical" (-90 deg), or "angled" (-45 deg)
            // Layout positions are computed independent of hover state (_centralNode / nd.isTag) so labels stay stationary on mouseover.
            var labelItems = [];
            var obstacleCircles = [];

            for (var idxKey in GexfJS.graph.nodeList) {
                var nd = GexfJS.graph.nodeList[idxKey];
                if (!nd.visible || !nd.withinFrame) continue;
                var nIdx = parseInt(idxKey, 10);
                var isCentral = (nIdx == _centralNode);
                var isFocalL = Boolean(GexfJS.params.activeNodes && GexfJS.params.activeNodes[nd.id]);
                var isAnchorL = Boolean(GexfJS.params.anchorNodes && GexfJS.params.anchorNodes[nd.id]);
                var isActiveL = isFocalL || isAnchorL;
                var spotNodeL = (GexfJS.params.locusSpotlightActive && GexfJS.params.locusNodeSpotlight) ? GexfJS.params.locusNodeSpotlight[nd.id] : null;
                var isSpotL = Boolean(spotNodeL && (spotNodeL.hasEvent || spotNodeL.hasRef));
                var specNodeL = (hasSpecialtyMarkers && GexfJS.params.specialtyNodeMarkers) ? GexfJS.params.specialtyNodeMarkers[nd.id] : null;
                var isSpecL = Boolean(specNodeL && specNodeL.colors && specNodeL.colors.length > 0);
                var isImportantL = isActiveL || isSpecL;

                // Persistent (hover-invariant) foreground/background state for deterministic layout
                var layoutShouldGrey = GexfJS.params.locusSpotlightActive
                    ? (!isSpotL && !isSpecL)
                    : (specFadeOnly
                        ? !isSpecL
                        : (hasActiveNodes && !isImportantL));

                var isSpecVisitL = Boolean(GexfJS.params.specialtyLocusVisitActive);
                if (!layoutShouldGrey || isSpecVisitL || (!hasActiveNodes && !specFadeOnly)) {
                    obstacleCircles.push({
                        idx: nIdx,
                        x: nd.coords.real.x,
                        y: nd.coords.real.y,
                        r: nd.coords.real.r + 1.5
                    });
                }

                var baseRawFs = nd.coords.real.r * _textSizeFactor;
                var inFocusedL = _hasFocusedLocusNodeSet ? Boolean(GexfJS.params.focusedLocusNodes[nd.id]) : isActiveL;
                var effThreshL = isSpecVisitL ? ((inFocusedL || isSpecL) ? 2.5 : Math.min(_thresh, 6.0)) : _thresh;
                var baseEligible = (!GexfJS.params.focusLocusActive || isSpecVisitL || inFocusedL || isSpecL) && (baseRawFs > effThreshL);
                if (!baseEligible && !isCentral) {
                    continue;
                }

                // Visual state (may reflect hover highlight without altering layout coordinates)
                var shouldGreyL = isCentral ? false : (GexfJS.params.locusSpotlightActive
                    ? (!isSpotL && !isSpecL)
                    : (specFadeOnly
                        ? (!nd.isTag && !isSpecL)
                        : (isFadeMode && !nd.isTag && !isImportantL)));

                var minLblFs = isSpecVisitL ? 10 : 9;
                var layoutFs = Math.max(minLblFs, Math.floor((baseEligible ? baseRawFs : (Math.max(_thresh + 2, baseRawFs) + 2)) * (GexfJS.params.labelSizeFactor || 1.0)));
                var layoutBold = (isImportantL && !layoutShouldGrey);
                var layoutFont = (layoutBold ? "bold " : "") + layoutFs + "px Arial";

                var drawFs = layoutFs;
                var isBold = isCentral || (isImportantL && !shouldGreyL);
                var drawFont = (isBold ? "bold " : "") + drawFs + "px Arial";

                var textVal = nd.label || "";
                if (isSpotL && spotNodeL.featTag) {
                    textVal = textVal + " [" + spotNodeL.featTag + "]";
                }
                if (isSpecL && specNodeL.labelTag) {
                    textVal = textVal + " [" + specNodeL.labelTag + "]";
                }

                var fillCol = _lblBaseCol;
                var leaderCol = "rgba(100,116,139,0.52)";
                var useStrongHalo = isCentral || isSpecVisitL || (isImportantL && (isFadeMode || isSpecL) && !shouldGreyL);
                if (isCentral) {
                    fillCol = _lblBaseCol;
                    leaderCol = _lblOverride ? hexToRgbaStr(_lblOverride, 0.85) : "rgba(30,41,59,0.85)";
                } else if (isSpecL && (!isActiveL || isSpecVisitL) && !shouldGreyL) {
                    fillCol = _lblOverride || (specNodeL.primaryColor || "#b71c1c");
                    leaderCol = hexToRgbaStr(fillCol, 0.58);
                } else if (isActiveL && isFadeMode && !shouldGreyL) {
                    if (_lblOverride) {
                        fillCol = _lblOverride;
                    } else if (GexfJS.params.locusSpotlightActive && spotNodeL) {
                        fillCol = (spotNodeL.hasRef && !spotNodeL.hasEvent) ? "#01579b" : (GexfJS.params.highlightColorOverride || "#38006b");
                    } else {
                        fillCol = (isAnchorL && !isFocalL) ? "#1b5e20" : (GexfJS.params.highlightColorOverride || "#38006b");
                    }
                    leaderCol = hexToRgbaStr(fillCol, 0.52);
                } else if (shouldGreyL) {
                    if (isSpecVisitL) {
                        fillCol = _lblOverride ? hexToRgbaStr(_lblOverride, 0.82) : "rgba(51, 65, 85, 0.86)";
                        leaderCol = "rgba(100, 116, 139, 0.45)";
                    } else {
                        fillCol = isImportantL ? "rgba(110,120,130,0.65)" : "rgba(130,130,130,0.32)";
                        leaderCol = "rgba(148,163,184,0.22)";
                    }
                } else {
                    fillCol = ((nIdx != GexfJS.params.activeNode) && _tagsMisEnValeur.length && ((!nd.isTag) || (_centralNode != -1))) ? _lblDimCol : _lblBaseCol;
                    leaderCol = _lblOverride ? hexToRgbaStr(_lblOverride, 0.45) : "rgba(100,116,139,0.48)";
                }

                // layoutTier is strictly hover-invariant for all baseEligible nodes (tiers 1..3);
                // a hovered node that was below the zoom threshold gets tier 4 so it is placed last without perturbing existing labels.
                var layoutTier = baseEligible ? ((isImportantL && !layoutShouldGrey) ? 1 : (!layoutShouldGrey ? 2 : 3)) : 4;
                var drawTier = isCentral ? 0 : ((isImportantL && !shouldGreyL) ? 1 : (!shouldGreyL ? 2 : 3));

                labelItems.push({
                    nodeIdx: nIdx,
                    id: String(nd.id),
                    x: nd.coords.real.x,
                    y: nd.coords.real.y,
                    r: nd.coords.real.r,
                    baseX: (nd.coords.base && typeof nd.coords.base.x === "number") ? nd.coords.base.x : nd.coords.real.x,
                    baseY: (nd.coords.base && typeof nd.coords.base.y === "number") ? nd.coords.base.y : nd.coords.real.y,
                    baseEligible: baseEligible,
                    layoutShouldGrey: layoutShouldGrey,
                    isCentral: isCentral,
                    layoutFs: layoutFs,
                    layoutFont: layoutFont,
                    fs: drawFs,
                    font: drawFont,
                    text: textVal,
                    fillStyle: fillCol,
                    leaderStyle: leaderCol,
                    shouldBeGreyLbl: shouldGreyL,
                    useStrongHalo: useStrongHalo,
                    haloOffset: isCentral ? 2 : 1,
                    layoutTier: layoutTier,
                    drawTier: drawTier,
                    dirParity: -1
                });
            }

            // Assign deterministic alternating above/below parity along horizontal baseX order
            // Use hover-invariant baseEligible and layoutShouldGrey so parity never flips on mouseover
            var fgList = [];
            var bgList = [];
            for (var li = 0; li < labelItems.length; li++) {
                if (!labelItems[li].baseEligible) continue;
                if (labelItems[li].layoutShouldGrey) bgList.push(labelItems[li]);
                else fgList.push(labelItems[li]);
            }
            var sortByBaseX = function(a, b) {
                if (a.baseX !== b.baseX) return a.baseX - b.baseX;
                if (a.baseY !== b.baseY) return a.baseY - b.baseY;
                return a.id.localeCompare(b.id);
            };
            fgList.sort(sortByBaseX);
            bgList.sort(sortByBaseX);
            for (var fi = 0; fi < fgList.length; fi++) {
                fgList[fi].dirParity = (fi % 2 === 0) ? -1 : 1;
            }
            for (var bi = 0; bi < bgList.length; bi++) {
                bgList[bi].dirParity = (bi % 2 === 0) ? -1 : 1;
            }

            // Sort by hover-invariant placement priority (active -> normal -> faded -> hover-only tooltip, then left-to-right)
            labelItems.sort(function(a, b) {
                if (a.layoutTier !== b.layoutTier) return a.layoutTier - b.layoutTier;
                return sortByBaseX(a, b);
            });

            var placedRects = [];
            var rectsOverlap = function(r1, r2) {
                return !(r1.x2 < r2.x1 || r1.x1 > r2.x2 || r1.y2 < r2.y1 || r1.y1 > r2.y2);
            };
            var rectHitsRects = function(box) {
                for (var pi = 0; pi < placedRects.length; pi++) {
                    if (rectsOverlap(box, placedRects[pi])) return true;
                }
                return false;
            };
            var rectHitsNodes = function(box, selfNodeIdx) {
                for (var oi = 0; oi < obstacleCircles.length; oi++) {
                    var oc = obstacleCircles[oi];
                    if (oc.idx === selfNodeIdx) continue;
                    var cx = Math.max(box.x1, Math.min(oc.x, box.x2));
                    var cy = Math.max(box.y1, Math.min(oc.y, box.y2));
                    var dx = oc.x - cx;
                    var dy = oc.y - cy;
                    if ((dx * dx + dy * dy) < (oc.r * oc.r)) return true;
                }
                return false;
            };

            for (var k = 0; k < labelItems.length; k++) {
                var item = labelItems[k];
                GexfJS.ctxGraphe.font = item.layoutFont;
                var tw = GexfJS.ctxGraphe.measureText(item.text).width;
                var th = item.layoutFs;
                var nx = item.x;
                var ny = item.y;
                var nr = item.r;

                if (_lblLayoutMode === "vertical") {
                    var vPadX = 2;
                    var vPadY = 3;
                    var vBaseGap = nr + 5;
                    var vStepY = Math.min(Math.max(tw * 0.45, 16), 36);
                    var chosenV = null;
                    var fallbackV = null;
                    var dxShifts = [0, -(th + 3), (th + 3)];

                    for (var vt = 0; vt <= 8 && !chosenV; vt++) {
                        for (var dxi = 0; dxi < dxShifts.length && !chosenV; dxi++) {
                            var sSides = [item.dirParity, -item.dirParity];
                            for (var vsi = 0; vsi < 2; vsi++) {
                                var vSide = sSides[vsi];
                                var candX = nx + dxShifts[dxi];
                                var candY = ny + vSide * (vBaseGap + vt * vStepY);
                                var vbox = (vSide < 0)
                                    ? { x1: candX - th * 0.5 - vPadX, y1: candY - tw - vPadY, x2: candX + th * 0.5 + vPadX, y2: candY + vPadY }
                                    : { x1: candX - th * 0.5 - vPadX, y1: candY - vPadY, x2: candX + th * 0.5 + vPadX, y2: candY + tw + vPadY };
                                var hitLbl = rectHitsRects(vbox);
                                if (!hitLbl) {
                                    var hitNd = rectHitsNodes(vbox, item.nodeIdx);
                                    var vCand = {
                                        x: candX,
                                        y: candY,
                                        side: vSide,
                                        boxes: [vbox],
                                        textAlign: (vSide < 0) ? "left" : "right",
                                        angle: -Math.PI / 2
                                    };
                                    if (!fallbackV) fallbackV = vCand;
                                    if (!hitNd) {
                                        chosenV = vCand;
                                        break;
                                    }
                                }
                            }
                        }
                    }
                    var finalV = chosenV || fallbackV || {
                        x: nx,
                        y: ny + item.dirParity * vBaseGap,
                        side: item.dirParity,
                        boxes: [],
                        textAlign: (item.dirParity < 0) ? "left" : "right",
                        angle: -Math.PI / 2
                    };
                    for (var vbi = 0; vbi < finalV.boxes.length; vbi++) placedRects.push(finalV.boxes[vbi]);
                    item.drawX = finalV.x;
                    item.drawY = finalV.y;
                    item.textAlign = finalV.textAlign;
                    item.angle = finalV.angle;
                    var vDist = Math.sqrt(Math.pow(finalV.x - nx, 2) + Math.pow(finalV.y - ny, 2));
                    item.hasLeader = (vDist > nr + 8);
                    item.leaderX1 = nx;
                    item.leaderY1 = ny + finalV.side * (nr + 1.5);
                    item.leaderX2 = finalV.x;
                    item.leaderY2 = finalV.y - finalV.side * 2;
                } else if (_lblLayoutMode === "angled") {
                    var aBaseGap = nr + 5;
                    var aStepY = th + 7;
                    var cos45 = 0.7071;
                    var chosenA = null;
                    var fallbackA = null;

                    var buildAngledBoxes = function(ax, ay, aSide) {
                        // Approximate the -45 deg rotated rectangle with 4 axis-aligned sample boxes along its spine
                        var samples = [0.12, 0.38, 0.64, 0.88];
                        var dirSign = (aSide < 0) ? 1 : -1;
                        var halfBox = th * 0.52 + 1.5;
                        var boxes = [];
                        for (var si = 0; si < samples.length; si++) {
                            var distAlong = tw * samples[si];
                            var sx = ax + dirSign * distAlong * cos45;
                            var sy = ay - dirSign * distAlong * cos45;
                            boxes.push({
                                x1: sx - halfBox,
                                y1: sy - halfBox,
                                x2: sx + halfBox,
                                y2: sy + halfBox
                            });
                        }
                        return boxes;
                    };

                    for (var at = 0; at <= 10 && !chosenA; at++) {
                        var aSides = [item.dirParity, -item.dirParity];
                        for (var asi = 0; asi < 2; asi++) {
                            var aSide = aSides[asi];
                            var candAX = nx;
                            var candAY = ny + aSide * (aBaseGap + at * aStepY);
                            var aboxes = buildAngledBoxes(candAX, candAY, aSide);
                            var anyLblHit = false;
                            for (var abi = 0; abi < aboxes.length; abi++) {
                                if (rectHitsRects(aboxes[abi])) { anyLblHit = true; break; }
                            }
                            if (!anyLblHit) {
                                var anyNdHit = false;
                                for (var ani = 0; ani < aboxes.length; ani++) {
                                    if (rectHitsNodes(aboxes[ani], item.nodeIdx)) { anyNdHit = true; break; }
                                }
                                var aCand = {
                                    x: candAX,
                                    y: candAY,
                                    side: aSide,
                                    boxes: aboxes,
                                    textAlign: (aSide < 0) ? "left" : "right",
                                    angle: -Math.PI / 4
                                };
                                if (!fallbackA) fallbackA = aCand;
                                if (!anyNdHit) {
                                    chosenA = aCand;
                                    break;
                                }
                            }
                        }
                    }
                    var finalA = chosenA || fallbackA || {
                        x: nx,
                        y: ny + item.dirParity * aBaseGap,
                        side: item.dirParity,
                        boxes: [],
                        textAlign: (item.dirParity < 0) ? "left" : "right",
                        angle: -Math.PI / 4
                    };
                    for (var fabi = 0; fabi < finalA.boxes.length; fabi++) placedRects.push(finalA.boxes[fabi]);
                    item.drawX = finalA.x;
                    item.drawY = finalA.y;
                    item.textAlign = finalA.textAlign;
                    item.angle = finalA.angle;
                    var aGap = Math.abs(finalA.y - ny) - nr;
                    item.hasLeader = (aGap > 7);
                    item.leaderX1 = nx;
                    item.leaderY1 = ny + finalA.side * (nr + 1.5);
                    item.leaderX2 = finalA.x;
                    item.leaderY2 = finalA.y - finalA.side * 2;
                } else {
                    // Default non-overlapping mode: "stagger" (Vertical Stagger above/below path)
                    var hw = tw * 0.5 + 4;
                    var hh = th * 0.5 + 2;
                    var sBaseGap = nr + th * 0.62 + 3;
                    var sStepY = th + 5;
                    var chosenS = null;
                    var fallbackS = null;

                    for (var st = 0; st <= 14 && !chosenS; st++) {
                        var sSides = [item.dirParity, -item.dirParity];
                        for (var ssi = 0; ssi < 2; ssi++) {
                            var sSide = sSides[ssi];
                            var candSX = nx;
                            var candSY = ny + sSide * (sBaseGap + st * sStepY);
                            var sbox = {
                                x1: candSX - hw,
                                y1: candSY - hh,
                                x2: candSX + hw,
                                y2: candSY + hh
                            };
                            if (!rectHitsRects(sbox)) {
                                var hitSNd = rectHitsNodes(sbox, item.nodeIdx);
                                var sCand = {
                                    x: candSX,
                                    y: candSY,
                                    side: sSide,
                                    box: sbox
                                };
                                if (!fallbackS) fallbackS = sCand;
                                if (!hitSNd) {
                                    chosenS = sCand;
                                    break;
                                }
                            }
                        }
                    }
                    var finalS = chosenS || fallbackS;
                    if (!finalS) {
                        var fbY = ny + item.dirParity * sBaseGap;
                        finalS = {
                            x: nx,
                            y: fbY,
                            side: item.dirParity,
                            box: { x1: nx - hw, y1: fbY - hh, x2: nx + hw, y2: fbY + hh }
                        };
                    }
                    placedRects.push(finalS.box);
                    item.drawX = finalS.x;
                    item.drawY = finalS.y;
                    item.textAlign = "center";
                    item.angle = 0;
                    var edgeStartY = ny + finalS.side * (nr + 1.5);
                    var lblAttachY = finalS.y - finalS.side * (th * 0.55 + 1.5);
                    var leaderLen = Math.abs(lblAttachY - edgeStartY);
                    item.hasLeader = (leaderLen >= 3.5);
                    item.leaderX1 = nx;
                    item.leaderY1 = edgeStartY;
                    item.leaderX2 = finalS.x;
                    item.leaderY2 = lblAttachY;
                }
            }

            // Sort for rendering z-order (faded first, normal next, active next, hovered central node on top)
            // without changing any computed (drawX, drawY) coordinates
            var drawOrder = labelItems.slice();
            drawOrder.sort(function(a, b) {
                if (a.drawTier !== b.drawTier) return a.drawTier - b.drawTier;
                return sortByBaseX(a, b);
            });

            // Pass 1: Draw subtle leader lines behind all labels
            if (_showLeaders) {
                GexfJS.ctxGraphe.save();
                if (GexfJS.ctxGraphe.setLineDash) {
                    GexfJS.ctxGraphe.setLineDash([2, 2]);
                }
                for (var li1 = drawOrder.length - 1; li1 >= 0; li1--) {
                    var lItem = drawOrder[li1];
                    if (!lItem.hasLeader) continue;
                    GexfJS.ctxGraphe.lineWidth = lItem.isCentral ? 1.7 : 1.1;
                    GexfJS.ctxGraphe.strokeStyle = lItem.leaderStyle;
                    GexfJS.ctxGraphe.beginPath();
                    GexfJS.ctxGraphe.moveTo(lItem.leaderX1, lItem.leaderY1);
                    GexfJS.ctxGraphe.lineTo(lItem.leaderX2, lItem.leaderY2);
                    GexfJS.ctxGraphe.stroke();
                }
                if (GexfJS.ctxGraphe.setLineDash) {
                    GexfJS.ctxGraphe.setLineDash([]);
                }
                for (var li2 = drawOrder.length - 1; li2 >= 0; li2--) {
                    var dItem = drawOrder[li2];
                    if (!dItem.hasLeader) continue;
                    GexfJS.ctxGraphe.fillStyle = dItem.leaderStyle;
                    GexfJS.ctxGraphe.beginPath();
                    GexfJS.ctxGraphe.arc(dItem.leaderX2, dItem.leaderY2, dItem.isCentral ? 2.1 : 1.5, 0, Math.PI * 2, true);
                    GexfJS.ctxGraphe.closePath();
                    GexfJS.ctxGraphe.fill();
                }
                GexfJS.ctxGraphe.restore();
            }

            // Pass 2: Draw labels in stationary positions (faded first, active & central on top)
            for (var drawIdx = drawOrder.length - 1; drawIdx >= 0; drawIdx--) {
                var dLbl = drawOrder[drawIdx];
                GexfJS.ctxGraphe.save();
                GexfJS.ctxGraphe.font = dLbl.font;
                GexfJS.ctxGraphe.textAlign = dLbl.textAlign;
                GexfJS.ctxGraphe.textBaseline = "middle";

                if (dLbl.angle) {
                    GexfJS.ctxGraphe.translate(dLbl.drawX, dLbl.drawY);
                    GexfJS.ctxGraphe.rotate(dLbl.angle);
                    if (dLbl.isCentral) {
                        var cTwA = GexfJS.ctxGraphe.measureText(dLbl.text).width;
                        var cPadXA = 4;
                        var cPadYA = 2;
                        var rxA = (dLbl.textAlign === "left") ? -cPadXA : (-cTwA - cPadXA);
                        var ryA = -dLbl.fs * 0.5 - cPadYA;
                        GexfJS.ctxGraphe.fillStyle = "rgba(255, 255, 255, 0.94)";
                        GexfJS.ctxGraphe.strokeStyle = _lblOverride || (GexfJS.params.highlightColorOverride || "rgba(30, 41, 59, 0.75)");
                        GexfJS.ctxGraphe.lineWidth = 1.25;
                        GexfJS.ctxGraphe.beginPath();
                        GexfJS.ctxGraphe.rect(rxA, ryA, cTwA + cPadXA * 2, dLbl.fs + cPadYA * 2);
                        GexfJS.ctxGraphe.fill();
                        GexfJS.ctxGraphe.stroke();
                    } else if (dLbl.useStrongHalo || !dLbl.shouldBeGreyLbl) {
                        var hOff = dLbl.haloOffset;
                        GexfJS.ctxGraphe.fillStyle = _lblHaloCol;
                        GexfJS.ctxGraphe.fillText(dLbl.text, -hOff, 0);
                        GexfJS.ctxGraphe.fillText(dLbl.text, hOff, 0);
                        GexfJS.ctxGraphe.fillText(dLbl.text, 0, -hOff);
                        GexfJS.ctxGraphe.fillText(dLbl.text, 0, hOff);
                    }
                    GexfJS.ctxGraphe.fillStyle = dLbl.fillStyle;
                    GexfJS.ctxGraphe.fillText(dLbl.text, 0, 0);
                } else {
                    if (dLbl.isCentral) {
                        var cTw = GexfJS.ctxGraphe.measureText(dLbl.text).width;
                        var cPadX = 5;
                        var cPadY = 2.5;
                        var rx = dLbl.drawX - cTw * 0.5 - cPadX;
                        var ry = dLbl.drawY - dLbl.fs * 0.5 - cPadY;
                        GexfJS.ctxGraphe.fillStyle = "rgba(255, 255, 255, 0.94)";
                        GexfJS.ctxGraphe.strokeStyle = _lblOverride || (GexfJS.params.highlightColorOverride || "rgba(30, 41, 59, 0.75)");
                        GexfJS.ctxGraphe.lineWidth = 1.25;
                        GexfJS.ctxGraphe.beginPath();
                        GexfJS.ctxGraphe.rect(rx, ry, cTw + cPadX * 2, dLbl.fs + cPadY * 2);
                        GexfJS.ctxGraphe.fill();
                        GexfJS.ctxGraphe.stroke();
                    } else if (dLbl.useStrongHalo || !dLbl.shouldBeGreyLbl) {
                        var hOff2 = dLbl.haloOffset;
                        GexfJS.ctxGraphe.fillStyle = _lblHaloCol;
                        GexfJS.ctxGraphe.fillText(dLbl.text, dLbl.drawX - hOff2, dLbl.drawY);
                        GexfJS.ctxGraphe.fillText(dLbl.text, dLbl.drawX + hOff2, dLbl.drawY);
                        GexfJS.ctxGraphe.fillText(dLbl.text, dLbl.drawX, dLbl.drawY - hOff2);
                        GexfJS.ctxGraphe.fillText(dLbl.text, dLbl.drawX, dLbl.drawY + hOff2);
                    }
                    GexfJS.ctxGraphe.fillStyle = dLbl.fillStyle;
                    GexfJS.ctxGraphe.fillText(dLbl.text, dLbl.drawX, dLbl.drawY);
                }
                GexfJS.ctxGraphe.restore();
            }
        }
    }

    // Draw CNV paralog copy identifiers (e.g. "A1", "A2", "B1") centered inside marked nodes
    if (GexfJS.params.cnvNodeBadges && !jQuery.isEmptyObject(GexfJS.params.cnvNodeBadges)) {
        GexfJS.ctxGraphe.save();
        GexfJS.ctxGraphe.textAlign = "center";
        GexfJS.ctxGraphe.textBaseline = "middle";
        GexfJS.ctxGraphe.lineJoin = "round";
        for (var cbIdx in GexfJS.graph.nodeList) {
            var cbNode = GexfJS.graph.nodeList[cbIdx];
            if (!cbNode || !cbNode.visible || !cbNode.withinFrame || !cbNode.coords || !cbNode.coords.real) continue;
            var badgeStr = GexfJS.params.cnvNodeBadges[cbNode.id];
            if (!badgeStr) continue;
            var cbR = cbNode.coords.real.r;
            if (cbR < 2.8) continue;

            var cbSpot = (GexfJS.params.locusSpotlightActive && GexfJS.params.locusNodeSpotlight) ? GexfJS.params.locusNodeSpotlight[cbNode.id] : null;
            var cbIsSpot = Boolean(cbSpot && (cbSpot.hasEvent || cbSpot.hasRef));
            var cbDimmed = Boolean(GexfJS.params.locusSpotlightActive && !cbIsSpot && parseInt(cbIdx, 10) !== _centralNode);

            var cbFs = Math.max(8, Math.min(13, Math.round(cbR * 0.96)));
            GexfJS.ctxGraphe.font = "bold " + cbFs + "px Arial";
            GexfJS.ctxGraphe.lineWidth = cbDimmed ? 2.2 : 3.0;
            GexfJS.ctxGraphe.strokeStyle = cbDimmed ? "rgba(51, 65, 85, 0.78)" : "rgba(28, 7, 50, 0.94)";
            GexfJS.ctxGraphe.strokeText(badgeStr, cbNode.coords.real.x, cbNode.coords.real.y + 0.5);
            GexfJS.ctxGraphe.fillStyle = cbDimmed ? "rgba(241, 245, 249, 0.88)" : "#ffffff";
            GexfJS.ctxGraphe.fillText(badgeStr, cbNode.coords.real.x, cbNode.coords.real.y + 0.5);
        }
        GexfJS.ctxGraphe.restore();
    }

    // Draw live rubber-band selection box if active
    if (GexfJS.boxSelecting && GexfJS.selectionBox && GexfJS.mouseHasMoved) {
        var _sb = GexfJS.selectionBox;
        var _bx = Math.min(_sb.x1, _sb.x2),
            _by = Math.min(_sb.y1, _sb.y2),
            _bw = Math.abs(_sb.x2 - _sb.x1),
            _bh = Math.abs(_sb.y2 - _sb.y1);
        var _isSubBox = Boolean(GexfJS.boxSelectSubtract);
        GexfJS.ctxGraphe.save();
        GexfJS.ctxGraphe.fillStyle = _isSubBox ? "rgba(220, 38, 38, 0.11)" : "rgba(156, 39, 176, 0.12)";
        GexfJS.ctxGraphe.strokeStyle = _isSubBox ? "#dc2626" : "#8e24aa";
        GexfJS.ctxGraphe.lineWidth = 1.8;
        if (GexfJS.ctxGraphe.setLineDash) {
            GexfJS.ctxGraphe.setLineDash([6, 4]);
        }
        GexfJS.ctxGraphe.fillRect(_bx, _by, _bw, _bh);
        GexfJS.ctxGraphe.strokeRect(_bx, _by, _bw, _bh);
        GexfJS.ctxGraphe.restore();
    }

    // Draw live Paint Brush stroke hits & circular Brush cursor when Brush tool is active
    if (GexfJS.params.boxSelectMode && GexfJS.params.selectTool === "brush" && !GexfJS.spacePanActive) {
        var _isEraseNow = GexfJS.brushSelecting
            ? Boolean(GexfJS.brushIsErase)
            : (Boolean(GexfJS.params.brushEraseMode) !== Boolean(GexfJS.altKeyHeld));
        var _bRad = Math.max(4, GexfJS.params.brushRadius || 22);

        if (GexfJS.brushSelecting && Array.isArray(GexfJS.brushHitList) && GexfJS.brushHitList.length > 0) {
            GexfJS.ctxGraphe.save();
            GexfJS.ctxGraphe.fillStyle = _isEraseNow ? "rgba(220, 38, 38, 0.30)" : "rgba(142, 36, 170, 0.34)";
            GexfJS.ctxGraphe.strokeStyle = _isEraseNow ? "#dc2626" : "#8e24aa";
            GexfJS.ctxGraphe.lineWidth = 1.8;
            for (var bhi = 0; bhi < GexfJS.brushHitList.length; bhi++) {
                var bhNode = GexfJS.graph.nodeList[GexfJS.brushHitList[bhi]];
                if (!bhNode || !bhNode.coords || !bhNode.coords.actual) continue;
                var bhc = bhNode.coords.actual;
                var bhr = Math.max(3.2, (bhc.r || 1.5) + 2.2);
                GexfJS.ctxGraphe.beginPath();
                GexfJS.ctxGraphe.arc(bhc.x, bhc.y, bhr, 0, Math.PI * 2, true);
                GexfJS.ctxGraphe.closePath();
                GexfJS.ctxGraphe.fill();
                GexfJS.ctxGraphe.stroke();
            }
            GexfJS.ctxGraphe.restore();
        }

        if (GexfJS.mousePosition) {
            var bmx = GexfJS.mousePosition.x;
            var bmy = GexfJS.mousePosition.y;
            GexfJS.ctxGraphe.save();
            GexfJS.ctxGraphe.fillStyle = _isEraseNow ? "rgba(220, 38, 38, 0.10)" : "rgba(142, 36, 170, 0.11)";
            GexfJS.ctxGraphe.strokeStyle = _isEraseNow ? "rgba(220, 38, 38, 0.88)" : "rgba(142, 36, 170, 0.88)";
            GexfJS.ctxGraphe.lineWidth = 1.7;
            if (GexfJS.ctxGraphe.setLineDash) {
                GexfJS.ctxGraphe.setLineDash(_isEraseNow ? [4, 3] : [6, 3]);
            }
            GexfJS.ctxGraphe.beginPath();
            GexfJS.ctxGraphe.arc(bmx, bmy, _bRad, 0, Math.PI * 2, true);
            GexfJS.ctxGraphe.closePath();
            GexfJS.ctxGraphe.fill();
            GexfJS.ctxGraphe.stroke();
            if (GexfJS.ctxGraphe.setLineDash) GexfJS.ctxGraphe.setLineDash([]);
            // Center + / - reticle
            GexfJS.ctxGraphe.lineWidth = 1.5;
            GexfJS.ctxGraphe.beginPath();
            GexfJS.ctxGraphe.moveTo(bmx - 4, bmy);
            GexfJS.ctxGraphe.lineTo(bmx + 4, bmy);
            if (!_isEraseNow) {
                GexfJS.ctxGraphe.moveTo(bmx, bmy - 4);
                GexfJS.ctxGraphe.lineTo(bmx, bmy + 4);
            }
            GexfJS.ctxGraphe.stroke();
            GexfJS.ctxGraphe.restore();
        }
    }

    // Draw live collinear Strand preview highlight & node-count pill when hovering a node in Strand tool mode
    if (GexfJS.params.boxSelectMode && GexfJS.params.selectTool === "strand" && !GexfJS.spacePanActive && GexfJS.params.activeNode != -1) {
        var _stIndices = computeCollinearStrand(GexfJS.params.activeNode);
        if (_stIndices.length > 0) {
            var _stSubtract = Boolean(GexfJS.altKeyHeld);
            GexfJS.ctxGraphe.save();
            GexfJS.ctxGraphe.fillStyle = _stSubtract ? "rgba(220, 38, 38, 0.28)" : "rgba(14, 165, 233, 0.28)";
            GexfJS.ctxGraphe.strokeStyle = _stSubtract ? "#dc2626" : "#0284c7";
            GexfJS.ctxGraphe.lineWidth = 1.8;
            for (var sti = 0; sti < _stIndices.length; sti++) {
                var stNode = GexfJS.graph.nodeList[_stIndices[sti]];
                if (!stNode || !stNode.withinFrame || !stNode.coords || !stNode.coords.actual) continue;
                var stc = stNode.coords.actual;
                var str = Math.max(3.2, (stc.r || 1.5) + 2.2);
                GexfJS.ctxGraphe.beginPath();
                GexfJS.ctxGraphe.arc(stc.x, stc.y, str, 0, Math.PI * 2, true);
                GexfJS.ctxGraphe.closePath();
                GexfJS.ctxGraphe.fill();
                GexfJS.ctxGraphe.stroke();
            }
            if (GexfJS.mousePosition) {
                var stTxt = (_stSubtract ? "Remove strand: " : "Strand: ") + _stIndices.length + (_stIndices.length === 1 ? " node" : " nodes");
                GexfJS.ctxGraphe.font = "bold 11.5px Helvetica, Arial, sans-serif";
                var stW = GexfJS.ctxGraphe.measureText(stTxt).width + 14;
                var stX = Math.min(GexfJS.graphZone.width - stW - 8, GexfJS.mousePosition.x + 14);
                var stY = Math.max(12, GexfJS.mousePosition.y - 26);
                GexfJS.ctxGraphe.fillStyle = "rgba(15, 23, 42, 0.88)";
                GexfJS.ctxGraphe.beginPath();
                GexfJS.ctxGraphe.rect(stX, stY, stW, 20);
                GexfJS.ctxGraphe.fill();
                GexfJS.ctxGraphe.fillStyle = "#ffffff";
                GexfJS.ctxGraphe.textAlign = "left";
                GexfJS.ctxGraphe.textBaseline = "middle";
                GexfJS.ctxGraphe.fillText(stTxt, stX + 7, stY + 10.5);
            }
            GexfJS.ctxGraphe.restore();
        }
    }
    
    GexfJS.ctxMini.putImageData(GexfJS.imageMini, 0, 0);
    if (hasSpecialtyMarkers && GexfJS.params.specialtyNodeMarkers) {
        GexfJS.ctxMini.save();
        for (var smNid in GexfJS.params.specialtyNodeMarkers) {
            var smEntry = GexfJS.params.specialtyNodeMarkers[smNid];
            if (!smEntry || !smEntry.colors || !smEntry.colors.length) continue;
            var smNIdx = (typeof smEntry.nodeIndex === "number") ? smEntry.nodeIndex : GexfJS.graph.nodeIndexById.indexOf(String(smNid));
            var smNode = (smNIdx >= 0) ? GexfJS.graph.nodeList[smNIdx] : null;
            if (!smNode || smNode.filteredOut || !smNode.coords || !smNode.coords.base) continue;
            var mx = smNode.coords.base.x * GexfJS.overviewScale;
            var my = smNode.coords.base.y * GexfJS.overviewScale;
            GexfJS.ctxMini.fillStyle = smEntry.primaryColor || smEntry.colors[0];
            GexfJS.ctxMini.strokeStyle = "#ffffff";
            GexfJS.ctxMini.lineWidth = 0.9;
            GexfJS.ctxMini.beginPath();
            GexfJS.ctxMini.arc(mx, my, 2.5, 0, Math.PI * 2, true);
            GexfJS.ctxMini.closePath();
            GexfJS.ctxMini.fill();
            GexfJS.ctxMini.stroke();
        }
        GexfJS.ctxMini.restore();
    }
    var _r = GexfJS.overviewScale / GexfJS.echelleGenerale,
        _x = - _r * GexfJS.decalageX,
        _y = - _r * GexfJS.decalageY,
        _w = _r * GexfJS.graphZone.width,
        _h = _r * GexfJS.graphZone.height;
    
    GexfJS.ctxMini.strokeStyle = "rgb(220,0,0)";
    GexfJS.ctxMini.lineWidth = 3;
    GexfJS.ctxMini.fillStyle = "rgba(120,120,120,0.2)";
    GexfJS.ctxMini.beginPath();
    GexfJS.ctxMini.fillRect( _x, _y, _w, _h );
    GexfJS.ctxMini.strokeRect( _x, _y, _w, _h );
}

function escapeSearchHtml(str) {
    return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function escapeRegExpToken(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightSearchText(text, tokens) {
    var raw = String(text == null ? "" : text);
    if (!raw || !tokens || !tokens.length) return escapeSearchHtml(raw);
    var validTokens = [];
    for (var i = 0; i < tokens.length; i++) {
        if (tokens[i]) validTokens.push(escapeRegExpToken(tokens[i]));
    }
    if (!validTokens.length) return escapeSearchHtml(raw);
    validTokens.sort(function(a, b) { return b.length - a.length; });
    var pattern = new RegExp("(" + validTokens.join("|") + ")", "ig");
    var parts = raw.split(pattern);
    var out = "";
    for (var j = 0; j < parts.length; j++) {
        var part = parts[j];
        if (!part) continue;
        if (j % 2 === 1) {
            out += '<b class="ac-match">' + escapeSearchHtml(part) + '</b>';
        } else {
            out += escapeSearchHtml(part);
        }
    }
    return out;
}

function searchGraphNodes(rawQuery) {
    if (!GexfJS.graph || !GexfJS.graph.nodeList) return [];
    var q = $.trim(String(rawQuery || "")).toLowerCase();
    if (!q) return [];
    var tokens = q.split(/\s+/);
    var validTokens = [];
    for (var t = 0; t < tokens.length; t++) {
        if (tokens[t]) validTokens.push(tokens[t]);
    }
    if (!validTokens.length) return [];

    var results = [];
    var nodeList = GexfJS.graph.nodeList;
    for (var i = 0; i < nodeList.length; i++) {
        var _d = nodeList[i];
        if (!_d) continue;
        var meta = _d.searchMeta || {
            label: String(_d.label || ""),
            labelLower: String(_d.label || "").toLowerCase(),
            id: String(_d.id || ""),
            idLower: String(_d.id || "").toLowerCase(),
            family: "",
            familyLower: "",
            func: "",
            funcLower: "",
            block: "",
            blockLower: "",
            genomeCount: _d.genomes ? Object.keys(_d.genomes).length : 0,
            featureCount: _d.featureIds ? _d.featureIds.length : 0
        };

        var allTokensMatch = true;
        var matchedFeat = "";
        for (var tk = 0; tk < validTokens.length; tk++) {
            var tok = validTokens[tk];
            var inMain = (meta.labelLower.indexOf(tok) !== -1) ||
                         (meta.idLower.indexOf(tok) !== -1) ||
                         (meta.familyLower && meta.familyLower.indexOf(tok) !== -1) ||
                         (meta.funcLower && meta.funcLower.indexOf(tok) !== -1) ||
                         (meta.blockLower && meta.blockLower.indexOf(tok) !== -1);
            var inFeat = false;
            if (!inMain && _d.featureIdsLower && _d.featureIdsLower.length) {
                for (var fi = 0; fi < _d.featureIdsLower.length; fi++) {
                    if (_d.featureIdsLower[fi].indexOf(tok) !== -1) {
                        inFeat = true;
                        if (!matchedFeat) matchedFeat = _d.featureIds[fi];
                        break;
                    }
                }
            }
            if (!inMain && !inFeat) {
                allTokensMatch = false;
                break;
            }
        }
        if (!allTokensMatch) continue;

        var score = 0;
        if (meta.labelLower === q || meta.idLower === q || (meta.familyLower && meta.familyLower === q)) {
            score += 1000;
        } else if (meta.labelLower.indexOf(q) === 0 || meta.idLower.indexOf(q) === 0 || (meta.familyLower && meta.familyLower.indexOf(q) === 0)) {
            score += 600;
        } else if (meta.labelLower.indexOf(q) !== -1) {
            score += 350;
        } else if (meta.idLower.indexOf(q) !== -1 || (meta.familyLower && meta.familyLower.indexOf(q) !== -1)) {
            score += 250;
        } else if (matchedFeat) {
            score += 180;
        } else {
            score += 120;
        }

        if (!_d.filteredOut) score += 50;
        score += Math.min(40, meta.genomeCount || 0);

        results.push({
            nodeIndex: i,
            node: _d,
            meta: meta,
            matchedFeature: matchedFeat,
            score: score
        });
    }

    results.sort(function(a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return a.nodeIndex - b.nodeIndex;
    });
    return results;
}

function hoverAC() {
    var _items = $("#autocomplete li.ac-item");
    _items.removeClass("hover");
    var _cur = $("#liac_" + GexfJS.autoCompletePosition);
    if (_cur.length) {
        _cur.addClass("hover");
        var nIdx = parseInt(_cur.attr("data-node-index"), 10);
        if (!isNaN(nIdx)) {
            GexfJS.params.activeNode = nIdx;
            if (GexfJS.oldParams) delete GexfJS.oldParams.zoomLevel;
        }
        var el = _cur[0];
        if (el && el.scrollIntoView) {
            try { el.scrollIntoView({ block: "nearest" }); } catch (e) {}
        }
    }
}

function changePosAC(_n) {
    GexfJS.autoCompletePosition = _n;
    hoverAC();
}

function selectSearchResult(_nodeIndex) {
    var idx = parseInt(_nodeIndex, 10);
    if (isNaN(idx) || !GexfJS.graph || !GexfJS.graph.nodeList[idx]) return false;
    var _d = GexfJS.graph.nodeList[idx];
    $("#autocomplete").hide();
    $("#searchinput").val(_d.label || _d.id).removeClass("grey");
    $("#searchclear").css("display", "inline-flex");
    GexfJS.dernierAC = String(_d.label || _d.id).toLowerCase();
    displayNode(idx, true);
    return false;
}

function selectAllSearchMatches() {
    var matches = GexfJS.lastSearchMatches || [];
    if (!matches.length || !GexfJS.graph) return false;
    var indices = [];
    var sumX = 0, sumY = 0, countCoords = 0;
    for (var i = 0; i < matches.length; i++) {
        var idx = matches[i].nodeIndex;
        indices.push(idx);
        var n = GexfJS.graph.nodeList[idx];
        if (n && n.coords && n.coords.base) {
            sumX += n.coords.base.x;
            sumY += n.coords.base.y;
            countCoords++;
        }
    }
    $("#autocomplete").hide();
    if (countCoords > 0) {
        GexfJS.params.centreX = sumX / countCoords;
        GexfJS.params.centreY = sumY / countCoords;
        if (GexfJS.oldParams) delete GexfJS.oldParams.zoomLevel;
    }
    if (indices.length === 1) {
        displayNode(indices[0], true);
    } else if (window.onBoxSelectNodes) {
        window.onBoxSelectNodes(indices, false);
    } else {
        displayNode(indices[0], true);
    }
    return false;
}

function clearGraphSearch(_resetSelection) {
    $("#searchinput").val("").removeClass("grey");
    $("#searchclear").hide();
    $("#autocomplete").hide().empty();
    GexfJS.dernierAC = "";
    GexfJS.lastSearchMatches = [];
    GexfJS.params.activeNode = -1;
    if (_resetSelection) {
        displayNode(-1);
    } else if (GexfJS.oldParams) {
        delete GexfJS.oldParams.zoomLevel;
    }
    $("#searchinput").focus();
    return false;
}

function updateAutoComplete(_sender) {
    var rawVal = String($(_sender).val() || "");
    var _val = $.trim(rawVal).toLowerCase();
    var _ac = $("#autocomplete");
    $("#searchclear").css("display", rawVal.length > 0 ? "inline-flex" : "none");

    if (!_val) {
        GexfJS.dernierAC = "";
        GexfJS.lastSearchMatches = [];
        _ac.hide().empty();
        return;
    }

    if (_val != GexfJS.dernierAC || _ac.html() == "") {
        GexfJS.dernierAC = _val;
        var tokens = _val.split(/\s+/);
        var matches = searchGraphNodes(_val);
        GexfJS.lastSearchMatches = matches;

        if (matches.length === 0) {
            _ac.html(
                '<div class="ac-container">' +
                '<div class="ac-empty">No matching nodes found for <b>&ldquo;' + escapeSearchHtml(rawVal) + '&rdquo;</b></div>' +
                '</div>'
            );
            _ac.show();
            return;
        }

        var maxItems = 25;
        var shownCount = Math.min(matches.length, maxItems);
        var countText = matches.length > maxItems
            ? ('Showing top <b>' + shownCount + '</b> of <b>' + matches.length + '</b> matches')
            : ('Found <b>' + matches.length + '</b> matching ' + (matches.length === 1 ? 'node' : 'nodes'));

        var _strAC = '<div class="ac-container">';
        _strAC += '<div class="ac-header">';
        _strAC += '<span class="ac-count">' + countText + '</span>';
        if (matches.length > 1) {
            _strAC += '<a href="#" class="ac-select-all" onclick="return selectAllSearchMatches();" title="Select and highlight all ' + matches.length + ' matching nodes on the graph (or press Shift+Enter)">Select All (' + matches.length + ')</a>';
        }
        _strAC += '</div>';
        _strAC += '<ul class="ac-list">';

        for (var k = 0; k < shownCount; k++) {
            var m = matches[k];
            var idx = m.nodeIndex;
            var _d = m.node;
            var meta = m.meta;
            var titleHtml = highlightSearchText(_d.label || _d.id, tokens);

            var subBadges = [];
            if (meta.id && meta.id !== meta.label) {
                subBadges.push('<span class="ac-badge ac-badge-id">ID: ' + highlightSearchText(meta.id, tokens) + '</span>');
            }
            if (meta.family && meta.family !== meta.label && meta.family !== meta.id) {
                subBadges.push('<span class="ac-badge ac-badge-fam">' + highlightSearchText(meta.family, tokens) + '</span>');
            }
            if (meta.block) {
                subBadges.push('<span class="ac-badge ac-badge-block">' + highlightSearchText(meta.block, tokens) + '</span>');
            }
            if (meta.genomeCount > 0) {
                subBadges.push('<span class="ac-badge ac-badge-gen">' + meta.genomeCount + ' gen</span>');
            }
            if (m.matchedFeature) {
                subBadges.push('<span class="ac-badge ac-badge-feat">Feature: ' + highlightSearchText(m.matchedFeature, tokens) + '</span>');
            }
            if (_d.filteredOut) {
                subBadges.push('<span class="ac-badge ac-badge-filtered">Filtered</span>');
            }

            _strAC += '<li id="liac_' + k + '" class="ac-item" data-node-index="' + idx + '" onmouseover="changePosAC(' + k + ')">';
            _strAC += '<a href="#" onclick="return selectSearchResult(' + idx + ');">';
            _strAC += '<div class="ac-row-top">';
            _strAC += '<span class="ac-color-dot" style="background:' + (_d.color && _d.color.base ? _d.color.base : '#888') + ';"></span>';
            _strAC += '<span class="ac-title">' + titleHtml + '</span>';
            _strAC += '</div>';
            if (subBadges.length > 0) {
                _strAC += '<div class="ac-row-sub">' + subBadges.join(' ') + '</div>';
            }
            _strAC += '</a></li>';
        }
        _strAC += '</ul></div>';
        GexfJS.autoCompletePosition = 0;
        _ac.html(_strAC);
    }
    hoverAC();
    _ac.show();
}

function updateButtonStates() {
    $("#lensButton").attr("class",GexfJS.params.useLens?"":"off")
        .attr("title", strLang( GexfJS.params.useLens ? "lensOff" : "lensOn" ) );

    var edgeBtnClass = "";
    var edgeBtnTitle = "";
    if (!GexfJS.params.showEdges) {
        edgeBtnClass = "off";
        edgeBtnTitle = strLang("edgeOn") + " (Cmd/Ctrl+Click: show intra-replicon edges only)";
    } else if (GexfJS.params.hideCrossRepliconEdges) {
        edgeBtnClass = "intra-only";
        edgeBtnTitle = "Cross-replicon edges hidden (Click: hide all edges \u00b7 Cmd/Ctrl+Click: show all edges)";
    } else {
        edgeBtnClass = "";
        edgeBtnTitle = strLang("edgeOff") + " (Cmd/Ctrl+Click: hide cross-replicon edges)";
    }
    $("#edgesButton").attr("class", edgeBtnClass).attr("title", edgeBtnTitle);

    var _crossChk = document.getElementById("gexfCrossEdgesToggle");
    if (_crossChk) {
        _crossChk.checked = !GexfJS.params.hideCrossRepliconEdges;
    }
}

function setParams(paramlist) {
    for (var i in paramlist) {
        GexfJS.params[i] = paramlist[i];
    }
    GexfJS.params.patric_on= true;
}

function startGraphViewer(data){
    
    var lang = (
        typeof GexfJS.params.language != "undefined" && GexfJS.params.language
        ? GexfJS.params.language
        : (
            navigator.language
            ? navigator.language.substr(0,2).toLowerCase()
            : (
                navigator.userLanguage
                ? navigator.userLanguage.substr(0,2).toLowerCase()
                : "en"
            )
        )
    );
    GexfJS.lang = (GexfJS.i18n[lang] ? lang : "en");
    
    if ( !document.createElement('canvas').getContext ) {
        $("#bulle").html('<p><b>' + strLang("browserErr") + '</b></p>');
        return;
    }
    
    updateButtonStates();
    
    GexfJS.ctxGraphe = document.getElementById('carte').getContext('2d');
    GexfJS.ctxMini = document.getElementById('overview').getContext('2d');
    updateWorkspaceBounds();
    
    initializeMap(data);
    
    window.onhashchange = initializeMap;
    
    $("#searchinput")
        .off("focus keyup keydown input")
        .focus(function() {
            if ( $(this).is('.grey') ) {
                $(this).val('').removeClass('grey');
            }
            if ($.trim($(this).val()) !== "") {
                updateAutoComplete(this);
            }
        })
        .on("input", function() {
            updateAutoComplete(this);
        })
        .keydown(function(evt){
            var _l = $("#autocomplete li.ac-item").length;
            switch (evt.keyCode) {
                case 40 :
                    if (_l > 0) {
                        if (GexfJS.autoCompletePosition < _l - 1) {
                            GexfJS.autoCompletePosition++;
                        } else {
                            GexfJS.autoCompletePosition = 0;
                        }
                        hoverAC();
                    }
                    return false;
                case 38 :
                    if (_l > 0) {
                        if (GexfJS.autoCompletePosition > 0) {
                            GexfJS.autoCompletePosition--;
                        } else {
                            GexfJS.autoCompletePosition = _l - 1;
                        }
                        hoverAC();
                    }
                    return false;
                case 27 :
                    $("#autocomplete").hide();
                    return false;
                case 13 :
                    evt.preventDefault();
                    if (evt.shiftKey && GexfJS.lastSearchMatches && GexfJS.lastSearchMatches.length > 1) {
                        selectAllSearchMatches();
                        return false;
                    }
                    if ($("#autocomplete").is(":visible")) {
                        var _liac = $("#liac_" + GexfJS.autoCompletePosition);
                        if (_liac.length) {
                            var selIdx = parseInt(_liac.attr("data-node-index"), 10);
                            if (!isNaN(selIdx)) {
                                selectSearchResult(selIdx);
                                return false;
                            }
                        }
                    }
                    $("#recherche").submit();
                    return false;
            }
        });
    $("#searchclear")
        .off("click")
        .click(function(evt) {
            evt.preventDefault();
            evt.stopPropagation();
            clearGraphSearch(false);
            return false;
        });
    $("#recherche")
        .off("submit")
        .submit(function(evt) {
            if (evt && evt.preventDefault) evt.preventDefault();
            if (GexfJS.graph) {
                var qVal = $.trim($("#searchinput").val() || "");
                if (!qVal) return false;
                var matches = (GexfJS.lastSearchMatches && GexfJS.dernierAC === qVal.toLowerCase())
                    ? GexfJS.lastSearchMatches
                    : searchGraphNodes(qVal);
                if (matches && matches.length > 0) {
                    var pos = (GexfJS.autoCompletePosition >= 0 && GexfJS.autoCompletePosition < matches.length)
                        ? GexfJS.autoCompletePosition
                        : 0;
                    selectSearchResult(matches[pos].nodeIndex);
                }
            }
            return false;
        });
    $(document)
        .off("mousedown.gexfSearchClose")
        .on("mousedown.gexfSearchClose", function(evt) {
            if (!$(evt.target).closest("#recherche, #autocomplete").length) {
                $("#autocomplete").hide();
            }
        });
    $("#carte")
        .off("mousemove click dblclick mousedown mouseup mouseout")
        .mousemove(onGraphMove)
        .click(onGraphClick)
        .dblclick(onGraphDblClick)
        .mousedown(startMove)
        .mouseup(endMove)
        .mouseout(function() {
            GexfJS.mousePosition = null;
            endMove();
            GexfJS.suppressNextClick = false;
            if (GexfJS.oldParams) delete GexfJS.oldParams.zoomLevel;
        })
        .mousewheel(onGraphScroll);
    $("#overview")
        .mousemove(onOverviewMove)
        .mousedown(startMove)
        .mouseup(endMove)
        .mouseout(endMove)
        .mousewheel(onGraphScroll);
    $("#zoomMinusButton").click(function() {
        GexfJS.params.zoomLevel = Math.max( GexfJS.minZoom, GexfJS.params.zoomLevel - 1);
        $("#zoomSlider").slider("value",GexfJS.params.zoomLevel);
        return false;
    })
        .attr("title", strLang("zoomOut"));
    $("#zoomPlusButton").click(function() {
        GexfJS.params.zoomLevel = Math.min( GexfJS.maxZoom, GexfJS.params.zoomLevel + 1);
        $("#zoomSlider").slider("value",GexfJS.params.zoomLevel);
        return false;
    })
        .attr("title", strLang("zoomIn"));
    $(document).click(function(evt) {
        $("#autocomplete").slideUp();
    });
    $("#autocomplete").css({
        top: ( $("#searchinput").offset().top + $("#searchinput").outerHeight() ) + "px",
        left: $("#searchinput").offset().left + "px"
    });
    $("#lensButton").click(function () {
        GexfJS.params.useLens = !GexfJS.params.useLens;
        updateButtonStates();
        return false;
    });
    $("#edgesButton").click(function (evt) {
        var isMod = Boolean(evt && (evt.metaKey || evt.ctrlKey));
        if (isMod) {
            if (!GexfJS.params.showEdges) {
                GexfJS.params.showEdges = true;
                GexfJS.params.hideCrossRepliconEdges = true;
            } else {
                GexfJS.params.hideCrossRepliconEdges = !GexfJS.params.hideCrossRepliconEdges;
            }
        } else {
            if (GexfJS.params.showEdges) {
                GexfJS.params.showEdges = false;
                GexfJS.params.hideCrossRepliconEdges = false;
            } else {
                GexfJS.params.showEdges = true;
                GexfJS.params.hideCrossRepliconEdges = false;
            }
        }
        if (GexfJS.oldParams) delete GexfJS.oldParams.zoomLevel;
        updateButtonStates();
        if (evt && evt.preventDefault) evt.preventDefault();
        return false;
    });
	$("#aUnfold").click(function() {
		// Determine if we are opening or closing based on current class
		var isGraphSmall = $(this).hasClass("rightarrow");
		
		// We animate the 'right' property because the panel is anchored to the right.
		var _params = {
			right: isGraphSmall ? "-250px" : "0px" // Hide off-screen right (-250px) or show (0px)
		};

		$("#leftcolumn").animate(_params, 500, function() {
			// Toggle the arrow icon class
			$("#aUnfold").toggleClass("rightarrow").toggleClass("leftarrow");
			
			// Trigger a resize so the canvas fills the new space
			if (window.updateWorkspaceBounds) { 
				// In Dojo we rely on the widget resize, but here we can just update global vars
				// or trigger a window resize event to let GEXFView.js handle it.
				window.dispatchEvent(new Event('resize'));
			}
		});
		return false;
	});
}
