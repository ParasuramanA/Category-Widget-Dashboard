import {
  Button,
  Drawer,
  Form,
  Input,
} from "antd";
import useCategoriesStore from "../Store";
export default function AddCategory() {
    const [categoryForm] = Form.useForm();

    const { categoryDrawerOpen, setCategoryDrawerOpen, addCategory } = useCategoriesStore();
    const onCategoryHanlde = (vlaues) => {
        const { CategoryName } = vlaues;
        addCategory(CategoryName);
        categoryForm.resetFields();
        setCategoryDrawerOpen(false);

    }
    return (
        <div>
            <Drawer title="Add New Categories" placement="right" onClose={() => {
                setCategoryDrawerOpen(false)
                categoryForm.resetFields();

            }
            } open={categoryDrawerOpen}
            >
                <Form
                    form={categoryForm}
                    labelCol={{ span: 8 }}
                    wrapperCol={{ span: 16 }}
                    style={{ maxWidth: 600 }}
                    onFinish={onCategoryHanlde}
                    autoComplete="off"
                >
                    <Form.Item
                        label="Category Name: "
                        name="CategoryName"
                        rules={[{ required: true, message: 'Please input your Category Name!' }]}
                    >
                    <Input />
                    </Form.Item>
                    <Form.Item label={null}>
                        <Button type="primary" htmlType="submit">
                            Add Category
                        </Button>
                    </Form.Item>
                </Form>
            </Drawer>
        </div>
    )
}
