package controllers

import (
	"eo-backend/utils"
	"net/http"
	"path/filepath"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
)

func UploadFile(c *gin.Context) {
	file, err := c.FormFile("file")
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, "File is required")
		return
	}

	ext := filepath.Ext(file.Filename)
	if ext != ".jpg" && ext != ".jpeg" && ext != ".png" {
		utils.ErrorResponse(c, http.StatusBadRequest, "Only image files allowed")
		return
	}

	newFileName := uuid.New().String() + ext
	path := "uploads/" + newFileName

	if err := c.SaveUploadedFile(file, path); err != nil {
		utils.ErrorResponse(c, http.StatusInternalServerError, "Failed to save file")
		return
	}

	fileURL := "http://localhost:8080/" + path
	utils.SuccessResponse(c, http.StatusOK, "File uploaded", gin.H{"url": fileURL})
}