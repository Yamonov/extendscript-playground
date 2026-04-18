#target illustrator

(function () {
    var snippet = null;

    function loadSnippet() {
        var baseFolder = File($.fileName).parent;
        var snippetFile = File(baseFolder.fsName + "/linkpanel_snippet.jsx");

        if (!snippetFile.exists) {
            alert("linkpanel_snippet.jsx が見つかりません。");
            return false;
        }

        try {
            snippetFile.encoding = "UTF-8";
            if (!snippetFile.open("r")) {
                alert("linkpanel_snippet.jsx を開けません。");
                return false;
            }
            var snippetSource = snippetFile.read();
            snippetFile.close();
            eval(snippetSource);
        } catch (e) {
            try {
                if (snippetFile.opened) snippetFile.close();
            } catch (e2) {}
            alert("linkpanel_snippet.jsx の読み込みに失敗しました。\n" + e);
            return false;
        }

        snippet = $.global.LinkPanelSnippet || null;
        if (!snippet) {
            alert("LinkPanelSnippet を読み込めませんでした。");
            return false;
        }

        return true;
    }

    function showDialog(model) {
        var targetModel = model || null;
        if (!targetModel) return false;

        var win = new Window("dialog", "リンク画像の実効解像度");
        win.orientation = "column";
        win.alignChildren = ["fill", "top"];

        var duplicateBaseNameMarkers = {};
        var i;
        for (i = 0; i < targetModel.baseNameGroups.length; i++) {
            var baseGroup = targetModel.baseNameGroups[i];
            if (!baseGroup || baseGroup.totalFiles < 2) continue;
            var j;
            var lastIndex = baseGroup.fileGroups.length - 1;
            for (j = 0; j < baseGroup.fileGroups.length; j++) {
                var marker = "│";
                if (j === 0) marker = "📛";
                else if (j === lastIndex) marker = "└";
                duplicateBaseNameMarkers[baseGroup.fileGroups[j].key] = marker;
            }
        }

        var info = win.add("statictext", undefined, "実在するリンク画像を一覧表示します。");
        info.alignment = ["fill", "top"];

        var countText = win.add("statictext", undefined, "件数: " + targetModel.groups.length);
        countText.alignment = ["fill", "top"];

        var list = win.add("listbox", undefined, [], {
            multiselect: true,
            numberOfColumns: 7,
            showHeaders: true,
            columnTitles: ["", "", "ファイル名", "形式", "実効PPI", "カラー", "親ディレクトリ"],
            columnWidths: [18, 20, 314, 46, 72, 225, 271]
        });
        list.preferredSize = [980, 420];

        var openStates = {};

        function getSelectedRows() {
            if (!list.selection) return [];
            return (list.selection instanceof Array) ? list.selection : [list.selection];
        }

        function getSelectedSnapshots() {
            var rows = getSelectedRows();
            var snapshots = [];
            var i;
            for (i = 0; i < rows.length; i++) {
                if (rows[i] && rows[i].rowKind === "entry" && rows[i].snapshot) {
                    snapshots.push(rows[i].snapshot);
                }
            }
            return snapshots;
        }

        function fillList() {
            try {
                if (typeof list.removeAll === "function") list.removeAll();
                else while (list.items.length) list.remove(0);
            } catch (e4) {}

            var i, j;
            for (i = 0; i < targetModel.groups.length; i++) {
                var group = targetModel.groups[i];
                var isMulti = group.entries.length > 1;
                var isOpen = !!openStates[group.key];
                var skipMarker = duplicateBaseNameMarkers[group.key] || "";
                var issueMarker = snippet.hasGroupFileNameIssue(group) ? "🧨" : "";
                var parentName = "";
                var parentPpi = "";
                var parentColor = "";
                var parentDir = "";

                if (isMulti) {
                    parentName = (isOpen ? "🔻" : "▶") + group.name + (isOpen ? "" : ("【×" + String(group.entries.length) + "】"));
                    parentPpi = "（複数）";
                    parentColor = snippet.getCollapsedGroupColor(group);
                    parentDir = snippet.getCollapsedGroupDir(group, targetModel.docDir);
                } else {
                    parentName = "　" + group.name;
                    parentPpi = snippet.formatEntryPpiValue(group.entries[0]);
                    parentColor = snippet.formatSnapshotColorLabel(group.entries[0]);
                    parentDir = snippet.getSnapshotDirLabel(group.entries[0], targetModel.docDir);
                }

                var parentItem = list.add("item", "");
                parentItem.text = issueMarker;
                parentItem.subItems[0].text = skipMarker;
                parentItem.subItems[1].text = parentName;
                parentItem.subItems[2].text = group.ext;
                parentItem.subItems[3].text = parentPpi;
                parentItem.subItems[4].text = parentColor;
                parentItem.subItems[5].text = parentDir;
                parentItem.rowKind = isMulti ? "group" : "entry";
                parentItem.groupKey = group.key;
                parentItem.snapshot = isMulti ? null : group.entries[0];

                if (isMulti && isOpen) {
                    var baseEntry = group.entries[0];
                    for (j = 0; j < group.entries.length; j++) {
                        var entry = group.entries[j];
                        var childItem = list.add("item", "");
                        childItem.text = snippet.hasSnapshotFileNameIssue(entry) ? "🧨" : "";
                        var currentPpi = snippet.formatEntryPpiValue(entry);
                        var childLabel = "　┗━" + String(j + 1) + ":\t" + currentPpi + " ppi\t\t";
                        if (j > 0) {
                            var prevPpi = snippet.formatEntryPpiValue(group.entries[j - 1]);
                            if (currentPpi === prevPpi) childLabel += "----";
                            else childLabel += "（" + snippet.formatRelativePpiRatio(entry, baseEntry) + "）";
                        }
                        childItem.subItems[0].text = skipMarker;
                        childItem.subItems[1].text = childLabel;
                        childItem.subItems[2].text = " - ";
                        childItem.subItems[3].text = currentPpi;
                        childItem.subItems[4].text = snippet.formatSnapshotColorLabel(entry);
                        childItem.subItems[5].text = snippet.getSnapshotDirLabel(entry, targetModel.docDir);
                        childItem.rowKind = "entry";
                        childItem.groupKey = group.key;
                        childItem.snapshot = entry;
                    }
                }
            }
        }

        fillList();

        var optionGroup = win.add("group");
        optionGroup.alignment = ["left", "center"];
        var selectInAiCheck = optionGroup.add("checkbox", undefined, "Illustratorで選択");
        selectInAiCheck.value = false;
        var openInPhotoshopNote = optionGroup.add("statictext", undefined, "項目をダブルクリックするとPhotoshopで開きます");
        selectInAiCheck.onClick = function () {
            try {
                list.selection = null;
            } catch (e5) {}
        };

        list.onChange = function () {
            var rows = getSelectedRows();
            if (!rows.length) return;

            if (rows.length === 1 && rows[0].rowKind === "group") {
                openStates[rows[0].groupKey] = !openStates[rows[0].groupKey];
                fillList();
                return;
            }

            if (!selectInAiCheck.value) return;
            var snapshots = getSelectedSnapshots();
            if (!snapshots.length) return;

            var items = [];
            var i;
            for (i = 0; i < snapshots.length; i++) {
                if (snapshots[i] && snapshots[i].item) items.push(snapshots[i].item);
            }
            if (!items.length) return;
            snippet.focusPlacedItemsInView(items);
        };

        list.onDoubleClick = function () {
            var snapshots = getSelectedSnapshots();
            if (!snapshots.length) return;
            if (!snippet.openSnapshotsInPhotoshop(snapshots)) return;
            try {
                win.close(1);
            } catch (e6) {}
        };

        var buttons = win.add("group");
        buttons.alignment = ["right", "center"];
        buttons.add("button", undefined, "閉じる", { name: "ok" });

        win.center();
        win.show();
        return true;
    }

    if (!app.documents.length) {
        alert("ドキュメントを開いてください。");
        return;
    }

    if (!loadSnippet()) return;

    var progressOptions = { progressMinCount: 21 };
    var model = snippet.collectRows
        ? snippet.collectRows(app.activeDocument, progressOptions)
        : snippet.buildLinkedImageListModel(app.activeDocument, progressOptions);
    if (!model.groups.length) {
        alert("表示できるリンク画像がありません。");
        return;
    }

    showDialog(model);
})();
