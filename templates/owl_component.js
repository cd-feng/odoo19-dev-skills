/** @odoo-module **/

import { Component, useState, onWillStart, onMounted } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";
import { registry } from "@web/core/registry";
import { rpc } from "@web/core/network/rpc"; // Odoo 19 正确导入方式

export class MyOwlComponent extends Component {
    static template = "my_module.MyOwlComponent";
    static props = {
        title: { type: String, optional: true },
        // 根据需要添加更多 props
    };

    setup() {
        this.title = this.props.title || "我的 OWL 组件";
        
        // 状态管理
        this.state = useState({
            counter: 0,
            partners: [],
            loading: true,
            error: null,
        });

        // 核心服务
        this.orm = useService("orm");
        this.action = useService("action");
        this.notification = useService("notification");
        this.dialog = useService("dialog");
        
        // 生命周期钩子
        onWillStart(async () => {
            await this.loadData();
        });

        onMounted(() => {
            console.log("组件已挂载");
        });
    }

    async loadData() {
        try {
            this.state.loading = true;
            // 示例 1: 使用 ORM 服务 (标准模型交互)
            this.state.partners = await this.orm.searchRead("res.partner", [], ["name", "email"], { limit: 5 });
            
            // 示例 2: 直接使用 RPC (调用自定义 Controller)
            // const result = await rpc('/my_module/dataset', { some_arg: 1 });
            
            this.state.loading = false;
        } catch (error) {
            console.error("加载数据错误:", error);
            this.state.error = error.message;
            this.state.loading = false;
            this.notification.add("数据加载失败", { type: "danger" });
        }
    }

    increment() {
        this.state.counter++;
    }

    // 示例: ORM 调用 (Server Action)
    async callServerAction() {
        try {
            const result = await this.orm.call("res.partner", "check_access_rights", ["read", false]);
            this.notification.add("权限检查结果: " + result, { type: "success" });
        } catch (error) {
            this.notification.add("服务端调用错误: " + error.message, { type: "danger" });
        }
    }

    // 示例: 触发窗口动作 (Window Action)
    openPartners() {
        this.action.doAction({
            type: "ir.actions.act_window",
            res_model: "res.partner",
            views: [[false, "list"], [false, "form"]],
            target: "current",
        });
    }

    // 示例: 直接 Controller 调用 (RPC)
    async controllerCall() {
        try {
            const result = await rpc("/web/dataset/call_kw", {
                model: "res.partner",
                method: "search_count",
                args: [[]],
                kwargs: {},
            });
            this.notification.add(`合作伙伴总数: ${result}`, { type: "info" });
        } catch (error) {
             this.notification.add("RPC 错误: " + error.message, { type: "danger" });
        }
    }
}

// 注册为客户端动作
registry.category("actions").add("my_module.action_my_owl_component", MyOwlComponent);
