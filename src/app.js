// framework express
const express = require('express');
// bodyparser để lấy dữ liệu từ form
const bodyParser = require('body-parser');
// session
const session = require('express-session');
// nơi lưu trữ session
const FileStore = require('session-file-store')(session);
// nơi điều hành chính
const app = express();
// .env
require('dotenv').config();
// cookie
const cookieParser = require('cookie-parser');


// Set up session
app.use(session({
    store: new FileStore({}),
    secret: 'phattrienungdunghihi',
    resave: false,
    saveUninitialized: false,
}));

// nơi để import middleware
// const checkLoginAdminSite = require('./middlewares/checkLoginAdminSite');
app.use(cookieParser());

const port = process.env.PORT || 6969;

// set up ejs
app.set('views', __dirname + '/views');
app.set('view engine', 'ejs');

// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded());

// parse application/json
app.use(bodyParser.json());

// các file tỉnh cố định
app.use(express.static('public'));


const IndexRouter = require('./routers/IndexRouters')
app.use('/', IndexRouter);

const SupplierRouters = require('./routers/SupplierRouters');
app.use('/', SupplierRouters);


const ProductRouters = require('./routers/ProductRouters');
const { handleError } = require('./middlewares/errorHandler');
app.use('/', ProductRouters);


app.use(handleError);

app.listen(port, () => {
    console.log(`Example app listening on port http://127.0.0.1:${port}`)
});