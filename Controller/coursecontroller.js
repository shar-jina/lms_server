const course = require('../Model/coursemodel')
const lecture = require('../Model/lecturemodel')
const users=require('../Model/usermodel')

exports.createcourse = async (req, res) => {
    const { coursetitle, category } = req.body
    try {
        const addcourse = new course({ coursetitle, category, creator: req.userid })
        await addcourse.save()
        res.status(200).json(addcourse)


    }
    catch (err) {
        res.status(401).json("failed to create course")

    }



}
exports.getcourse = async (req, res) => {
    try {
        const getcourse = await course.find()
        res.status(200).json(getcourse)

    }
    catch {
        res.status(401).json("failed to create course")

    }
}
exports.getpublishedcourse = async (_, res) => {
    try {
        const iscourse = await course.find({ ispublished: true })
        if (!iscourse) {
            res.status(404).json("course no found")
        }
        else {
            res.status(200).json(iscourse)
        }

    }
    catch {
        res.status(401).json("failed to create course")

    }


}

exports.editcourse = async (req, res) => {
    const courseid = req.params.courseid
    const { coursetitle, subtitle, description, category, courselevel, courseprice, coursethumbnail } = req.body
    const uploadimg = req.file ? req.file.filename : coursethumbnail
    try {
        const updatecourse = await course.findByIdAndUpdate(courseid, { coursetitle, subtitle, description, category, courselevel, courseprice, coursethumbnail: uploadimg }, { new: true })
        res.status(200).json(updatecourse)

    }
    catch {
        res.status(401).json("failed to create course")


    }


}
// exports.getbycourseid = async (req, res) => {
//     const { courseid } = req.params

//     try {

//         const onecourse = await course.findById(courseid).populate("lecture")
//         if (!onecourse) {
//             res.status(406).json("course not found")
//         }
//         else {
//             res.status(200).json(onecourse)

//         }

//     }
//     catch {
//         res.status(500).json("failed to find course")


//     }
// }


exports.getbycourseid = async (req, res) => {
    const { courseid } = req.params;
    const userid = req.userid; // comes from JWT middleware

    try {
        const onecourse = await course.findById(courseid).populate("lecture");
        if (!onecourse) {
            return res.status(406).json("course not found");
        }

        // Check enrollment properly
        let isEnrolled = false;
        if (userid) {
             isEnrolled = onecourse.entrolledstudents.includes(userid);
            
        }

        res.status(200).json({
            ...onecourse._doc, // keep all course fields
            isEnrolled,        // send enrollment status to frontend
        });

    } catch (err) {
        console.error(err);
        res.status(500).json("failed to find course");
    }
}



exports.addlecture = async (req, res) => {
    const { lecturetitle } = req.body
    const { courseid } = req.params

    try {

        const addlecture = new lecture({ lecturetitle })
        console.log(addlecture);
        await addlecture.save()

        const findcourse = await course.findById(courseid)

        // if(!findcourse){
        //    return res.status(406).json("course not found")


        // }
        if (findcourse) {
            findcourse.lecture.push(addlecture._id)
            await findcourse.save()

        }

        res.status(200).json(addlecture)

    }
    // catch{
    //     console.log("error adding message");

    //     res.status(500).json("failed to add lecturetitle")


    // }
    catch (err) {
        console.error("Error adding lecture:", err);
        res.status(500).json({ message: "Failed to add lecture", error: err.message });
    }

}

exports.getcourselecture = async (req, res) => {
    const { courseid } = req.params
    try {
        const getcourse = await course.findById(courseid).populate("lecture")
        if (!getcourse) {
            res.status(406).json("not course found")
        }
        else {
            res.status(200).json({ lecture: getcourse.lecture })


        }
    }
    catch {
        res.status(500).json("failed to add lecturetitle")


    }


}
// exports.editlecture=async(req,res)=>{

//     const{courseid,lectureid}=req.params
//     const{lecturetitle,ispreviewfree}=req.body
//         const uploadvideo=req.file?req.file.filename:videourl

//     try{
//             const foundlecture=await lecture.findById(lectureid)
//             if(!foundlecture){
//                 res.status(406).json("cant find lecture")

//             }
//             else{
//                 const editlecture=await lecture.findByIdAndUpdate(lectureid,{lecturetitle,videourl:uploadvideo,ispreviewfree},{new:true})

//                 const getcourse=await course.findById(courseid)
//                 if(getcourse && !getcourse.lecture.includes(editlecture._id)){
//                     getcourse.lecture.push(editlecture._id)
//                     await getcourse.save()
//                 }
//                 res.status(200).json(editlecture)


//             }



//     }
//        catch(err){
//         res.status(500).json("failed to edit lecturetitle")


//     }

// }

exports.editlecture = async (req, res) => {
    const { courseid, lectureid } = req.params;

    try {
        const foundlecture = await lecture.findById(lectureid);
        if (!foundlecture) {
            return res.status(404).json("Lecture not found");
        }

        // Get fields from req.body
        const lecturetitle = req.body.lecturetitle || foundlecture.lecturetitle;

        // Convert ispreviewfree to boolean (important)
        const ispreviewfree = !!req.body.ispreviewfree;

        // Handle video
        // const videourl = req.file ? req.file.filename : foundlecture.videourl;
        const videourl = req.body.videourl || foundlecture.videourl;

        // Update lecture
        const updated = await lecture.findByIdAndUpdate(
            lectureid,
            { lecturetitle, videourl, ispreviewfree },
            { new: true }
        );

        return res.status(200).json(updated);

    } catch (err) {
        console.log("EDIT LECTURE ERROR:", err);
        return res.status(500).json("Failed to edit lecture");
    }
};


exports.removelecture = async (req, res) => {
    const { lectureid } = req.params
    try {
        const deletelecture = await lecture.findByIdAndDelete(lectureid)
        if (!deletelecture) {
            res.status(406).json("cant find lecture")

        }
        await course.updateOne(
            { lectureid: lectureid },
            { $pull: { lectureid: lectureid } }
        )
        res.status(200).json()

    }
    catch(err) {
        res.status(500).json(err)


    }

}

exports.ispublishcontroller =async (req,res) => {
    try {
        const {courseid}=req.params
        
        const lectcourse=await course.findById(courseid)
        if(!lectcourse){
            return res.status(404).json("course not found")
        }
        lectcourse.ispublished=!lectcourse.ispublished
        await lectcourse.save()

        const statusmessage=lectcourse.ispublished?"published":"unpublished"
        res.status(200).json({statusmessage,ispublished:lectcourse.ispublished})

    }
    catch(err) {
        res.status(500).json("failed to edit lecturetitle")


    }
}

exports.deletecourse=async(req,res)=>{
    try{
        const{courseid}=req.params
        const deletecourse=await course.findByIdAndDelete(courseid)
        if(!deletecourse){
            return res.status(404).json("course not found")
        }
        res.status(200).json(deletecourse)


    }
    catch(err){
        res.status(500).json("failed to edit lecturetitle")


    }
}



// POST /api/enroll/:courseid
exports.enrollCourse = async (req, res) => {
  const { courseid } = req.params;
  const userid  = req.userid;
  console.log(userid);
  

  try {
    // Find user and course
    const user = await users.findById(userid);
    console.log(user);
    
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.role === "admin") {
      return res.status(403).json({ message: "Admin cannot enroll in courses" });
    }

    const courseData = await course.findById(courseid);
    if (!courseData) return res.status(404).json({ message: "Course not found" });


    // Check if user already enrolled
    if (user.entrolledcourse?.includes(courseid)) {
      return res.status(400).json({ message: "Already enrolled in this course" });
    }

    // Add course to user's enrolled courses

     courseData.entrolledstudents.push(userid);
        await courseData.save();
    

    return res.status(200).json({ message: "Enrollment successful", course: courseData });
  } catch (err) {
    console.error("ENROLLMENT ERROR:", err);
    return res.status(500).json({ message: "Server error during enrollment" });
  }
};

