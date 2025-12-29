package controllers

import (
	"eo-backend/models"
	"net/http"

	"github.com/gin-gonic/gin"
)

func CreateService(c *gin.Context) {
	var input models.Service
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	models.DB.Create(&input)
	c.JSON(http.StatusOK, gin.H{"data": input})
}

func GetAllServices(c *gin.Context) {
	var services []models.Service
	models.DB.Find(&services)
	c.JSON(http.StatusOK, gin.H{"data": services})
}

func UpdateService(c *gin.Context) {
	id := c.Param("id")
	var service models.Service

	if err := models.DB.First(&service, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Service not found"})
		return
	}

	var input models.Service
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	models.DB.Model(&service).Updates(input)
	c.JSON(http.StatusOK, gin.H{"data": service})
}

func DeleteService(c *gin.Context) {
	id := c.Param("id")
	var service models.Service
	if err := models.DB.First(&service, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Service not found"})
		return
	}
	models.DB.Delete(&service)
	c.JSON(http.StatusOK, gin.H{"message": "Service deleted"})
}

func UpdateBookingStatus(c *gin.Context) {
	id := c.Param("id")
	var booking models.Booking

	if err := models.DB.First(&booking, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Booking not found"})
		return
	}

	var input struct {
		Status string `json:"status"`
	}
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	models.DB.Model(&booking).Update("status", input.Status)
	c.JSON(http.StatusOK, gin.H{"data": booking})
}

func GetDashboardStats(c *gin.Context) {
	var totalUsers int64
	var totalBookings int64
	var totalServices int64

	models.DB.Model(&models.User{}).Count(&totalUsers)
	models.DB.Model(&models.Booking{}).Count(&totalBookings)
	models.DB.Model(&models.Service{}).Count(&totalServices)

	c.JSON(http.StatusOK, gin.H{
		"total_users":    totalUsers,
		"total_bookings": totalBookings,
		"total_services": totalServices,
	})
}