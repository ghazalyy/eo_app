package controllers

import (
	"eo-backend/models"
	"net/http"

	"github.com/gin-gonic/gin"
)

func CreateBooking(c *gin.Context) {
	userID, _ := c.Get("user_id")
	var input models.Booking

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	input.Status = "Pending"
	input.UserID = uint(userID.(float64))

	models.DB.Create(&input)

	c.JSON(http.StatusOK, gin.H{"data": input})
}

func FindBookings(c *gin.Context) {
	role, _ := c.Get("role")
	userID, _ := c.Get("user_id")

	var bookings []models.Booking

	if role == "admin" {
		models.DB.Preload("User").Find(&bookings)
	} else {
		models.DB.Where("user_id = ?", userID).Preload("User").Find(&bookings)
	}

	c.JSON(http.StatusOK, gin.H{"data": bookings})
}