
"use client";
import React from "react";
import { Form, Input, Button, DatePicker, Radio, Select } from "antd";
import type { RadioChangeEvent } from "antd";

const { Option } = Select;

export default function StudentRegistrationForm() {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log("Form Data:", values);
  };

  return (
    <div style={{ maxWidth: 600, margin: "50px auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: 20 }}>
        Formulir Pendaftaran Murid
      </h1>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
      >
       
        <Form.Item
          name="fullName"
          label="Full Name"
          rules={[{ required: true, message: "Please enter your full name" }]}
        >
          <Input placeholder="Enter your full name" />
        </Form.Item>

        
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: "Please enter your email" },
            { type: "email", message: "Please enter a valid email address" },
          ]}
        >
          <Input placeholder="Enter your email" />
        </Form.Item>

        
        <Form.Item
          name="dob"
          label="Date of Birth"
          rules={[{ required: true, message: "Please select your date of birth" }]}
        >
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        
        <Form.Item
          name="gender"
          label="Gender"
          rules={[{ required: true, message: "Please select your gender" }]}
        >
          <Radio.Group>
            <Radio value="Male">Male</Radio>
            <Radio value="Female">Female</Radio>
          </Radio.Group>
        </Form.Item>

        
        <Form.Item
          name="grade"
          label="Grade"
          rules={[{ required: true, message: "Please select your grade" }]}
        >
          <Select placeholder="Select grade">
            <Option value="X">X</Option>
            <Option value="XI">XI</Option>
            <Option value="XII">XII</Option>
          </Select>
        </Form.Item>

        
        <Form.Item
          name="activity"
          label="Extracurricular Activity"
          rules={[
            { required: true, message: "Please select an extracurricular activity" },
          ]}
        >
          <Select placeholder="Select activity">
            <Option value="Basketball">Basketball</Option>
            <Option value="Futsal">Futsal</Option>
            <Option value="Music">Music</Option>
            <Option value="Flag Raising Team">Flag Raising Team</Option>
          </Select>
        </Form.Item>

        
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Register
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}
