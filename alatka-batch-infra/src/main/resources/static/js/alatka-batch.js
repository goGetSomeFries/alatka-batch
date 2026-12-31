function enabledFormatter(arg) {
    if (arg === true || arg === 'true') {
        return `<span class="badge bg-success">正常</span>`;
    }
    return `<span class="badge bg-danger">禁用</span>`;
}

function initEnabledSelect() {
    $(".alk-select-enabled").each(function () {
        let tomSelect = new TomSelect(this, {
            plugins: ['remove_button'],
            placeholder: '选择状态',
            options: [{value: 'true', text: '正常'}, {value: 'false', text: '禁用'}],
            items: ['true'],
            render: {
                option: function (data, escape) {
                    return `<div>${enabledFormatter(data.value)}</div>`;
                },
                item: function (data, escape) {
                    return `<div>${enabledFormatter(data.value)}</div>`;
                }
            }
        });
        $(this).data('alk-init-value', tomSelect.items[0]);
    });
}