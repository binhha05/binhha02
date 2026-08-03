import sql from 'mssql';

const config = {
    user: process.env.DB_USER || 'sa',
    password: process.env.DB_PASSWORD || 'binhha2005', // Mật khẩu sa mày đã đặt trong SSMS
    server: process.env.DB_SERVER || 'localhost',
    database: process.env.DB_NAME || 'my_node_db',  // Tên Database mày đã tạo trong SSMS
    port: 1433,
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

const connectDB = async () => {
    try {
        await sql.connect(config);
        console.log('✅ Kết nối SQL Server (SSMS) thành công!');
    } catch (error) {
        console.error('❌ Lỗi kết nối SQL Server:', error.message);
    }
};

export default connectDB;