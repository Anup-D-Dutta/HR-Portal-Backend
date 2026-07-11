const payrollService =
require("./payroll.service");

const {
  generatePayrollSchema
} = require(
  "./payroll.validation"
);

const generatePayroll =
async (req,res,next) => {

  try {

    const { error } =
      generatePayrollSchema
      .validate(req.body);

    if(error){

      return res.status(400)
      .json({
        success:false,
        message:
          error.details[0]
          .message
      });

    }

    const result =
      await payrollService
      .generatePayroll(
        req.body
      );

    res.status(201).json({
      success:true,
      data:result
    });

  } catch(error){
    next(error);
  }
};

const getPayrolls =
async (req,res,next) => {

  try {

    const payrolls =
      await payrollService
      .getPayrolls();

    res.json({
      success:true,
      data:payrolls
    });

  } catch(error){
    next(error);
  }
};

const getEmployeePayrolls =
async (req, res, next) => {

  try {

    const payrolls =
      await payrollService
        .getPayrollsByEmployeeId(
          req.params.employeeId
        );

    res.json({
      success: true,
      data: payrolls
    });

  } catch (error) {

    next(error);

  }
};

module.exports = {
  generatePayroll,
  getPayrolls,
  getEmployeePayrolls
};