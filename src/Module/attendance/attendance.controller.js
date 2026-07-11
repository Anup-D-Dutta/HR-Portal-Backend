const attendanceService =
require(
"./attendance.service"
);

const checkIn =
async (req,res,next) => {

  try {

    const {
      employeeId
    } = req.body;

    const result =
      await attendanceService
      .checkIn(
        employeeId
      );

    res.status(201).json({
      success:true,
      data:result
    });

  } catch(error){
    next(error);
  }
};

const checkOut =
async (req,res,next) => {

  try {

    const {
      employeeId
    } = req.body;

    const result =
      await attendanceService
      .checkOut(
        employeeId
      );

    res.status(200).json({
      success:true,
      data:result
    });

  } catch(error){
    next(error);
  }
};

const getAttendance =
async (req,res,next) => {

  try {

    const attendance =
      await attendanceService
      .getAttendance();

    res.json({
      success:true,
      data:attendance
    });

  } catch(error){
    next(error);
  }
};

const getEmployeeAttendance =
async (req, res, next) => {

  try {

    const attendance =
      await attendanceService
        .getEmployeeAttendance(
          req.params.employeeId
        );

    res.json({
      success: true,
      data: attendance
    });

  } catch (error) {

    next(error);

  }
};

module.exports = {
  checkIn,
  checkOut,
  getAttendance,
  getEmployeeAttendance
};