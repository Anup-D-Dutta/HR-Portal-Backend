const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const { sql } = require("../../config/db");
const jwtConfig = require("../../config/jwt");

const registerUser = async ({
    username,
    email,
    password,
    roleId,
}) => {
    const existingUser = await sql.query`
    SELECT UserID
    FROM Users
    WHERE Email = ${email}
  `;

    if (existingUser.recordset.length > 0) {
        throw new Error("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(
        password,
        12
    );

    await sql.query`
INSERT INTO Users (
    Username,
    Email,
    PasswordHash,
    RoleID
)
VALUES (
    ${username},
    ${email},
    ${hashedPassword},
    ${roleId}
)
`;

    return {
        message: "User registered successfully",
    };
};

const loginUser = async (
    email,
    password
) => {

    //     const result = await sql.query`

    //     SELECT
    //         U.*,
    //         R.RoleName,
    //         E.EmployeeID

    //     FROM Users U

    //     INNER JOIN Roles R
    //         ON U.RoleID = R.RoleID

    //     LEFT JOIN Employees E
    //         ON E.UserID = U.UserID

    //     WHERE U.Email = ${email}

    // `;


    const result = await sql.query`

SELECT

    U.UserID,
    U.Username,
    U.Email,
    U.PasswordHash,
    U.RoleID,
    U.IsActive,
    U.IsFirstLogin,

    R.RoleName,

    E.EmployeeID,
    E.EmployeeCode,
    E.FirstName,
    E.MiddleName,
    E.LastName,
    E.Gender,
    E.DateOfBirth,
    E.Phone,
    E.AlternatePhone,
    E.PersonalEmail,
    E.CurrentAddress,
    E.PermanentAddress,
    E.Designation,
    E.JoinDate,
    E.Status,
    E.ProfilePhoto

FROM Users U

INNER JOIN Roles R
ON U.RoleID = R.RoleID

LEFT JOIN Employees E
ON U.UserID = E.UserID

WHERE U.Email = ${email}

`;
    const user = result.recordset[0];

    if (!user) {
        throw new Error(
            "Invalid email or password"
        );
    }

    // Check account status
    if (!user.IsActive) {
        throw new Error(
            "Your account has been deactivated"
        );
    }

    const isMatch = await bcrypt.compare(
        password,
        user.PasswordHash
    );

    if (!isMatch) {

        await sql.query`

            UPDATE Users

            SET FailedLoginAttempts =
                FailedLoginAttempts + 1

            WHERE UserID =
                ${user.UserID}

        `;

        throw new Error(
            "Invalid email or password"
        );
    }

    // Successful login
    await sql.query`

        UPDATE Users

        SET
            FailedLoginAttempts = 0,
            LastLogin = GETDATE()

        WHERE UserID =
            ${user.UserID}

    `;

    const token = jwt.sign(
        {
            userId: user.UserID,
            roleId: user.RoleID,
            role: user.RoleName,
            email: user.Email
        },
        jwtConfig.secret,
        {
            expiresIn:
                jwtConfig.expiresIn
        }
    );

    return {
        token,

        user: {

            id: user.UserID,
            employeeId: user.EmployeeID,
            employeeCode: user.EmployeeCode,

            username: user.Username,

            firstName: user.FirstName,
            middleName: user.MiddleName,
            lastName: user.LastName,

            gender: user.Gender,
            dateOfBirth: user.DateOfBirth,

            phone: user.Phone,
            alternatePhone: user.AlternatePhone,

            personalEmail: user.PersonalEmail,

            currentAddress: user.CurrentAddress,
            permanentAddress: user.PermanentAddress,

            designation: user.Designation,
            joinDate: user.JoinDate,
            status: user.Status,

            profilePhoto: user.ProfilePhoto,

            email: user.Email,
            role: user.RoleName
        },

        isFirstLogin:
            user.IsFirstLogin
    };
};

const setPassword = async (
    userId,
    password
) => {

    const passwordHash =
        await bcrypt.hash(
            password,
            12
        );

    await sql.query`

    UPDATE Users

    SET

      PasswordHash =
      ${passwordHash},

      IsFirstLogin = 0,

      PasswordChangedAt =
      GETDATE()

    WHERE UserID =
      ${userId}

    `;

    return {
        message:
            "Password updated successfully"
    };
};

module.exports = {
    registerUser,
    loginUser,
    setPassword

};