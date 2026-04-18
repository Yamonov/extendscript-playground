#target illustrator

$.global.LinkPanelSnippet = (function () {
    "use strict";

    var C;
    var xmpReady = false;
    var NFD2_NFC_SRC =
        "A\u0300A\u0301A\u0302A\u0303A\u0308A\u030AC\u0327E\u0300E\u0301E\u0302E\u0308I\u0300" +
        "I\u0301I\u0302I\u0308N\u0303O\u0300O\u0301O\u0302O\u0303O\u0308U\u0300U\u0301U\u0302" +
        "U\u0308Y\u0301a\u0300a\u0301a\u0302a\u0303a\u0308a\u030Ac\u0327e\u0300e\u0301e\u0302" +
        "e\u0308i\u0300i\u0301i\u0302i\u0308n\u0303o\u0300o\u0301o\u0302o\u0303o\u0308u\u0300" +
        "u\u0301u\u0302u\u0308y\u0301y\u0308A\u0304a\u0304A\u0306a\u0306A\u0328a\u0328C\u0301" +
        "c\u0301C\u0302c\u0302C\u0307c\u0307C\u030Cc\u030CD\u030Cd\u030CE\u0304e\u0304E\u0306" +
        "e\u0306E\u0307e\u0307E\u0328e\u0328E\u030Ce\u030CG\u0302g\u0302G\u0306g\u0306G\u0307" +
        "g\u0307G\u0327g\u0327H\u0302h\u0302I\u0303i\u0303I\u0304i\u0304I\u0306i\u0306I\u0328" +
        "i\u0328I\u0307J\u0302j\u0302K\u0327k\u0327L\u0301l\u0301L\u0327l\u0327L\u030Cl\u030C" +
        "N\u0301n\u0301N\u0327n\u0327N\u030Cn\u030CO\u0304o\u0304O\u0306o\u0306O\u030Bo\u030B" +
        "R\u0301r\u0301R\u0327r\u0327R\u030Cr\u030CS\u0301s\u0301S\u0302s\u0302S\u0327s\u0327" +
        "S\u030Cs\u030CT\u0327t\u0327T\u030Ct\u030CU\u0303u\u0303U\u0304u\u0304U\u0306u\u0306" +
        "U\u030Au\u030AU\u030Bu\u030BU\u0328u\u0328W\u0302w\u0302Y\u0302y\u0302Y\u0308Z\u0301" +
        "z\u0301Z\u0307z\u0307Z\u030Cz\u030CO\u031Bo\u031BU\u031Bu\u031BA\u030Ca\u030CI\u030C" +
        "i\u030CO\u030Co\u030CU\u030Cu\u030C\u00C6\u0304\u00E6\u0304G\u030Cg\u030CK\u030Ck\u030CO\u0328" +
        "o\u0328\u01B7\u030C\u0292\u030Cj\u030CG\u0301g\u0301N\u0300n\u0300\u00C6\u0301\u00E6\u0301\u00D8\u0301\u00F8\u0301" +
        "A\u030Fa\u030FA\u0311a\u0311E\u030Fe\u030FE\u0311e\u0311I\u030Fi\u030FI\u0311i\u0311" +
        "O\u030Fo\u030FO\u0311o\u0311R\u030Fr\u030FR\u0311r\u0311U\u030Fu\u030FU\u0311u\u0311" +
        "S\u0326s\u0326T\u0326t\u0326H\u030Ch\u030CA\u0307a\u0307E\u0327e\u0327O\u0307o\u0307" +
        "Y\u0304y\u0304\u00A8\u0301\u0391\u0301\u0395\u0301\u0397\u0301\u0399\u0301\u039F\u0301\u03A5\u0301\u03A9\u0301\u0399\u0308\u03A5\u0308" +
        "\u03B1\u0301\u03B5\u0301\u03B7\u0301\u03B9\u0301\u03B9\u0308\u03C5\u0308\u03BF\u0301\u03C5\u0301\u03C9\u0301\u03D2\u0301\u03D2\u0308\u0415\u0300" +
        "\u0415\u0308\u0413\u0301\u0406\u0308\u041A\u0301\u0418\u0300\u0423\u0306\u0418\u0306\u0438\u0306\u0435\u0300\u0435\u0308\u0433\u0301\u0456\u0308" +
        "\u043A\u0301\u0438\u0300\u0443\u0306\u0474\u030F\u0475\u030F\u0416\u0306\u0436\u0306\u0410\u0306\u0430\u0306\u0410\u0308\u0430\u0308\u0415\u0306" +
        "\u0435\u0306\u04D8\u0308\u04D9\u0308\u0416\u0308\u0436\u0308\u0417\u0308\u0437\u0308\u0418\u0304\u0438\u0304\u0418\u0308\u0438\u0308\u041E\u0308" +
        "\u043E\u0308\u04E8\u0308\u04E9\u0308\u042D\u0308\u044D\u0308\u0423\u0304\u0443\u0304\u0423\u0308\u0443\u0308\u0423\u030B\u0443\u030B\u0427\u0308" +
        "\u0447\u0308\u042B\u0308\u044B\u0308\u0627\u0653\u0627\u0654\u0648\u0654\u0627\u0655\u064A\u0654\u06D5\u0654\u06C1\u0654\u06D2\u0654\u0928\u093C" +
        "\u0930\u093C\u0933\u093C\u09C7\u09BE\u09C7\u09D7\u0B47\u0B56\u0B47\u0B3E\u0B47\u0B57\u0B92\u0BD7\u0BC6\u0BBE\u0BC7\u0BBE\u0BC6\u0BD7\u0C46\u0C56" +
        "\u0CBF\u0CD5\u0CC6\u0CD5\u0CC6\u0CD6\u0CC6\u0CC2\u0D46\u0D3E\u0D47\u0D3E\u0D46\u0D57\u0DD9\u0DCA\u0DD9\u0DCF\u0DD9\u0DDF\u1025\u102E\u1B05\u1B35" +
        "\u1B07\u1B35\u1B09\u1B35\u1B0B\u1B35\u1B0D\u1B35\u1B11\u1B35\u1B3A\u1B35\u1B3C\u1B35\u1B3E\u1B35\u1B3F\u1B35\u1B42\u1B35A\u0325a\u0325" +
        "B\u0307b\u0307B\u0323b\u0323B\u0331b\u0331D\u0307d\u0307D\u0323d\u0323D\u0331d\u0331" +
        "D\u0327d\u0327D\u032Dd\u032DE\u032De\u032DE\u0330e\u0330F\u0307f\u0307G\u0304g\u0304" +
        "H\u0307h\u0307H\u0323h\u0323H\u0308h\u0308H\u0327h\u0327H\u032Eh\u032EI\u0330i\u0330" +
        "K\u0301k\u0301K\u0323k\u0323K\u0331k\u0331L\u0323l\u0323L\u0331l\u0331L\u032Dl\u032D" +
        "M\u0301m\u0301M\u0307m\u0307M\u0323m\u0323N\u0307n\u0307N\u0323n\u0323N\u0331n\u0331" +
        "N\u032Dn\u032DP\u0301p\u0301P\u0307p\u0307R\u0307r\u0307R\u0323r\u0323R\u0331r\u0331" +
        "S\u0307s\u0307S\u0323s\u0323T\u0307t\u0307T\u0323t\u0323T\u0331t\u0331T\u032Dt\u032D" +
        "U\u0324u\u0324U\u0330u\u0330U\u032Du\u032DV\u0303v\u0303V\u0323v\u0323W\u0300w\u0300" +
        "W\u0301w\u0301W\u0308w\u0308W\u0307w\u0307W\u0323w\u0323X\u0307x\u0307X\u0308x\u0308" +
        "Y\u0307y\u0307Z\u0302z\u0302Z\u0323z\u0323Z\u0331z\u0331h\u0331t\u0308w\u030Ay\u030A" +
        "\u017F\u0307A\u0323a\u0323A\u0309a\u0309E\u0323e\u0323E\u0309e\u0309E\u0303e\u0303I\u0309" +
        "i\u0309I\u0323i\u0323O\u0323o\u0323O\u0309o\u0309U\u0323u\u0323U\u0309u\u0309Y\u0300" +
        "y\u0300Y\u0323y\u0323Y\u0309y\u0309Y\u0303y\u0303\u03B1\u0313\u03B1\u0314\u0391\u0313\u0391\u0314\u03B5\u0313" +
        "\u03B5\u0314\u0395\u0313\u0395\u0314\u03B7\u0313\u03B7\u0314\u0397\u0313\u0397\u0314\u03B9\u0313\u03B9\u0314\u0399\u0313\u0399\u0314\u03BF\u0313" +
        "\u03BF\u0314\u039F\u0313\u039F\u0314\u03C5\u0313\u03C5\u0314\u03A5\u0314\u03C9\u0313\u03C9\u0314\u03A9\u0313\u03A9\u0314\u03B1\u0300\u03B5\u0300" +
        "\u03B7\u0300\u03B9\u0300\u03BF\u0300\u03C5\u0300\u03C9\u0300\u03B1\u0306\u03B1\u0304\u03B1\u0345\u03B1\u0342\u0391\u0306\u0391\u0304\u0391\u0300" +
        "\u0391\u0345\u00A8\u0342\u03B7\u0345\u03B7\u0342\u0395\u0300\u0397\u0300\u0397\u0345\u1FBF\u0300\u1FBF\u0301\u1FBF\u0342\u03B9\u0306\u03B9\u0304" +
        "\u03B9\u0342\u0399\u0306\u0399\u0304\u0399\u0300\u1FFE\u0300\u1FFE\u0301\u1FFE\u0342\u03C5\u0306\u03C5\u0304\u03C1\u0313\u03C1\u0314\u03C5\u0342" +
        "\u03A5\u0306\u03A5\u0304\u03A5\u0300\u03A1\u0314\u00A8\u0300\u03C9\u0345\u03C9\u0342\u039F\u0300\u03A9\u0300\u03A9\u0345\u2190\u0338\u2192\u0338" +
        "\u2194\u0338\u21D0\u0338\u21D4\u0338\u21D2\u0338\u2203\u0338\u2208\u0338\u220B\u0338\u2223\u0338\u2225\u0338\u223C\u0338\u2243\u0338\u2245\u0338" +
        "\u2248\u0338=\u0338\u2261\u0338\u224D\u0338<\u0338>\u0338\u2264\u0338\u2265\u0338\u2272\u0338\u2273\u0338\u2276\u0338\u2277\u0338" +
        "\u227A\u0338\u227B\u0338\u2282\u0338\u2283\u0338\u2286\u0338\u2287\u0338\u22A2\u0338\u22A8\u0338\u22A9\u0338\u22AB\u0338\u227C\u0338\u227D\u0338" +
        "\u2291\u0338\u2292\u0338\u22B2\u0338\u22B3\u0338\u22B4\u0338\u22B5\u0338\u304B\u3099\u304D\u3099\u304F\u3099\u3051\u3099\u3053\u3099\u3055\u3099" +
        "\u3057\u3099\u3059\u3099\u305B\u3099\u305D\u3099\u305F\u3099\u3061\u3099\u3064\u3099\u3066\u3099\u3068\u3099\u306F\u3099\u306F\u309A\u3072\u3099" +
        "\u3072\u309A\u3075\u3099\u3075\u309A\u3078\u3099\u3078\u309A\u307B\u3099\u307B\u309A\u3046\u3099\u309D\u3099\u30AB\u3099\u30AD\u3099\u30AF\u3099" +
        "\u30B1\u3099\u30B3\u3099\u30B5\u3099\u30B7\u3099\u30B9\u3099\u30BB\u3099\u30BD\u3099\u30BF\u3099\u30C1\u3099\u30C4\u3099\u30C6\u3099\u30C8\u3099" +
        "\u30CF\u3099\u30CF\u309A\u30D2\u3099\u30D2\u309A\u30D5\u3099\u30D5\u309A\u30D8\u3099\u30D8\u309A\u30DB\u3099\u30DB\u309A\u30A6\u3099\u30EF\u3099" +
        "\u30F0\u3099\u30F1\u3099\u30F2\u3099\u30FD\u3099";
    var NFD2_NFC_DST =
        "\u00C0\u00C1\u00C2\u00C3\u00C4\u00C5\u00C7\u00C8\u00C9\u00CA\u00CB\u00CC\u00CD\u00CE\u00CF\u00D1\u00D2\u00D3\u00D4\u00D5\u00D6\u00D9\u00DA\u00DB" +
        "\u00DC\u00DD\u00E0\u00E1\u00E2\u00E3\u00E4\u00E5\u00E7\u00E8\u00E9\u00EA\u00EB\u00EC\u00ED\u00EE\u00EF\u00F1\u00F2\u00F3\u00F4\u00F5\u00F6\u00F9" +
        "\u00FA\u00FB\u00FC\u00FD\u00FF\u0100\u0101\u0102\u0103\u0104\u0105\u0106\u0107\u0108\u0109\u010A\u010B\u010C\u010D\u010E\u010F\u0112\u0113\u0114" +
        "\u0115\u0116\u0117\u0118\u0119\u011A\u011B\u011C\u011D\u011E\u011F\u0120\u0121\u0122\u0123\u0124\u0125\u0128\u0129\u012A\u012B\u012C\u012D\u012E" +
        "\u012F\u0130\u0134\u0135\u0136\u0137\u0139\u013A\u013B\u013C\u013D\u013E\u0143\u0144\u0145\u0146\u0147\u0148\u014C\u014D\u014E\u014F\u0150\u0151" +
        "\u0154\u0155\u0156\u0157\u0158\u0159\u015A\u015B\u015C\u015D\u015E\u015F\u0160\u0161\u0162\u0163\u0164\u0165\u0168\u0169\u016A\u016B\u016C\u016D" +
        "\u016E\u016F\u0170\u0171\u0172\u0173\u0174\u0175\u0176\u0177\u0178\u0179\u017A\u017B\u017C\u017D\u017E\u01A0\u01A1\u01AF\u01B0\u01CD\u01CE\u01CF" +
        "\u01D0\u01D1\u01D2\u01D3\u01D4\u01E2\u01E3\u01E6\u01E7\u01E8\u01E9\u01EA\u01EB\u01EE\u01EF\u01F0\u01F4\u01F5\u01F8\u01F9\u01FC\u01FD\u01FE\u01FF" +
        "\u0200\u0201\u0202\u0203\u0204\u0205\u0206\u0207\u0208\u0209\u020A\u020B\u020C\u020D\u020E\u020F\u0210\u0211\u0212\u0213\u0214\u0215\u0216\u0217" +
        "\u0218\u0219\u021A\u021B\u021E\u021F\u0226\u0227\u0228\u0229\u022E\u022F\u0232\u0233\u0385\u0386\u0388\u0389\u038A\u038C\u038E\u038F\u03AA\u03AB" +
        "\u03AC\u03AD\u03AE\u03AF\u03CA\u03CB\u03CC\u03CD\u03CE\u03D3\u03D4\u0400\u0401\u0403\u0407\u040C\u040D\u040E\u0419\u0439\u0450\u0451\u0453\u0457" +
        "\u045C\u045D\u045E\u0476\u0477\u04C1\u04C2\u04D0\u04D1\u04D2\u04D3\u04D6\u04D7\u04DA\u04DB\u04DC\u04DD\u04DE\u04DF\u04E2\u04E3\u04E4\u04E5\u04E6" +
        "\u04E7\u04EA\u04EB\u04EC\u04ED\u04EE\u04EF\u04F0\u04F1\u04F2\u04F3\u04F4\u04F5\u04F8\u04F9\u0622\u0623\u0624\u0625\u0626\u06C0\u06C2\u06D3\u0929" +
        "\u0931\u0934\u09CB\u09CC\u0B48\u0B4B\u0B4C\u0B94\u0BCA\u0BCB\u0BCC\u0C48\u0CC0\u0CC7\u0CC8\u0CCA\u0D4A\u0D4B\u0D4C\u0DDA\u0DDC\u0DDE\u1026\u1B06" +
        "\u1B08\u1B0A\u1B0C\u1B0E\u1B12\u1B3B\u1B3D\u1B40\u1B41\u1B43\u1E00\u1E01\u1E02\u1E03\u1E04\u1E05\u1E06\u1E07\u1E0A\u1E0B\u1E0C\u1E0D\u1E0E\u1E0F" +
        "\u1E10\u1E11\u1E12\u1E13\u1E18\u1E19\u1E1A\u1E1B\u1E1E\u1E1F\u1E20\u1E21\u1E22\u1E23\u1E24\u1E25\u1E26\u1E27\u1E28\u1E29\u1E2A\u1E2B\u1E2C\u1E2D" +
        "\u1E30\u1E31\u1E32\u1E33\u1E34\u1E35\u1E36\u1E37\u1E3A\u1E3B\u1E3C\u1E3D\u1E3E\u1E3F\u1E40\u1E41\u1E42\u1E43\u1E44\u1E45\u1E46\u1E47\u1E48\u1E49" +
        "\u1E4A\u1E4B\u1E54\u1E55\u1E56\u1E57\u1E58\u1E59\u1E5A\u1E5B\u1E5E\u1E5F\u1E60\u1E61\u1E62\u1E63\u1E6A\u1E6B\u1E6C\u1E6D\u1E6E\u1E6F\u1E70\u1E71" +
        "\u1E72\u1E73\u1E74\u1E75\u1E76\u1E77\u1E7C\u1E7D\u1E7E\u1E7F\u1E80\u1E81\u1E82\u1E83\u1E84\u1E85\u1E86\u1E87\u1E88\u1E89\u1E8A\u1E8B\u1E8C\u1E8D" +
        "\u1E8E\u1E8F\u1E90\u1E91\u1E92\u1E93\u1E94\u1E95\u1E96\u1E97\u1E98\u1E99\u1E9B\u1EA0\u1EA1\u1EA2\u1EA3\u1EB8\u1EB9\u1EBA\u1EBB\u1EBC\u1EBD\u1EC8" +
        "\u1EC9\u1ECA\u1ECB\u1ECC\u1ECD\u1ECE\u1ECF\u1EE4\u1EE5\u1EE6\u1EE7\u1EF2\u1EF3\u1EF4\u1EF5\u1EF6\u1EF7\u1EF8\u1EF9\u1F00\u1F01\u1F08\u1F09\u1F10" +
        "\u1F11\u1F18\u1F19\u1F20\u1F21\u1F28\u1F29\u1F30\u1F31\u1F38\u1F39\u1F40\u1F41\u1F48\u1F49\u1F50\u1F51\u1F59\u1F60\u1F61\u1F68\u1F69\u1F70\u1F72" +
        "\u1F74\u1F76\u1F78\u1F7A\u1F7C\u1FB0\u1FB1\u1FB3\u1FB6\u1FB8\u1FB9\u1FBA\u1FBC\u1FC1\u1FC3\u1FC6\u1FC8\u1FCA\u1FCC\u1FCD\u1FCE\u1FCF\u1FD0\u1FD1" +
        "\u1FD6\u1FD8\u1FD9\u1FDA\u1FDD\u1FDE\u1FDF\u1FE0\u1FE1\u1FE4\u1FE5\u1FE6\u1FE8\u1FE9\u1FEA\u1FEC\u1FED\u1FF3\u1FF6\u1FF8\u1FFA\u1FFC\u219A\u219B" +
        "\u21AE\u21CD\u21CE\u21CF\u2204\u2209\u220C\u2224\u2226\u2241\u2244\u2247\u2249\u2260\u2262\u226D\u226E\u226F\u2270\u2271\u2274\u2275\u2278\u2279" +
        "\u2280\u2281\u2284\u2285\u2288\u2289\u22AC\u22AD\u22AE\u22AF\u22E0\u22E1\u22E2\u22E3\u22EA\u22EB\u22EC\u22ED\u304C\u304E\u3050\u3052\u3054\u3056" +
        "\u3058\u305A\u305C\u305E\u3060\u3062\u3065\u3067\u3069\u3070\u3071\u3073\u3074\u3076\u3077\u3079\u307A\u307C\u307D\u3094\u309E\u30AC\u30AE\u30B0" +
        "\u30B2\u30B4\u30B6\u30B8\u30BA\u30BC\u30BE\u30C0\u30C2\u30C5\u30C7\u30C9\u30D0\u30D1\u30D3\u30D4\u30D6\u30D7\u30D9\u30DA\u30DC\u30DD\u30F4\u30F7" +
        "\u30F8\u30F9\u30FA\u30FE";
    var nfdToNfcMap = null;

    function getNfdToNfcMap() {
        if (nfdToNfcMap) return nfdToNfcMap;
        var map = {};
        var i;
        for (i = 0; i < NFD2_NFC_SRC.length; i += 2) {
            map[NFD2_NFC_SRC.substr(i, 2)] = NFD2_NFC_DST.charAt(i / 2);
        }
        nfdToNfcMap = map;
        return map;
    }

    function normalizeNfdToNfcLite(value) {
        if (value == null) return "";
        var s = String(value);
        if (!s) return s;
        var map = getNfdToNfcMap();
        var out = [];
        var i;
        for (i = 0; i < s.length; i++) {
            var pair = s.substr(i, 2);
            if (pair.length === 2 && map[pair]) {
                out.push(map[pair]);
                i++;
            } else {
                out.push(s.charAt(i));
            }
        }
        return out.join("");
    }

    function hasNfdToNfcIssue(value) {
        var s = value == null ? "" : String(value);
        if (!s) return false;
        return normalizeNfdToNfcLite(s) !== s;
    }

    function initXmp() {
        if (typeof ExternalObject === "undefined") return false;

        if (!xmpReady) {
            try {
                if (!ExternalObject.AdobeXMPScript) {
                    ExternalObject.AdobeXMPScript = new ExternalObject("lib:AdobeXMPScript");
                }
                C = $.global.XMPConst;
                xmpReady = true;
            } catch (e) {
                xmpReady = false;
            }
        }

        return xmpReady;
    }

    function getExtFromName(name) {
        if (!name) return "";
        var s = String(name);
        var dot = s.lastIndexOf(".");
        if (dot < 0 || dot === s.length - 1) return "";
        return s.substring(dot + 1).toLowerCase();
    }

    function getExt(fileObj) {
        if (!fileObj || !fileObj.name) return "";
        return getExtFromName(fileObj.name);
    }

    function decodeFileDisplayName(name) {
        if (!name) return "";

        var s = String(name);
        if (s.indexOf("%") < 0) return s;

        try {
            return decodeURI(s);
        } catch (e) {}

        return s;
    }

    function getNameWithoutExtension(value) {
        var name = "";
        if (!value) return "";
        if (typeof value === "string") name = decodeFileDisplayName(value);
        else if (value.name) name = decodeFileDisplayName(value.name);
        else if (isPlacedItem(value)) {
            var f = _getLinkFileFromPlacedItem(value);
            name = f && f.name ? decodeFileDisplayName(f.name) : "";
        }

        if (!name) return "";
        var dot = name.lastIndexOf(".");
        if (dot <= 0) return name;
        return name.substring(0, dot);
    }

    function getImageExtension(value) {
        if (!value) return "";
        if (typeof value === "string") return getExtFromName(value);
        if (value.name) return getExt(value);
        if (isPlacedItem(value)) {
            var f = _getLinkFileFromPlacedItem(value);
            return f ? getExt(f) : "";
        }
        return "";
    }

    function isPlacedItem(it) {
        return !!(it && it.typename === "PlacedItem");
    }

    function normalizePathForKey(path) {
        if (!path) return "";
        var s = String(path).replace(/\\+/g, "/");
        if ($.os && $.os.indexOf("Windows") >= 0) return s.toLowerCase();
        return s;
    }

    function normalizePathDisplay(path) {
        if (!path) return "";
        return String(path).replace(/\\+/g, "/");
    }

    function getDirDisplayLabel(dirPath, docDir) {
        if (!dirPath) return "—";

        var dirNorm = normalizePathForKey(dirPath);
        var docNorm = normalizePathForKey(docDir);

        if (docNorm && dirNorm === docNorm) {
            return "[同階層]";
        }
        if (docNorm && dirNorm.indexOf(docNorm + "/") === 0) {
            var rel = normalizePathDisplay(dirPath).substring(normalizePathDisplay(docDir).length);
            if (rel.indexOf("/") === 0) rel = rel.substring(1);
            return rel ? ("[同階層]/" + rel) : "[同階層]";
        }

        return normalizePathDisplay(dirPath);
    }

    function _getLinkFileFromPlacedItem(it) {
        if (!isPlacedItem(it)) return null;

        try {
            var f = it.file;
            if (f && f.exists) return f;
        } catch (e) {}

        try {
            var d = app.activeDocument;
            if (!d || !d.links || !d.links.length) return null;
            var i;
            for (i = 0; i < d.links.length; i++) {
                try {
                    if (d.links[i] && d.links[i].linkedItem === it) {
                        var lf = d.links[i].file;
                        if (lf && lf.exists) return lf;
                    }
                } catch (e2) {}
            }
        } catch (e3) {}

        return null;
    }

    function hasPlacedItemRef(arr, item) {
        var i;
        for (i = 0; i < arr.length; i++) {
            if (arr[i] === item) return true;
        }
        return false;
    }

    function collectPlacedItemsFromItem(it, outArr, depth) {
        if (!it || depth > 64) return;

        if (isPlacedItem(it)) {
            if (!hasPlacedItemRef(outArr, it)) outArr.push(it);
            return;
        }

        try {
            var tn = it.typename;
            if (tn === "GroupItem" || tn === "Layer" || tn === "PluginItem") {
                var arr = it.pageItems;
                var i;
                for (i = 0; i < arr.length; i++) {
                    collectPlacedItemsFromItem(arr[i], outArr, depth + 1);
                }
            }
        } catch (e) {}
    }

    function collectPlacedItemsFromSelection(selection) {
        var out = [];
        if (!selection || !selection.length) return out;
        var i;
        for (i = 0; i < selection.length; i++) {
            collectPlacedItemsFromItem(selection[i], out, 0);
        }
        return out;
    }

    function collectPlacedItemsFromActiveDocument(doc) {
        var target = doc || app.activeDocument;
        try {
            return collectPlacedItemsFromSelection(target.pageItems);
        } catch (e) {
            return [];
        }
    }

    function createProcessingProgress(totalFiles, titleText) {
        var total = Number(totalFiles) || 0;
        if (!(total > 0)) return null;
        if (typeof Window === "undefined") return null;

        var uiWidth = 400;
        var win = null;
        var label = null;
        var fileLabel = null;
        var bar = null;

        try {
            win = new Window("palette", titleText || "処理中");
            win.orientation = "column";
            win.alignChildren = ["fill", "top"];
            win.margins = 12;
            win.spacing = 8;
            label = win.add("statictext", undefined, "処理中 0 / " + total + " (0%)");
            label.preferredSize = [uiWidth, 20];
            fileLabel = win.add("statictext", undefined, " ");
            fileLabel.preferredSize = [uiWidth, 20];
            bar = win.add("progressbar", undefined, 0, 100);
            bar.preferredSize = [uiWidth, 16];
            bar.value = 0;
            win.show();
            win.update();
        } catch (e) {
            try {
                if (win && win.close) win.close();
            } catch (e2) {}
            return null;
        }

        return {
            update: function (doneFiles, currentName) {
                if (!win || !label || !fileLabel || !bar) return;

                var done = Number(doneFiles) || 0;
                if (done < 0) done = 0;
                if (done > total) done = total;

                var pct = Math.round((done * 100) / total);
                if (pct < 0) pct = 0;
                if (pct > 100) pct = 100;

                var nameText = currentName ? String(currentName) : "";
                if (nameText.length > 56) nameText = nameText.substring(0, 56) + "...";

                label.text = "処理中 " + done + " / " + total + " (" + pct + "%)";
                fileLabel.text = nameText ? ("対象: " + nameText) : "対象: -";
                bar.value = pct;
                try {
                    win.update();
                } catch (e3) {}
            },
            close: function () {
                if (!win) return;
                try {
                    win.close();
                } catch (e4) {}
                win = null;
                label = null;
                fileLabel = null;
                bar = null;
            }
        };
    }

    function parseRational(v) {
        if (!v) return NaN;
        var s = String(v).split("/");
        return s.length === 2 ? (Number(s[0]) / Number(s[1])) : Number(s[0]);
    }

    function withBinaryFile(fileObj, readerFn) {
        if (!fileObj || !fileObj.exists || typeof readerFn !== "function") return null;

        var f = fileObj;
        try {
            f.encoding = "BINARY";
            if (!f.open("r")) return null;
            return readerFn(f);
        } catch (e) {
            return null;
        } finally {
            try {
                if (f && f.opened) f.close();
            } catch (closeErr) {}
        }
    }

    function getXmpImageInfo(fileObj) {
        if (!fileObj || !fileObj.exists) return null;
        if (!initXmp()) return null;
        if (!C) return null;

        var xf, xmp;
        try {
            xf = new XMPFile(fileObj.fsName, C.UNKNOWN, C.OPEN_FOR_READ);
            xmp = xf.getXMP();
            xf.closeFile();
        } catch (e) {
            return null;
        }

        if (!xmp) return null;

        var exifW = xmp.getProperty(C.NS_EXIF, "PixelXDimension");
        var exifH = xmp.getProperty(C.NS_EXIF, "PixelYDimension");
        var wPx = exifW || xmp.getProperty(C.NS_TIFF, "ImageWidth");
        var hPx = exifH || xmp.getProperty(C.NS_TIFF, "ImageLength");
        var color = null;
        var iccProfileName = null;

        try {
            if (xmp.doesPropertyExist(C.NS_PHOTOSHOP, "ColorMode")) {
                var psMode = xmp.getProperty(C.NS_PHOTOSHOP, "ColorMode");
                var m = parseInt(psMode.toString(), 10);
                var mNames = {
                    0: "Bitmap",
                    1: "Grayscale",
                    2: "Indexed",
                    3: "RGB",
                    4: "CMYK",
                    7: "Multichannel",
                    8: "Duotone",
                    9: "Lab"
                };
                color = mNames[m] || null;
            }
        } catch (e2) {}

        try {
            if (xmp.doesPropertyExist(C.NS_PHOTOSHOP, "ICCProfile")) {
                var iccProp = xmp.getProperty(C.NS_PHOTOSHOP, "ICCProfile");
                if (iccProp) iccProfileName = iccProp.toString();
            }
        } catch (e3) {}

        if (color === "CMYK" && iccProfileName && /^sRGB/i.test(iccProfileName)) {
            iccProfileName = null;
        }

        var result = {};
        if (wPx) result.widthPx = Number(wPx);
        if (hPx) result.heightPx = Number(hPx);
        if (color) result.colorMode = color;
        if (iccProfileName) result.iccProfileName = iccProfileName;
        result.hasExifPixelDimension = !!(exifW && exifH);
        return (result.widthPx || result.heightPx || result.colorMode || result.iccProfileName) ? result : null;
    }

    function _byteChar(data, i) {
        return data.charCodeAt(i) & 0xFF;
    }

    function _read16(data, i, little) {
        return little ? (_byteChar(data, i) | (_byteChar(data, i + 1) << 8)) : ((_byteChar(data, i) << 8) | _byteChar(data, i + 1));
    }

    function _read32(data, i, little) {
        if (little) {
            return (_byteChar(data, i) | (_byteChar(data, i + 1) << 8) | (_byteChar(data, i + 2) << 16) | (_byteChar(data, i + 3) << 24)) >>> 0;
        }
        return ((_byteChar(data, i) << 24) | (_byteChar(data, i + 1) << 16) | (_byteChar(data, i + 2) << 8) | _byteChar(data, i + 3)) >>> 0;
    }

    function _exifTypeSize(t) {
        if (t === 1 || t === 2 || t === 7) return 1;
        if (t === 3 || t === 8) return 2;
        if (t === 4 || t === 9) return 4;
        if (t === 5 || t === 10) return 8;
        return 1;
    }

    function _readExifField(data, entryOffset, little) {
        var type = _read16(data, entryOffset + 2, little);
        var count = _read32(data, entryOffset + 4, little);
        var valueOffset = entryOffset + 8;
        var dataSize = _exifTypeSize(type) * count;

        if (dataSize > 4) {
            var ptr = _read32(data, valueOffset, little);
            if (ptr > data.length) return null;
            valueOffset = ptr;
            if (valueOffset + dataSize > data.length) return null;
        }

        if (type === 3) {
            return _read16(data, valueOffset, little);
        }
        if (type === 4 || type === 9) {
            return _read32(data, valueOffset, little);
        }
        if (type === 1 || type === 2 || type === 7) {
            return _byteChar(data, valueOffset);
        }
        return null;
    }

    function _readAscii(data, start, len) {
        if (!data || start < 0 || len <= 0) return "";
        var end = Math.min(data.length, start + len);
        var out = [];
        var i;
        for (i = start; i < end; i++) {
            var c = _byteChar(data, i);
            if (c === 0) break;
            out.push(String.fromCharCode(c));
        }
        return out.join("");
    }

    function _readUtf16Be(data, start, byteLen) {
        if (!data || start < 0 || byteLen <= 1) return "";
        var end = Math.min(data.length, start + byteLen);
        var out = [];
        var i;
        for (i = start; i + 1 < end; i += 2) {
            var code = (_byteChar(data, i) << 8) | _byteChar(data, i + 1);
            if (code === 0) break;
            out.push(String.fromCharCode(code));
        }
        return out.join("");
    }

    function _extractIccProfileName(profileData) {
        if (!profileData || profileData.length < 132) return null;
        var tagCount = _read32(profileData, 128, false);
        var i;
        for (i = 0; i < tagCount; i++) {
            var entry = 132 + (i * 12);
            if (entry + 12 > profileData.length) break;
            var sig = profileData.substr(entry, 4);
            if (sig !== "desc" && sig !== "mluc") continue;

            var off = _read32(profileData, entry + 4, false);
            var size = _read32(profileData, entry + 8, false);
            if (!(off >= 0) || !(size > 0) || off + size > profileData.length) continue;

            var typeSig = profileData.substr(off, 4);
            if (typeSig === "desc" && size >= 12) {
                var asciiLen = _read32(profileData, off + 8, false);
                if (asciiLen > 0) {
                    var name = _readAscii(profileData, off + 12, asciiLen - 1);
                    if (name) return name;
                }
            } else if (typeSig === "mluc" && size >= 28) {
                var recordCount = _read32(profileData, off + 8, false);
                var recordSize = _read32(profileData, off + 12, false);
                if (recordCount > 0 && recordSize >= 12 && off + 16 + recordSize <= profileData.length) {
                    var recOff = off + 16;
                    var textLen = _read32(profileData, recOff + 4, false);
                    var textOff = _read32(profileData, recOff + 8, false);
                    var absTextOff = off + textOff;
                    if (textLen > 0 && absTextOff + textLen <= profileData.length) {
                        var mlucName = _readUtf16Be(profileData, absTextOff, textLen);
                        if (mlucName) return mlucName;
                    }
                }
            }
        }
        return null;
    }

    function _hexToBinary(hexText) {
        if (!hexText) return "";
        var cleaned = String(hexText).replace(/[^0-9A-Fa-f]/g, "");
        var out = [];
        var i;
        for (i = 0; i + 1 < cleaned.length; i += 2) {
            out.push(String.fromCharCode(parseInt(cleaned.substr(i, 2), 16)));
        }
        return out.join("");
    }

    function getExifInfoForJpeg(fileObj) {
        if (!fileObj || !fileObj.exists) return null;
        if (getExt(fileObj) !== "jpg" && getExt(fileObj) !== "jpeg") return null;

        return withBinaryFile(fileObj, function (f) {
            if (f.read(2) !== "\xFF\xD8") {
                return null;
            }

            var result = {};

            while (!f.eof) {
                var b1 = f.read(1);
                if (!b1 || b1.charCodeAt(0) !== 0xFF) break;

                var b2 = f.read(1);
                if (!b2) break;
                var marker = b2.charCodeAt(0);
                if (marker === 0xD9 || marker === 0xDA) break;

                var lenHi = f.read(1).charCodeAt(0);
                var lenLo = f.read(1).charCodeAt(0);
                var segLen = (lenHi << 8) | lenLo;
                var payloadLen = segLen - 2;
                if (payloadLen <= 0) continue;

                if (marker === 0xE1) {
                    var exifRaw = f.read(payloadLen);
                    if (exifRaw && exifRaw.substr(0, 6) === "Exif\0\0") {
                        var t = exifRaw.substr(6);
                        if (t.length >= 10) {
                            var endian = t.substr(0, 2);
                            var little = endian === "II";
                            var ifd0Offset = _read32(t, 4, little);
                            if (ifd0Offset + 2 <= t.length) {
                                var count = _read16(t, ifd0Offset, little);
                                var base = ifd0Offset + 2;
                                var i;
                                for (i = 0; i < count; i++) {
                                    var eOff = base + (i * 12);
                                    if (eOff + 12 > t.length) break;
                                    var tag = _read16(t, eOff, little);
                                    if (tag === 0x0100 || tag === 0x0101) {
                                        var v = _readExifField(t, eOff, little);
                                        if (v > 0) {
                                            if (tag === 0x0100) result.widthPx = v;
                                            if (tag === 0x0101) result.heightPx = v;
                                        }
                                    } else if (tag === 0x0106) {
                                        var photo = _readExifField(t, eOff, little);
                                        if (photo === 1) result.colorMode = "Grayscale";
                                        else if (photo === 2) result.colorMode = "RGB";
                                        else if (photo === 3) result.colorMode = "Indexed";
                                        else if (photo === 5) result.colorMode = "CMYK";
                                        else if (photo === 9) result.colorMode = "YCbCr";
                                    }
                                }
                            }
                        }
                    }
                } else {
                    f.seek(payloadLen, 1);
                }
            }

            if (result.widthPx && result.heightPx) return result;
            return null;
        });
    }

    function readPngInfo(fileObj) {
        return withBinaryFile(fileObj, function (f) {
            if (f.read(8) !== "\x89PNG\r\n\x1a\n") {
                return null;
            }

            f.read(4);
            if (f.read(4) !== "IHDR") {
                return null;
            }

            var w = _read32(f.read(4), 0, false);
            var h = _read32(f.read(4), 0, false);

            var bitDepthByte = f.read(1);
            var colorTypeByte = f.read(1);
            if (bitDepthByte === "" || colorTypeByte === "") {
                return null;
            }
            var colorType = colorTypeByte.charCodeAt(0);

            var colorMode = "Unknown";
            if (colorType === 0) colorMode = "Grayscale";
            else if (colorType === 2) colorMode = "RGB";
            else if (colorType === 3) colorMode = "Indexed";
            else if (colorType === 4) colorMode = "Grayscale+Alpha";
            else if (colorType === 6) colorMode = "RGB+Alpha";

            return {
                widthPx: w,
                heightPx: h,
                colorMode: colorMode
            };
        });
    }

    function readPngIccProfileName(fileObj) {
        return withBinaryFile(fileObj, function (f) {
            if (f.read(8) !== "\x89PNG\r\n\x1a\n") {
                return null;
            }

            while (!f.eof) {
                var len = _read32(f.read(4), 0, false);
                var type = f.read(4);
                if (!type || type.length < 4) break;

                if (type === "iCCP") {
                    var data = f.read(len);
                    var zeroPos = data.indexOf("\x00");
                    if (zeroPos > 0) return data.substring(0, zeroPos);
                    return "Embedded";
                }

                if (type === "sRGB") {
                    return "sRGB IEC61966-2.1";
                }

                f.seek(len + 4, 1);
            }

            return null;
        });
    }

    function readTiffInfo(fileObj) {
        return withBinaryFile(fileObj, function (f) {
            var b1 = f.read(1), b2 = f.read(1);
            if (b1 === "" || b2 === "") {
                return null;
            }

            var little = false;
            var c1 = _byteChar(b1, 0), c2 = _byteChar(b2, 0);
            if (c1 === 0x49 && c2 === 0x49) little = true;
            else if (c1 === 0x4D && c2 === 0x4D) little = false;
            else return null;

            var magic = _read16(f.read(2), 0, little);
            if (magic !== 42) {
                return null;
            }

            var ifdOffset = _read32(f.read(4), 0, little);
            if (!(ifdOffset > 0)) {
                return null;
            }

            f.seek(ifdOffset, 0);
            var numEntries = _read16(f.read(2), 0, little);
            var result = {};
            var i;

            for (i = 0; i < numEntries; i++) {
                var entry = f.read(12);
                if (!entry || entry.length < 12) break;

                var tag = _read16(entry, 0, little);
                if (tag === 256 || tag === 257) {
                    var sizeValue = _readExifField(entry, 0, little);
                    if (sizeValue > 0) {
                        if (tag === 256) result.widthPx = sizeValue;
                        else result.heightPx = sizeValue;
                    }
                } else if (tag === 262) {
                    var photo = _readExifField(entry, 0, little);
                    if (photo === 0 || photo === 1) result.colorMode = "Grayscale";
                    else if (photo === 2) result.colorMode = "RGB";
                    else if (photo === 3) result.colorMode = "Indexed";
                    else if (photo === 5) result.colorMode = "CMYK";
                    else if (photo === 6) result.colorMode = "YCbCr";
                    else if (photo === 8) result.colorMode = "Lab";
                }
            }

            if (result.widthPx && result.heightPx) return result;
            return null;
        });
    }

    function readJpegInfo(fileObj) {
        return withBinaryFile(fileObj, function (f) {
            if (f.read(2) !== "\xFF\xD8") {
                return null;
            }

            while (!f.eof) {
                var m1 = f.read(1);
                if (!m1 || m1.charCodeAt(0) !== 0xFF) break;
                var m2 = f.read(1);
                if (!m2) break;
                var marker = m2.charCodeAt(0);
                if (marker === 0xD9 || marker === 0xDA) {
                    break;
                }

                var segLenHi = f.read(1).charCodeAt(0);
                var segLenLo = f.read(1).charCodeAt(0);
                var segLen = (segLenHi << 8) | segLenLo;
                var payload = segLen - 2;

                if (payload < 0) {
                    return null;
                }

                var isBaseline = (
                    marker >= 0xC0 && marker <= 0xC3 ||
                    marker >= 0xC5 && marker <= 0xC7 ||
                    marker >= 0xC9 && marker <= 0xCB ||
                    marker >= 0xCD && marker <= 0xCF
                );

                if (isBaseline) {
                    f.read(1); // precision
                    var h = _read16(f.read(2), 0, false);
                    var w = _read16(f.read(2), 0, false);
                    var c = f.read(1).charCodeAt(0);

                    var colorMode = "Unknown";
                    if (c === 1) colorMode = "Grayscale";
                    else if (c === 3) colorMode = "RGB";
                    else if (c === 4) colorMode = "CMYK";

                    return {
                        widthPx: w,
                        heightPx: h,
                        colorMode: colorMode
                    };
                }

                f.seek(payload, 1);
            }

            return null;
        });
    }

    function readJpegIccProfileName(fileObj) {
        return withBinaryFile(fileObj, function (f) {
            if (f.read(2) !== "\xFF\xD8") {
                return null;
            }

            var chunks = [];
            var totalChunks = 0;

            while (!f.eof) {
                var m1 = f.read(1);
                if (!m1 || m1.charCodeAt(0) !== 0xFF) break;
                var m2 = f.read(1);
                if (!m2) break;
                var marker = m2.charCodeAt(0);
                if (marker === 0xD9 || marker === 0xDA) break;

                var segLenHi = f.read(1).charCodeAt(0);
                var segLenLo = f.read(1).charCodeAt(0);
                var segLen = (segLenHi << 8) | segLenLo;
                var payload = segLen - 2;
                if (payload < 0) break;

                if (marker === 0xE2) {
                    var app2 = f.read(payload);
                    if (app2 && app2.substr(0, 12) === "ICC_PROFILE\x00" && app2.length >= 14) {
                        var seqNo = _byteChar(app2, 12);
                        var seqTotal = _byteChar(app2, 13);
                        if (seqNo > 0) chunks[seqNo - 1] = app2.substring(14);
                        if (seqTotal > totalChunks) totalChunks = seqTotal;
                    }
                } else {
                    f.seek(payload, 1);
                }
            }

            if (!chunks.length) return null;
            var data = "";
            var i;
            for (i = 0; i < (totalChunks || chunks.length); i++) {
                if (!chunks[i]) return "Embedded";
                data += chunks[i];
            }
            return _extractIccProfileName(data) || "Embedded";
        });
    }

    function readPsdLikeIccProfileName(fileObj) {
        return withBinaryFile(fileObj, function (f) {
            var header = f.read(26);
            if (!header || header.length < 26 || header.substr(0, 4) !== "8BPS") {
                return null;
            }

            var colorDataLen = _read32(f.read(4), 0, false);
            if (colorDataLen > 0) f.seek(colorDataLen, 1);

            var resLen = _read32(f.read(4), 0, false);
            var resEnd = f.tell() + resLen;

            while (f.tell() < resEnd) {
                var sig = f.read(4);
                var idBytes = f.read(2);
                if (!sig || sig.length < 4 || !idBytes || idBytes.length < 2) break;
                var resId = _read16(idBytes, 0, false);

                var nameLenByte = f.read(1);
                if (nameLenByte === "") break;
                var nameLen = _byteChar(nameLenByte, 0);
                if (nameLen > 0) f.read(nameLen);
                if ((1 + nameLen) % 2 === 1) f.read(1);

                var size = _read32(f.read(4), 0, false);
                if (resId === 0x040F && size > 0) {
                    var profileData = f.read(size);
                    if (size % 2 === 1) f.read(1);
                    return _extractIccProfileName(profileData) || "Embedded";
                }

                if (size > 0) f.seek(size, 1);
                if (size % 2 === 1) f.read(1);
            }

            return null;
        });
    }

    function readTiffIccProfileName(fileObj) {
        return withBinaryFile(fileObj, function (f) {
            var b1 = f.read(1), b2 = f.read(1);
            if (b1 === "" || b2 === "") {
                return null;
            }

            var little = false;
            var c1 = _byteChar(b1, 0), c2 = _byteChar(b2, 0);
            if (c1 === 0x49 && c2 === 0x49) little = true;
            else if (c1 === 0x4D && c2 === 0x4D) little = false;
            else {
                return null;
            }

            var magic = _read16(f.read(2), 0, little);
            if (magic !== 42) {
                return null;
            }

            var ifdOffset = _read32(f.read(4), 0, little);
            if (!(ifdOffset > 0)) {
                return null;
            }

            f.seek(ifdOffset, 0);
            var numEntries = _read16(f.read(2), 0, little);
            var i;
            for (i = 0; i < numEntries; i++) {
                var e = f.read(12);
                if (!e || e.length < 12) break;
                var tag = _read16(e, 0, little);
                var type = _read16(e, 2, little);
                var count = _read32(e, 4, little);

                if (tag !== 34675) continue;

                var byteSize = _exifTypeSize(type) * count;
                var profileData = null;
                if (byteSize <= 4) {
                    profileData = e.substr(8, byteSize);
                } else {
                    var offset = _read32(e, 8, little);
                    var back = f.tell();
                    f.seek(offset, 0);
                    profileData = f.read(byteSize);
                    f.seek(back, 0);
                }

                return _extractIccProfileName(profileData) || "Embedded";
            }

            return null;
        });
    }

    function readEpsIccProfileName(fileObj) {
        if (!fileObj || !fileObj.exists || getExt(fileObj) !== "eps") return null;

        var beginHit = findTokenChunk(fileObj, "%BeginICCProfile", false);
        if (!beginHit) return null;

        return withBinaryFile(fileObj, function (f) {
            f.seek(beginHit.absoluteIndex, 0);

            var started = false;
            var ended = false;
            var hexParts = [];
            while (!f.eof) {
                var line = f.readln();
                if (!started) {
                    if (line.indexOf("%BeginICCProfile") === 0) started = true;
                    continue;
                }
                if (line.indexOf("%EndICCProfile") === 0) {
                    ended = true;
                    break;
                }
                hexParts.push(line);
            }

            if (!started || !ended || !hexParts.length) return null;
            var profileData = _hexToBinary(hexParts.join(""));
            if (!profileData) return null;
            return _extractIccProfileName(profileData) || "Embedded";
        });
    }

    function readEmbeddedIccProfileName(fileObj) {
        if (!fileObj || !fileObj.exists) return null;
        var ext = getExt(fileObj);
        if (ext === "png") return readPngIccProfileName(fileObj);
        if (ext === "jpg" || ext === "jpeg") return readJpegIccProfileName(fileObj);
        if (ext === "psd" || ext === "psb") return readPsdLikeIccProfileName(fileObj);
        if (ext === "tif" || ext === "tiff") return readTiffIccProfileName(fileObj);
        if (ext === "eps") return readEpsIccProfileName(fileObj);
        return null;
    }

    function findTokenChunk(fileObj, token, fromTail) {
        if (!fileObj || !fileObj.exists) return null;
        if (!token) return null;

        var overlap = token.length + 64;
        var chunkSize = 65536;
        return withBinaryFile(fileObj, function (f) {
            var fileLength = Number(f.length) || 0;
            if (!(fileLength > 0)) {
                return null;
            }

            if (fromTail) {
                var end = fileLength;
                while (end > 0) {
                    var start = Math.max(0, end - chunkSize);
                    f.seek(start, 0);
                    var tailChunk = f.read(end - start);
                    if (tailChunk) {
                        var tailPos = tailChunk.lastIndexOf(token);
                        if (tailPos >= 0) {
                            return {
                                absoluteIndex: start + tailPos,
                                chunk: tailChunk,
                                chunkOffset: start,
                                tokenIndex: tailPos
                            };
                        }
                    }
                    if (start === 0) break;
                    end = start + overlap;
                }
            } else {
                var startPos = 0;
                while (startPos < fileLength) {
                    f.seek(startPos, 0);
                    var chunk = f.read(Math.min(chunkSize, fileLength - startPos));
                    if (chunk) {
                        var pos = chunk.indexOf(token);
                        if (pos >= 0) {
                            return {
                                absoluteIndex: startPos + pos,
                                chunk: chunk,
                                chunkOffset: startPos,
                                tokenIndex: pos
                            };
                        }
                    }
                    if (startPos + chunkSize >= fileLength) break;
                    startPos += (chunkSize - overlap);
                }
            }

            return null;
        });
    }

    function readPhotoshopEpsImageSize(fileObj, xmpInfo) {
        if (!fileObj || !fileObj.exists) return null;
        if (getExt(fileObj) !== "eps") return null;

        var hit = findTokenChunk(fileObj, "%ImageData:", false);
        if (!hit) return null;

        var lineText = hit.chunk.substring(hit.tokenIndex);
        var newlinePos = lineText.indexOf("\n");
        if (newlinePos >= 0) lineText = lineText.substring(0, newlinePos);
        lineText = lineText.replace(/\r/g, "");

        var reImageData = /^%ImageData:\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\b.*beginimage/i;
        var mImage = lineText.match(reImageData);
        if (!mImage) return null;

        var colorModes = {
            1: "Grayscale",
            2: "Lab",
            3: "RGB",
            4: "CMYK"
        };

        var imageData = {
            widthPx: Number(mImage[1]),
            heightPx: Number(mImage[2]),
            colorMode: colorModes[Number(mImage[4])] || "Unknown"
        };

        if (!(imageData.widthPx > 0) || !(imageData.heightPx > 0)) return null;
        return imageData;
    }

    function readBinaryImageInfo(fileObj) {
        if (!fileObj || !fileObj.exists) return null;

        var ext = getExt(fileObj);
        if (ext === "png") return readPngInfo(fileObj);
        if (ext === "jpg" || ext === "jpeg") return readJpegInfo(fileObj);
        if (ext === "tif" || ext === "tiff") return readTiffInfo(fileObj);
        return null;
    }

    function getImageFileInfo(fileObj) {
        if (!fileObj || !fileObj.exists) return null;

        var ext = getExt(fileObj);
        var merged = {};
        var xmp = getXmpImageInfo(fileObj);
        if (xmp) {
            if (xmp.widthPx) merged.widthPx = xmp.widthPx;
            if (xmp.heightPx) merged.heightPx = xmp.heightPx;
            if (xmp.colorMode) merged.colorMode = xmp.colorMode;
            if (xmp.iccProfileName) merged.iccProfileName = xmp.iccProfileName;
        }

        if (ext === "jpg" || ext === "jpeg") {
            var exif = getExifInfoForJpeg(fileObj);
            if (exif) {
                if (!merged.widthPx && exif.widthPx) merged.widthPx = exif.widthPx;
                if (!merged.heightPx && exif.heightPx) merged.heightPx = exif.heightPx;
                if (!merged.colorMode && exif.colorMode) merged.colorMode = exif.colorMode;
            }
        }

        var binary = null;
        if (ext === "eps") {
            binary = readPhotoshopEpsImageSize(fileObj, xmp);
            if (!binary) return null;
        } else {
            binary = readBinaryImageInfo(fileObj);
        }
        if (binary) {
            if (binary.widthPx) merged.widthPx = binary.widthPx;
            if (binary.heightPx) merged.heightPx = binary.heightPx;
            if (!merged.colorMode && binary.colorMode) merged.colorMode = binary.colorMode;
        }

        if (!merged.iccProfileName) {
            var embeddedIcc = readEmbeddedIccProfileName(fileObj);
            if (embeddedIcc) merged.iccProfileName = embeddedIcc;
        }

        if (!(merged.widthPx > 0) || !(merged.heightPx > 0)) return null;

        merged.widthPx = Number(merged.widthPx);
        merged.heightPx = Number(merged.heightPx);
        return merged;
    }

    function _scaleFromMatrix(m) {
        var a = m.mValueA;
        var b = m.mValueB;
        var c = m.mValueC;
        var d = m.mValueD;
        var sx = Math.sqrt(a * a + b * b);
        var sy = Math.sqrt(c * c + d * d);
        if (!(sx > 0)) sx = 1;
        if (!(sy > 0)) sy = 1;
        return { x: sx, y: sy };
    }

    function _getPlacedAspectRatio(imageInfo, scale) {
        if (!imageInfo) return null;
        if (!(imageInfo.widthPx > 0) || !(imageInfo.heightPx > 0)) return null;

        var sx = scale && scale.x > 0 ? scale.x : 1;
        var sy = scale && scale.y > 0 ? scale.y : 1;
        var ratio = (imageInfo.widthPx * sx) / (imageInfo.heightPx * sy);
        return (isFinite(ratio) && ratio > 0) ? ratio : null;
    }

    function getPlacedItemSizeNoRotationPt(item, imageInfo) {
        try {
            var gb = item.geometricBounds;
            var wB = gb[2] - gb[0];
            var hB = gb[1] - gb[3];
            if (!(wB > 0 && hB > 0)) return null;

            var m = item.matrix;
            var sc = _scaleFromMatrix(m);
            var cosT = m.mValueA / sc.x;
            var sinT = m.mValueB / sc.x;
            if (!isFinite(cosT) || !isFinite(sinT)) {
                cosT = 1;
                sinT = 0;
            }

            var ac = Math.abs(cosT);
            var as = Math.abs(sinT);
            var denom = (ac * ac) - (as * as);
            var aspect = _getPlacedAspectRatio(imageInfo, sc);

            if (!aspect && isPlacedItem(item)) {
                aspect = _getPlacedAspectRatio(getImageInfoFromPlacedItem(item), sc);
            }

            var w;
            var h;
            if (aspect) {
                var denomW = (ac * aspect) + as;
                var denomH = (as * aspect) + ac;
                var hFromW = denomW > 0 ? (wB / denomW) : NaN;
                var hFromH = denomH > 0 ? (hB / denomH) : NaN;

                if (isFinite(hFromW) && hFromW > 0 && isFinite(hFromH) && hFromH > 0) {
                    h = (hFromW + hFromH) / 2;
                } else if (isFinite(hFromW) && hFromW > 0) {
                    h = hFromW;
                } else if (isFinite(hFromH) && hFromH > 0) {
                    h = hFromH;
                }

                if (isFinite(h) && h > 0) {
                    w = h * aspect;
                }
            }

            if (!(w > 0 && h > 0)) {
                if (Math.abs(denom) < 0.0001) return null;
                w = (wB * ac - hB * as) / denom;
                h = (hB * ac - wB * as) / denom;
            }

            w = Math.abs(w);
            h = Math.abs(h);
            if (!(w > 0 && h > 0)) return null;

            return { widthPt: w, heightPt: h, scaleX: sc.x, scaleY: sc.y };
        } catch (e) {
            return null;
        }
    }

    function getPlacedItemEffectivePpi(item, imageInfo) {
        if (!isPlacedItem(item)) return null;
        var img = imageInfo || getImageInfoFromPlacedItem(item);
        if (!img || !(img.widthPx > 0) || !(img.heightPx > 0)) return null;
        var size = getPlacedItemSizeNoRotationPt(item, img);
        if (!size || !(size.widthPt > 0) || !(size.heightPt > 0)) return null;

        var ppiX = (img.widthPx * 72) / size.widthPt;
        var ppiY = (img.heightPx * 72) / size.heightPt;
        if (!(ppiX > 0 && ppiY > 0) || !isFinite(ppiX) || !isFinite(ppiY)) return null;

        return { x: ppiX, y: ppiY };
    }

    function getImageInfoFromPlacedItem(item) {
        if (!isPlacedItem(item)) return null;
        var f = _getLinkFileFromPlacedItem(item);
        if (!f) return null;
        return getImageFileInfo(f);
    }

    function getPlacedItemSnapshot(item) {
        if (!isPlacedItem(item)) return null;
        var f = _getLinkFileFromPlacedItem(item);
        if (!f) return null;

        var info = getImageFileInfo(f);
        var size = getPlacedItemSizeNoRotationPt(item, info);
        var ppi = getPlacedItemEffectivePpi(item, info);

        return {
            item: item,
            file: f,
            fileName: decodeFileDisplayName(f.name),
            imageInfo: info,
            placedSizePt: size,
            effectivePpi: ppi
        };
    }

    function getPlacedItemLayerInfo(item) {
        if (!isPlacedItem(item)) return null;
        try {
            var layer = item.layer;
            if (!layer) return null;
            return {
                layer: layer,
                name: layer.name || ""
            };
        } catch (e) {
            return null;
        }
    }

    function getPlacedItemArtboardInfo(item, doc) {
        if (!isPlacedItem(item)) return null;

        var targetDoc = null;
        try {
            targetDoc = doc || app.activeDocument;
        } catch (e0) {
            targetDoc = null;
        }
        if (!targetDoc || !targetDoc.artboards || !targetDoc.artboards.length) return null;

        var bounds = _getItemBoundsPreferVisible(item);
        if (!bounds || bounds.length < 4) return null;

        var centerX = (bounds[0] + bounds[2]) / 2;
        var centerY = (bounds[1] + bounds[3]) / 2;
        var i;
        for (i = 0; i < targetDoc.artboards.length; i++) {
            var rect;
            try {
                rect = targetDoc.artboards[i].artboardRect;
            } catch (e1) {
                rect = null;
            }
            if (!rect || rect.length < 4) continue;

            var left = rect[0];
            var top = rect[1];
            var right = rect[2];
            var bottom = rect[3];
            if (centerX >= left && centerX <= right && centerY <= top && centerY >= bottom) {
                return {
                    index: i,
                    name: targetDoc.artboards[i].name || "",
                    rect: rect
                };
            }
        }

        return null;
    }

    function _getItemBoundsPreferVisible(item) {
        var bounds = null;
        try {
            bounds = item.visibleBounds;
        } catch (e1) {
            bounds = null;
        }
        if (!bounds || bounds.length < 4) {
            try {
                bounds = item.geometricBounds;
            } catch (e2) {
                bounds = null;
            }
        }
        return (bounds && bounds.length >= 4) ? bounds : null;
    }

    function formatEffectivePpi(ppi) {
        if (!ppi || !(ppi.x > 0) || !(ppi.y > 0)) return "取得不可";

        var x = Math.round(ppi.x);
        var y = Math.round(ppi.y);
        return x === y ? String(x) + " ppi" : (x + " x " + y + " ppi");
    }

    function formatEntryPpiValue(snapshot) {
        if (!snapshot) return "取得不可";
        return formatEffectivePpi(snapshot.effectivePpi).replace(/\s*ppi$/i, "");
    }

    function formatRelativePpiRatio(snapshot, baseSnapshot) {
        var cur = snapshot && snapshot.effectivePpi ? snapshot.effectivePpi : null;
        var base = baseSnapshot && baseSnapshot.effectivePpi ? baseSnapshot.effectivePpi : null;
        if (!cur || !base || !(cur.x > 0) || !(base.x > 0)) return "-";

        var ratio = Math.round((base.x / cur.x) * 100);
        if (!(ratio > 0)) return "-";
        return "No.１比" + String(ratio) + "%";
    }

    function formatSnapshotColorLabel(snapshot) {
        var color = snapshot && snapshot.imageInfo && snapshot.imageInfo.colorMode ? snapshot.imageInfo.colorMode : "-";
        var icc = snapshot && snapshot.imageInfo && snapshot.imageInfo.iccProfileName ? snapshot.imageInfo.iccProfileName : "-";
        return (icc && icc !== "-") ? (color + "（" + icc + "）") : color;
    }

    function getSnapshotDirLabel(snapshot, docDir) {
        var dir = "";
        try {
            dir = snapshot && snapshot.file && snapshot.file.parent ? String(snapshot.file.parent.fsName) : "";
        } catch (e) {
            dir = "";
        }
        return getDirDisplayLabel(dir, docDir || "");
    }

    function getCollapsedGroupColor(group) {
        if (!group || !group.entries || !group.entries.length) return "-";
        var first = formatSnapshotColorLabel(group.entries[0]);
        var i;
        for (i = 1; i < group.entries.length; i++) {
            if (formatSnapshotColorLabel(group.entries[i]) !== first) return "（複数）";
        }
        return first;
    }

    function getCollapsedGroupDir(group, docDir) {
        if (!group || !group.entries || !group.entries.length) return "—";

        var firstRaw = "";
        var allSame = true;
        var allUnderDoc = true;
        var docNorm = normalizePathForKey(docDir || "");
        var i;

        for (i = 0; i < group.entries.length; i++) {
            var raw = "";
            try {
                raw = group.entries[i].file && group.entries[i].file.parent ? String(group.entries[i].file.parent.fsName) : "";
            } catch (e) {
                raw = "";
            }
            if (i === 0) firstRaw = raw;
            else if (raw !== firstRaw) allSame = false;

            var rawNorm = normalizePathForKey(raw);
            if (!(docNorm && (rawNorm === docNorm || rawNorm.indexOf(docNorm + "/") === 0))) {
                allUnderDoc = false;
            }
        }

        if (allSame) return getSnapshotDirLabel(group.entries[0], docDir);
        if (allUnderDoc) return "[同階層]（複数）";
        return "（複数）";
    }

    function hasSnapshotFileNameIssue(snapshot) {
        if (!snapshot) return false;
        return hasNfdToNfcIssue(snapshot.fileName || (snapshot.file && snapshot.file.name ? decodeFileDisplayName(snapshot.file.name) : ""));
    }

    function hasGroupFileNameIssue(group) {
        if (!group) return false;
        if (hasNfdToNfcIssue(group.name || "")) return true;
        if (!group.entries || !group.entries.length) return false;
        var i;
        for (i = 0; i < group.entries.length; i++) {
            if (hasSnapshotFileNameIssue(group.entries[i])) return true;
        }
        return false;
    }

    function collectImageSnapshotsFromActiveDocument(doc, options) {
        var targetDoc = doc || app.activeDocument;
        var opts = options || {};
        var showProgress = opts.showProgress !== false;
        var progressTitle = opts.progressTitle || "情報取得中";
        var progressMinCount = Number(opts.progressMinCount);
        if (!(progressMinCount > 0)) progressMinCount = 1;
        var items = collectPlacedItemsFromActiveDocument(targetDoc);
        var out = [];
        var progress = null;
        var i;
        if (showProgress && items.length >= progressMinCount) {
            progress = createProcessingProgress(items.length, progressTitle);
        }

        try {
            for (i = 0; i < items.length; i++) {
                var snapshot = getPlacedItemSnapshot(items[i]);
                if (snapshot && snapshot.file && snapshot.imageInfo && snapshot.imageInfo.widthPx > 0 && snapshot.imageInfo.heightPx > 0) {
                    out.push(snapshot);
                }
                if (progress) {
                    var currentName = (snapshot && snapshot.file && snapshot.file.name) ? decodeFileDisplayName(snapshot.file.name) : "";
                    progress.update(i + 1, currentName);
                }
            }
        } finally {
            if (progress) progress.close();
        }
        return out;
    }

    function groupFileGroupsByBaseName(fileGroups) {
        var src = fileGroups || [];
        var byKey = {};
        function hasExt(arr, ext) {
            var i;
            for (i = 0; i < arr.length; i++) {
                if (arr[i] === ext) return true;
            }
            return false;
        }
        var i;

        for (i = 0; i < src.length; i++) {
            var group = src[i];
            if (!group) continue;

            var baseName = group.baseName || getNameWithoutExtension(group.name || "");
            var baseKey = normalizePathForKey(baseName);
            if (!byKey[baseKey]) {
                byKey[baseKey] = {
                    baseName: baseName,
                    baseKey: baseKey,
                    fileGroups: [],
                    totalFiles: 0,
                    totalEntries: 0,
                    exts: []
                };
            }

            byKey[baseKey].fileGroups.push(group);
            byKey[baseKey].totalFiles++;
            byKey[baseKey].totalEntries += (group.entries && group.entries.length) ? group.entries.length : 0;

            if (group.ext && group.ext !== "-" && !hasExt(byKey[baseKey].exts, group.ext)) {
                byKey[baseKey].exts.push(group.ext);
            }
        }

        var list = [];
        var k;
        for (k in byKey) {
            if (byKey.hasOwnProperty(k)) list.push(byKey[k]);
        }

        list.sort(function (a, b) {
            var an = String(a.baseName || "").toLowerCase();
            var bn = String(b.baseName || "").toLowerCase();
            if (an < bn) return -1;
            if (an > bn) return 1;
            return 0;
        });

        return list;
    }

    function groupSnapshotsByFile(snapshots) {
        var src = snapshots || [];
        var groupsByKey = {};
        var i;

        for (i = 0; i < src.length; i++) {
            var snapshot = src[i];
            var fileName = snapshot && snapshot.file ? decodeFileDisplayName(snapshot.file.name) : "(unknown)";
            var key = normalizePathForKey(snapshot && snapshot.file ? (snapshot.file.fsName || snapshot.file.fullName || fileName) : fileName);

            if (!groupsByKey[key]) {
                groupsByKey[key] = {
                    key: key,
                    name: fileName,
                    baseName: getNameWithoutExtension(fileName),
                    baseKey: normalizePathForKey(getNameWithoutExtension(fileName)),
                    ext: snapshot && snapshot.file ? (getImageExtension(snapshot.file) || "-") : "-",
                    entries: [],
                    firstIndex: i
                };
            }
            groupsByKey[key].entries.push(snapshot);
        }

        var groups = [];
        var k;
        for (k in groupsByKey) {
            if (groupsByKey.hasOwnProperty(k)) groups.push(groupsByKey[k]);
        }

        groups.sort(function (a, b) {
            var an = String(a.name || "").toLowerCase();
            var bn = String(b.name || "").toLowerCase();
            if (an < bn) return -1;
            if (an > bn) return 1;
            return a.firstIndex - b.firstIndex;
        });

        for (i = 0; i < groups.length; i++) {
            groups[i].entries.sort(function (a, b) {
                var ap = (a && a.effectivePpi && a.effectivePpi.x > 0) ? Math.round(a.effectivePpi.x) : 0;
                var bp = (b && b.effectivePpi && b.effectivePpi.x > 0) ? Math.round(b.effectivePpi.x) : 0;
                if (ap !== bp) return bp - ap;
                return 0;
            });
        }

        return groups;
    }

    function getDocumentDir(doc) {
        try {
            return doc && doc.fullName && doc.fullName.parent ? String(doc.fullName.parent.fsName) : "";
        } catch (e) {
            return "";
        }
    }

    function buildLinkedImageListModel(doc, options) {
        var targetDoc = doc || app.activeDocument;
        var docDir = getDocumentDir(targetDoc);
        var snapshots = collectImageSnapshotsFromActiveDocument(targetDoc, options || null);
        var groups = groupSnapshotsByFile(snapshots);
        return {
            docDir: docDir,
            groups: groups,
            baseNameGroups: groupFileGroupsByBaseName(groups)
        };
    }

    function collectRows(doc, options) {
        return buildLinkedImageListModel(doc || app.activeDocument, options || null);
    }

    function groupSnapshotsByFileAndPpi(snapshots, docDir) {
        var src = snapshots || [];
        var groups = {};
        var i;

        for (i = 0; i < src.length; i++) {
            var snapshot = src[i];
            if (!snapshot || !snapshot.file || !snapshot.imageInfo) continue;

            var fileName = snapshot.file.name ? decodeFileDisplayName(snapshot.file.name) : "(unknown)";
            var ext = getImageExtension(snapshot.file) || "-";
            var ppiLabel = formatEffectivePpi(snapshot.effectivePpi);
            var key = normalizePathForKey(snapshot.file.fsName || snapshot.file.fullName || fileName);

            if (!groups[key]) {
                groups[key] = {
                    key: key,
                    name: fileName,
                    ext: ext,
                    parentDir: (snapshot.file.parent && snapshot.file.parent.fsName) ? String(snapshot.file.parent.fsName).replace(/\\+/g, "/") : "",
                    parentDirLabel: getDirDisplayLabel(
                        (snapshot.file.parent && snapshot.file.parent.fsName) ? String(snapshot.file.parent.fsName) : "",
                        docDir || ""
                    ),
                    color: snapshot.imageInfo.colorMode || "-",
                    icc: snapshot.imageInfo.iccProfileName || "-",
                    firstIndex: i,
                    ppiGroups: {},
                    ppiOrder: []
                };
            }

            if (!groups[key].ppiGroups[ppiLabel]) {
                groups[key].ppiGroups[ppiLabel] = {
                    ppi: ppiLabel,
                    count: 0,
                    snapshots: []
                };
                groups[key].ppiOrder.push(ppiLabel);
            }

            groups[key].ppiGroups[ppiLabel].count++;
            groups[key].ppiGroups[ppiLabel].snapshots.push(snapshot);
        }

        var list = [];
        var k;
        for (k in groups) {
            if (groups.hasOwnProperty(k)) list.push(groups[k]);
        }

        list.sort(function (a, b) {
            var an = String(a.name || "").toLowerCase();
            var bn = String(b.name || "").toLowerCase();
            if (an < bn) return -1;
            if (an > bn) return 1;
            return a.firstIndex - b.firstIndex;
        });

        return list;
    }

    function focusPlacedItemInView(item) {
        if (!isPlacedItem(item)) return false;

        var doc;
        try {
            doc = app.activeDocument;
        } catch (e0) {
            return false;
        }

        try {
            app.bringToFront();
        } catch (e1) {}

        var selected = false;
        try {
            doc.selection = null;
            doc.selection = [item];
            item.selected = true;
            selected = true;
        } catch (e2) {
            selected = false;
        }

        var bounds = _getItemBoundsPreferVisible(item);
        var centered = false;
        if (bounds && bounds.length >= 4) {
            try {
                var centerX = (bounds[0] + bounds[2]) / 2;
                var centerY = (bounds[1] + bounds[3]) / 2;
                doc.activeView.centerPoint = [centerX, centerY];
                centered = true;
            } catch (e3) {
                centered = false;
            }
        }

        try {
            app.redraw();
        } catch (e4) {}

        return selected && centered;
    }

    function focusPlacedItemsInView(items) {
        var src = items || [];
        var targets = [];
        var i;
        for (i = 0; i < src.length; i++) {
            if (isPlacedItem(src[i])) targets.push(src[i]);
        }
        if (!targets.length) return false;

        var doc;
        try {
            doc = app.activeDocument;
        } catch (e0) {
            return false;
        }

        try {
            app.bringToFront();
        } catch (e1) {}

        var selected = false;
        try {
            doc.selection = null;
            doc.selection = targets;
            for (i = 0; i < targets.length; i++) {
                targets[i].selected = true;
            }
            selected = true;
        } catch (e2) {
            selected = false;
        }

        var unionBounds = null;
        for (i = 0; i < targets.length; i++) {
            var bounds = _getItemBoundsPreferVisible(targets[i]);
            if (!bounds || bounds.length < 4) continue;
            if (!unionBounds) {
                unionBounds = [bounds[0], bounds[1], bounds[2], bounds[3]];
            } else {
                if (bounds[0] < unionBounds[0]) unionBounds[0] = bounds[0];
                if (bounds[1] > unionBounds[1]) unionBounds[1] = bounds[1];
                if (bounds[2] > unionBounds[2]) unionBounds[2] = bounds[2];
                if (bounds[3] < unionBounds[3]) unionBounds[3] = bounds[3];
            }
        }

        var centered = false;
        if (unionBounds && unionBounds.length >= 4) {
            try {
                var centerX = (unionBounds[0] + unionBounds[2]) / 2;
                var centerY = (unionBounds[1] + unionBounds[3]) / 2;
                doc.activeView.centerPoint = [centerX, centerY];
                centered = true;
            } catch (e3) {
                centered = false;
            }
        }

        try {
            app.redraw();
        } catch (e4) {}

        return selected && centered;
    }

    function canOpenFileInPhotoshop(fileObj) {
        if (!fileObj || !fileObj.exists) return false;
        var name = String(fileObj.name || "");
        return /\.(psd|psb|tif|tiff|jpg|jpeg|png|eps|pdf)$/i.test(name);
    }

    function escapeForPhotoshopJs(value) {
        return String(value || "")
            .replace(/\\/g, "\\\\")
            .replace(/'/g, "\\'")
            .replace(/\r/g, "\\r")
            .replace(/\n/g, "\\n");
    }

    function activatePhotoshop() {
        try {
            if (typeof BridgeTalk !== "undefined" && BridgeTalk.bringToFront) {
                BridgeTalk.bringToFront("photoshop");
                return true;
            }
        } catch (e0) {}

        try {
            var bt = new BridgeTalk();
            bt.target = "photoshop";
            bt.body = "try { app.bringToFront(); } catch (e) {}";
            bt.send();
            return true;
        } catch (e1) {}

        return false;
    }

    function openFilesInPhotoshop(fileObjs) {
        var src = fileObjs || [];
        var files = [];
        var seen = {};
        var i;
        for (i = 0; i < src.length; i++) {
            var f = src[i] || null;
            if (!f || !f.exists) continue;
            if (!canOpenFileInPhotoshop(f)) continue;
            var key = String(f.fsName || f.fullName || f.name || i);
            if (seen[key]) continue;
            seen[key] = true;
            files.push(f);
        }

        if (!files.length) {
            alert("Photoshopで開けるリンクファイルがありません。");
            return false;
        }

        if (typeof BridgeTalk === "undefined") {
            alert("BridgeTalkが使用できないため、Photoshopを開けません。");
            return false;
        }

        try {
            if (!BridgeTalk.isRunning("photoshop")) {
                BridgeTalk.launch("photoshop");
            }
        } catch (e0) {}

        activatePhotoshop();

        var ps = [];
        ps.push("try { app.bringToFront(); } catch (e) {}");
        ps.push("var files = [];");
        for (i = 0; i < files.length; i++) {
            ps.push("files.push(new File('" + escapeForPhotoshopJs(files[i].fsName) + "'));");
        }
        ps.push("for (var i = 0; i < files.length; i++) {");
        ps.push("    var f = files[i];");
        ps.push("    if (!f || !f.exists) continue;");
        ps.push("    try { app.open(f); } catch (e) {}");
        ps.push("}");

        var bt = new BridgeTalk();
        bt.target = "photoshop";
        bt.body = ps.join("\n");
        bt.onError = function (error) {
            alert("Photoshop 通信エラー: " + (error && error.body ? error.body : error));
        };
        bt.send();
        return true;
    }

    function openFileInPhotoshop(fileObj) {
        return openFilesInPhotoshop(fileObj ? [fileObj] : []);
    }

    function openSnapshotInPhotoshop(snapshot) {
        var fileObj = null;
        try {
            fileObj = snapshot && snapshot.file ? snapshot.file : null;
        } catch (e0) {
            fileObj = null;
        }
        if (!fileObj && snapshot && snapshot.item) {
            fileObj = _getLinkFileFromPlacedItem(snapshot.item);
        }
        return openFileInPhotoshop(fileObj);
    }

    function openSnapshotsInPhotoshop(snapshots) {
        var src = snapshots || [];
        var files = [];
        var i;
        for (i = 0; i < src.length; i++) {
            var snapshot = src[i];
            var fileObj = null;
            try {
                fileObj = snapshot && snapshot.file ? snapshot.file : null;
            } catch (e0) {
                fileObj = null;
            }
            if (!fileObj && snapshot && snapshot.item) {
                fileObj = _getLinkFileFromPlacedItem(snapshot.item);
            }
            if (fileObj) files.push(fileObj);
        }
        return openFilesInPhotoshop(files);
    }

    return {
        collectPlacedItemsFromSelection: collectPlacedItemsFromSelection,
        collectPlacedItemsFromActiveDocument: collectPlacedItemsFromActiveDocument,
        collectImageSnapshotsFromActiveDocument: collectImageSnapshotsFromActiveDocument,
        groupSnapshotsByFile: groupSnapshotsByFile,
        getDocumentDir: getDocumentDir,
        buildLinkedImageListModel: buildLinkedImageListModel,
        collectRows: collectRows,
        getPlacedItemFile: _getLinkFileFromPlacedItem,
        normalizePathForKey: normalizePathForKey,
        normalizePathDisplay: normalizePathDisplay,
        getDirDisplayLabel: getDirDisplayLabel,
        getNameWithoutExtension: getNameWithoutExtension,
        getImageExtension: getImageExtension,
        getImageFileInfo: getImageFileInfo,
        createProcessingProgress: createProcessingProgress,
        normalizeNfdToNfcLite: normalizeNfdToNfcLite,
        hasNfdToNfcIssue: hasNfdToNfcIssue,
        getPlacedItemSizeNoRotationPt: getPlacedItemSizeNoRotationPt,
        getPlacedItemEffectivePpi: getPlacedItemEffectivePpi,
        getPlacedItemSnapshot: getPlacedItemSnapshot,
        getPlacedItemLayerInfo: getPlacedItemLayerInfo,
        getPlacedItemArtboardInfo: getPlacedItemArtboardInfo,
        formatEffectivePpi: formatEffectivePpi,
        formatEntryPpiValue: formatEntryPpiValue,
        formatRelativePpiRatio: formatRelativePpiRatio,
        formatSnapshotColorLabel: formatSnapshotColorLabel,
        getSnapshotDirLabel: getSnapshotDirLabel,
        hasSnapshotFileNameIssue: hasSnapshotFileNameIssue,
        hasGroupFileNameIssue: hasGroupFileNameIssue,
        getCollapsedGroupColor: getCollapsedGroupColor,
        getCollapsedGroupDir: getCollapsedGroupDir,
        groupFileGroupsByBaseName: groupFileGroupsByBaseName,
        groupSnapshotsByFileAndPpi: groupSnapshotsByFileAndPpi,
        focusPlacedItemInView: focusPlacedItemInView,
        focusPlacedItemsInView: focusPlacedItemsInView,
        canOpenFileInPhotoshop: canOpenFileInPhotoshop,
        openFilesInPhotoshop: openFilesInPhotoshop,
        openFileInPhotoshop: openFileInPhotoshop,
        openSnapshotInPhotoshop: openSnapshotInPhotoshop,
        openSnapshotsInPhotoshop: openSnapshotsInPhotoshop
    };
})();
