package models

import "gorm.io/gorm"

type Service struct {
	gorm.Model
	Name        string  `json:"name" binding:"required"`
	Price       float64 `json:"price" binding:"required,gt=0"`
	Description string  `json:"description"`
	ImageURL    string  `json:"image_url"`
}