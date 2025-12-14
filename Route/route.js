const express=require('express')
const router=express.Router()
const usercontroller=require('../Controller/usercontroller')
const coursecontroller=require('../Controller/coursecontroller')
const jwtMiddleware = require('../Middleware/JWTmiddleware')
const multermiddleware=require('../Middleware/multer')

router.post('/register',usercontroller.registercontroller)
router.post('/login',usercontroller.logincontroller)
router.put('/updateprofile',jwtMiddleware,multermiddleware.single('photo'),usercontroller.updateprofile)
router.post('/addcourse',jwtMiddleware,coursecontroller.createcourse)
router.get('/getcourse',jwtMiddleware,coursecontroller.getcourse)
router.get('/getpublishcourse',coursecontroller.getpublishedcourse)
router.put('/editcourse/:courseid',jwtMiddleware,multermiddleware.single('coursethumbnail'),coursecontroller.editcourse)
router.get('/getonecourse/:courseid',jwtMiddleware,coursecontroller.getbycourseid)
router.post('/addlecture/:courseid',jwtMiddleware,coursecontroller.addlecture)
router.get('/getcourselecture/:courseid',jwtMiddleware,coursecontroller.getcourselecture)
router.put('/:courseid/editlecture/:lectureid',jwtMiddleware,coursecontroller.editlecture)
router.delete('/:courseid/deletelecture/:lectureid',jwtMiddleware,coursecontroller.removelecture)
router.patch('/toggle/:courseid',coursecontroller.ispublishcontroller)
router.delete('/deletecourse/:courseid',jwtMiddleware,coursecontroller.deletecourse)
router.post('/enrollcourse/:courseid',jwtMiddleware,coursecontroller.enrollCourse)













module.exports=router