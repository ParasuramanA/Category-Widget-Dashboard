import {
    Layout,
    Breadcrumb,
    Button,
    Space,
    Input,
} from "antd";
import {
    PlusOutlined,
    SearchOutlined,
} from "@ant-design/icons";

import useCategoriesStore from "../Store";

const { Header } = Layout;

export default function HeaderSection() {
    const { setCategoryDrawerOpen, setSearchKeys } = useCategoriesStore();
    return (
        <div>
            <Header
                style={{
                    background: "#fff",
                    padding: "6px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: "1px solid #eee",
                    height: 50
                }}
            >
                <Breadcrumb
                    items={[{ title: "Home" }, { title: "CNAPP Dashboard" }]}
                />
                <Space size="small">
                    <Input
                        placeholder="Search..."
                        prefix={<SearchOutlined />}
                        size="small"
                        style={{ width: 180 }}
                        onChange={(e) => setSearchKeys(e.target.value)}
                    />
                    <Button size="small" icon={<PlusOutlined />} onClick={() => setCategoryDrawerOpen(true)}>
                        Add Catergories
                    </Button>
                </Space>
            </Header>
        </div>
    )
}
