import {
  Card,
  Button,
  Layout,
  Popconfirm
} from "antd";
import {
  PlusOutlined,
  DeleteOutlined
} from "@ant-design/icons";

const { Content } = Layout;

import useCategoriesStore from "../Store";

export default function Categories() {
  const { categories, setDrawerOpen, removeWidget, searchKeys,setCategoryId } = useCategoriesStore();


  return (
    <div>
      {categories?.map((category) => (
        <Content key={category.title} style={{ padding: "12px 16px" }}>
          <h4 style={{ margin: "4px 0", fontSize: 14 }}>{category.title}</h4>
          <div
            style={{
              display: "flex",
              gap: 12,
              overflowX: "auto",
              paddingBottom: 8
            }}
          >
            {category?.widgets?.filter((widget) =>
              widget.checked && widget.name.toLowerCase().includes(searchKeys.toLowerCase())
            ).map((widget) => (
              <Card
                key={widget.id}
                title={
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 12 }}>{widget.name}</span>
                    <Popconfirm
                      title="Delete the Widget"
                      description={`Are you sure to delete this widget ${widget.name}?`}
                      onConfirm={()=>removeWidget(category.id, widget.id)}
                      okText="Delete"
                      cancelText="No"
                    >
                      <DeleteOutlined
                        style={{ color: "red", cursor: "pointer" }}
                      />
                    </Popconfirm>

                  </div>
                }
                size="small"
                style={{
                  minWidth: 180,
                  height: 140,
                  flex: "0 0 auto"
                }}
                styles={{ body: { padding: 6, textAlign: "center", fontSize: 12 } }}
              >
                <div>{widget.description}</div>
              </Card>
            ))}

            <Card
              size="small"
              style={{
                minWidth: 180,
                height: 140,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flex: "0 0 auto"
              }}
            >
              <Button
                size="small"
                icon={<PlusOutlined />}
                onClick={() =>{ 
                  setDrawerOpen(true)
                  setCategoryId(category.id)
                }}
              >
                Add Widget
              </Button>
            </Card>
          </div>
        </Content>
      ))}
    </div>
  )
}
