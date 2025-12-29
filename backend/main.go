package main

import (
	"eo-backend/controllers"
	"eo-backend/middlewares"
	"eo-backend/models"
	"log"
	"os"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {
	if err := godotenv.Load(); err != nil {
		log.Fatal("Error loading .env file")
	}

	models.ConnectDatabase()

	r := gin.Default()
	r.Use(cors.Default())
	r.Static("/uploads", "./uploads")

	auth := r.Group("/api/auth")
	{
		auth.POST("/register", controllers.Register)
		auth.POST("/login", controllers.Login)
	}

	r.GET("/api/services", controllers.GetAllServices)

	api := r.Group("/api")
	api.Use(middlewares.JwtAuthMiddleware())
	{
		api.POST("/upload", controllers.UploadFile)
		api.POST("/bookings", controllers.CreateBooking)
		api.GET("/bookings", controllers.FindBookings)
	}

	admin := r.Group("/api/admin")
	admin.Use(middlewares.JwtAuthMiddleware())
	admin.Use(middlewares.AdminOnly())
	{
		admin.GET("/stats", controllers.GetDashboardStats)
		admin.PUT("/bookings/:id", controllers.UpdateBookingStatus)
		admin.POST("/services", controllers.CreateService)
		admin.PUT("/services/:id", controllers.UpdateService)
		admin.DELETE("/services/:id", controllers.DeleteService)
	}

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	r.Run(":" + port)
}