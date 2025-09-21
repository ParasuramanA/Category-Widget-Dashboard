import {
    Button,
    Drawer,
    Tabs,
    Form,
    Input,
    Checkbox,
} from "antd";

const { TextArea } = Input;
import useCategoriesStore from "../Store";


export default function AddWidget() {
    const [widgetForm] = Form.useForm();
    const { drawerOpen, setDrawerOpen, addWidget, categories, updateChecked,categoryId } = useCategoriesStore();


    const onWidgetHandle = (vlaues, categoryId) => {
        const { WidgetName, WidgetText } = vlaues;
        addWidget(WidgetName, WidgetText, categoryId);
        widgetForm.resetFields();
        setDrawerOpen(false);

    }
    return (
        <div>
            <Drawer title="Add New Widget" placement="right" onClose={() => {
                setDrawerOpen(false)
                widgetForm.resetFields();
            }
            } open={drawerOpen} 

            >
                <Tabs items={[
                    {
                        key: '1',
                        label: `List Categories`,
                        children: (
                            <>
                                <Tabs  activeKey={categoryId} items={
                                    [...categories?.map((category) => (
                                        {
                                            key: category.id,
                                            label: category.title,
                                            children: (
                                                <>
                                                    {category?.widgets?.map((widget) => (
                                                        <Checkbox checked={widget.checked} key={widget.id} onChange={(e) => updateChecked(category.id, widget.id, e.target.checked)}>{widget.name} </Checkbox>
                                                    ))}
                                                </>
                                            )


                                        }
                                    ))]
                                } />
                               
                            </>
                        )

                    },
                    {
                        key: '2',
                        label: `Add Widget`,
                        children: (
                            <Tabs defaultActiveKey={""} items={
                                [...categories?.map((category) => (
                                    {
                                        key: category.id,
                                        label: category.title,
                                        children: (
                                            <>
                                                <Form
                                                    form={widgetForm}
                                                    name={`form-${category.id}`}
                                                    labelCol={{ span: 8 }}
                                                    wrapperCol={{ span: 16 }}
                                                    style={{ maxWidth: 600 }}
                                                    onFinish={(vlaues) => onWidgetHandle(vlaues, category.id)}
                                                    autoComplete="off"
                                                >
                                                    <Form.Item
                                                        label="Widget Name"
                                                        name="WidgetName"
                                                        rules={[{ required: true, message: 'Please input your Widget Name!' }]}
                                                    >
                                                        <Input />
                                                    </Form.Item>

                                                    <Form.Item
                                                        label="Widget Text"
                                                        name="WidgetText"
                                                        rules={[{ required: true, message: 'Please input your Widget Text !' }]}
                                                    >
                                                        <TextArea rows={4} />
                                                    </Form.Item>
                                                    <Form.Item label={null}>
                                                        <Button type="primary" htmlType="submit">
                                                            Add Widget
                                                        </Button>
                                                    </Form.Item>
                                                </Form>
                                            </>
                                        )


                                    }
                                ))]
                            } />
                        )
                    }
                ]} />
            </Drawer>
        </div>
    )
}
