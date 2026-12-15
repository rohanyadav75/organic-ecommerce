import { percent } from "motion";
import { LiaRupeeSignSolid } from "react-icons/lia";
import products from "../../../data/Shop/data";

const adminpages = {
    dashboardicon: LiaRupeeSignSolid,
    dashboard: [
        { label: 'Total Sales', value: '$24,58', change: '+12.4%' },
        { label: 'Orders', value: '1,284', change: '+8.1%', },
        { label: 'Customers', value: '842', change: '+5.7%', },
        { label: 'Conversion', value: '3.86%', change: '+1.3%', }
    ],

    orders: [
        { id: '#1042', customer: 'Rinshu Yadav', total: '$128.00', status: 'Paid' },
        { id: '#1043', customer: 'Alice Smith', total: '$245.50', status: 'Pending' },
        { id: '#1044', customer: 'Mark Wilson', total: '$89.99', status: 'Shipped' },
        { id: '#1045', customer: 'Emma Brown', total: '$320.75', status: 'Paid' },

    ],

    salesdata: [42, 65, 58, 80, 76, 96, 88],

    customer: [
        { name: 'Rinshu Yadav', email: 'john@example.com', orders: 18, spend: '$2,480' },
        { name: 'Alice ', email: 'alice@example.com', orders: 12, spend: '$1,960' },
        { name: 'Mark Wilson', email: 'mark@example.com', orders: 9, spend: '$1,340' },
        { name: 'Emma Brown', email: 'emma@example.com', orders: 14, spend: '$2,180' },
    ],

    products: [
        { name: "Neem", percent: '84%' },
        { name: "Aloe Vera", percent: '72%' },
        { name: "Mint", percent: '68%', },
        { name: "Turmeric", percent: '94%', },
        { name: "Tulsi", percent: '48%', },
        { name: "Neem + Aloe Vera", percent: '88%', },

    ],

    category: [
        { name: "Single Ingredient", product: "5 Products", status: "Active" },
        { name: "Multiple Ingredient", product: "4 Products", status: "Active" }

    ],

    

    review: [
        { customer: 'John Doe', product: 'Organic Apples', rating: 5, comment: 'Fresh and delicious.' },
        { customer: 'Alice Smith', product: 'Green Tea', rating: 4, comment: 'Very tasty and healthy.' },
        { customer: 'Mark Wilson', product: 'Fresh Carrots', rating: 5, comment: 'Great quality and value.' },
    ],


};
export default adminpages
