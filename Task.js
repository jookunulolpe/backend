const mongoose = require('mongoose');

// 1. สร้างพิมพ์เขียว (Schema)
const taskSchema = new mongoose.Schema({
    // บังคับว่า title ต้องเป็นข้อความ และห้ามเว้นว่าง
    title: {
        type: String,
        required: true
    },
    // บังคับว่า completed ต้องเป็น true/false เท่านั้น ถ้าไม่ส่งให้ตั้งค่าเป็น false อัตโนมัติ
    completed: {
        type: Boolean,
        default: false
    }
});

// 2. แปลงพิมพ์เขียวให้กลายเป็น Model
const Task = mongoose.model('Task', taskSchema);

// 3. ส่งออกไปให้ไฟล์อื่นใช้งาน
module.exports = Task;
let test = 7 ;