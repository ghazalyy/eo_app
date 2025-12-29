package controllers

import (
	"eo-backend/models"
	"eo-backend/utils"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/bcrypt"
)

func Register(c *gin.Context) {
	var input models.User

	if err := c.ShouldBindJSON(&input); err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	hashedPassword, _ := bcrypt.GenerateFromPassword([]byte(input.Password), bcrypt.DefaultCost)
	input.Password = string(hashedPassword)

	if input.Role == "" {
		input.Role = "user"
	}

	if err := models.DB.Create(&input).Error; err != nil {
		utils.ErrorResponse(c, http.StatusInternalServerError, "Email already exists")
		return
	}

	utils.SuccessResponse(c, http.StatusOK, "Registration successful", nil)
}

func Login(c *gin.Context) {
	var input struct {
		Email    string `json:"email" binding:"required,email"`
		Password string `json:"password" binding:"required"`
	}
	var user models.User

	if err := c.ShouldBindJSON(&input); err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	models.DB.Where("email = ?", input.Email).First(&user)
	if user.ID == 0 {
		utils.ErrorResponse(c, http.StatusBadRequest, "Invalid email or password")
		return
	}

	err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(input.Password))
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, "Invalid email or password")
		return
	}

	token, _ := utils.GenerateToken(user.ID, user.Role)

	utils.SuccessResponse(c, http.StatusOK, "Login successful", gin.H{"token": token})
}