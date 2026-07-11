const { sql } =
require("../../config/db");

const createNotification =
async (
  userId,
  title,
  message
) => {

  await sql.query`

    INSERT INTO Notifications
    (
      UserID,
      Title,
      Message
    )

    VALUES
    (
      ${userId},
      ${title},
      ${message}
    )

  `;

  return {
    message:
      "Notification created"
  };
};

const getMyNotifications =
async (userId) => {

  const result =
    await sql.query`

      SELECT *

      FROM Notifications

      WHERE UserID =
      ${userId}

      ORDER BY
      CreatedAt DESC

    `;

  return result.recordset;
};

const markAsRead =
async (notificationId) => {

  await sql.query`

    UPDATE Notifications

    SET IsRead = 1

    WHERE NotificationID =
    ${notificationId}

  `;

  return {
    message:
      "Notification marked as read"
  };
};

module.exports = {
  createNotification,
  getMyNotifications,
  markAsRead
};